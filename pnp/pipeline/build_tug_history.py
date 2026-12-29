# The tug of war replayed: every unit of Equal and Not equal from the split (Dec 7, ~07:52 UTC) to the snapshot, as a list
# of moves, so a renderer can show lemmas born on the field, proved into the end zone, retired to the stands and refuted.
# The public record keeps, for each unit, only its status now and the time of its last change, so the replay is rebuilt:
#   born     the program numbers its units in the order they were made, so a unit was born no later than any later unit
#            changed: its birth is the earliest last-change time from its own number on (units carried over from the
#            first phase, changed before Dec 6, are left out of that minimum). Checked against attempt times: the median
#            unit is born under an hour before its first attempt ends.
#   settled  a unit that is now proved, refuted, withdrawn or blocked changed to that status at its last-change time; before
#            that it was open (in work if it is in work now and its last change is past).
#   between  at each keyframe (hourly) the units are placed by the same rules as build_tug_v2.py (strength, reach, service),
#            with grit left at 1 (failed attempts are known only for units open now).
# Truth's units are born by the same rule and never move.
# Usage: build_tug_history.py <og data dir: map.json, prog/og-*.json> <tug_v2.json (for titles)> <out.json>
import bisect, json, math, os, re, sys
from datetime import datetime, timezone
D, TUG, OUT = sys.argv[1:4]
J = lambda *p: json.load(open(os.path.join(D, *p)))
m, tug = J('map.json'), json.load(open(TUG))
titles = tug['titles']
SETTLES = re.compile(r'\bP\s*(!=|≠|=|is not|equals|is)\s*NP\b|\bP\s*(?:!=|≠)\s*NP\b|NP\s*(?:⊄|is not (?:in|contained in))\s*P/poly', re.I)
SERVICE_MIN, DECAY, PARK = 0.12, 2 / 3, 1 / 6
ts = lambda s: datetime.fromisoformat(s.replace('Z', '+00:00')).timestamp()
T6 = ts('2026-12-06T00:00:00Z')
START = ts('2026-12-07T07:00:00Z')
END = ts(tug.get('pull_at') or tug['generated_at'])   # the map's own date when the file has stopped updating
STEP = 3600
KEYS = [START + k * STEP for k in range(int((END - START) // STEP) + 1)] + [END]
SIDE = {'Equal': -1, 'Not equal': 1, 'Truth': 0}
CAT = ['unborn', 'field', 'parked', 'endzone', 'stands', 'refuted', 'withdrawn', 'truth']
res = {'start': START, 'end': END, 'keys': KEYS, 'cats': CAT, 'sides': {}}


def births(nodes):
    b, mn = [0.0] * len(nodes), END
    for i in range(len(nodes) - 1, -1, -1):
        t = nodes[i][4]
        if t >= T6: mn = min(mn, t)
        b[i] = min(t, mn)
    return b


for p in m['programs']:
    name = p['title'].split(':')[0].strip()
    if name not in SIDE: continue
    s = SIDE[name]; P = J('prog', p['id'] + '.json'); nodes = P['nodes']; ids = p['ids']; N = len(nodes)
    born = P.get('born') or births(nodes)                    # fix_tug_history.py keeps the published births
    if not s:
        res['sides']['0'] = {'ids': ids, 'born': [round((x - START) / 60) for x in born]}
        continue
    deps = [[d - 1 for d in n[2] if isinstance(d, int) and 0 < d <= N] for n in nodes]
    users = [[] for _ in range(N)]
    for i, ds in enumerate(deps):
        for d in ds: users[d].append(i)
    fin = [n[1] for n in nodes]; tch = [n[4] for n in nodes]
    settles = [bool(SETTLES.search(titles.get(ids[i]) or '')) for i in range(N)]

    def status(i, T):                                       # status at time T, or None if not born yet
        if born[i] > T: return None
        if tch[i] <= T: return fin[i]
        return 'j'

    def momentum_since(i, T, st):                            # last change at T: its final change if past, else its birth
        last = tch[i] if tch[i] <= T else born[i]
        return (1.0 if st == 'w' else 0.6) * (0.5 + 0.5 * math.exp(-max(0.0, (T - last) / 3600) / 96))

    track = [[] for _ in range(N)]                           # per unit: [minute, cat, a or service (x100), strength (x100)]
    pulls, counts = [], []
    for T in KEYS:
        st = [status(i, T) for i in range(N)]
        openi = [i for i in range(N) if st[i] in ('j', 'w')]; park = [i for i in range(N) if st[i] == 'b']
        isopen = [x in ('j', 'w') for x in st]
        memo_above = {}

        def above(i):                                        # open units resting on i (through any chain)
            seen, fr = set(), list(users[i])
            while fr:
                x = fr.pop()
                if x in seen or st[x] is None: continue
                seen.add(x); fr.extend(users[x])
            return sum(1 for x in seen if isopen[x])

        def below(i):
            dist, fr = {}, [(d, 1) for d in deps[i]]
            while fr:
                x, k = fr.pop()
                if dist.get(x, 99) <= k or st[x] is None: continue
                dist[x] = k; fr.extend((d, k + 1) for d in deps[x])
            return dist

        cat, val, hope = [None] * N, [0.0] * N, [0.0] * N
        for i in openi + park:
            ds = [d for d in deps[i] if st[d] is not None]
            share = (sum(1 for d in ds if st[d] == 'c') / len(ds)) if ds else 0.5
            ready = 0.15 + 0.85 * share
            reach = 1.0 if settles[i] else 0.7 * min(1.0, math.log2(1 + above(i)) / 5)
            h = ready ** 0.7 * (0.2 + 0.8 * reach) * momentum_since(i, T, st[i]) ** 0.6
            if st[i] == 'b': h *= PARK
            bl = below(i)
            pb = sum(1 for d in bl if st[d] == 'c')
            hope[i] = h
            val[i] = min(1.0, 0.12 + 0.5 * min(1, math.log2(1 + pb) / 10) + 0.38 * (1 if settles[i] else reach * 0.7))
            cat[i] = 'field' if st[i] in 'jw' else 'parked'
            if h > 0:
                for d, k in bl.items():
                    if st[d] == 'c': hope[d] = max(hope[d], h * DECAY ** (k - 1))
        for i in range(N):
            if cat[i]: continue
            if st[i] is None: cat[i] = 'unborn'
            elif st[i] == 'c': cat[i] = 'endzone' if hope[i] >= SERVICE_MIN else 'stands'; val[i] = min(1.0, hope[i])
            elif st[i] == 'r': cat[i] = 'refuted'
            else: cat[i] = 'withdrawn'
        pulls.append(round(sum(hope[i] for i in openi) + sum(hope[i] for i in park), 1))
        counts.append([sum(1 for c in cat if c == k) for k in CAT])
        mins = round((T - START) / 60)
        for i in range(N):
            c, v, h = CAT.index(cat[i]), round(val[i] * 100), round(hope[i] * 100) if cat[i] in ('field', 'parked') else 0
            tr = track[i]
            if tr and tr[-1][1] == c and abs(tr[-1][2] - v) < 6 and abs(tr[-1][3] - h) < 6: continue
            # a birth or a status change lands at its own minute, not at the keyframe
            when = mins
            if tr and tr[-1][1] != c:
                if tr[-1][1] == 0: when = max(tr[-1][0], round((born[i] - START) / 60))
                elif c in (3, 4, 5, 6) and tr[-1][1] in (1, 2) and START <= tch[i] <= T: when = round((tch[i] - START) / 60)
            elif not tr and cat[i] != 'unborn': when = min(mins, round((born[i] - START) / 60))
            tr.append([when, c, v, h])
        print(name, datetime.fromtimestamp(T, timezone.utc).strftime('%m-%d %H:%M'), 'pull', pulls[-1],
              dict(zip(CAT, counts[-1])), flush=True)
    ever = [any(tr[k + 1] in (1, 2) for k in range(0, len(tr), 4)) for tr in (sum(t, []) for t in track)]
    res['sides'][str(s)] = {'ids': ids, 'track': [sum(tr, []) for tr in track], 'deps': [deps[i] if ever[i] else 0 for i in range(N)],
                            'pull': pulls, 'count': counts}
json.dump(res, open(OUT, 'w'), separators=(',', ':'))
print('bytes', os.path.getsize(OUT))
