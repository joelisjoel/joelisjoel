# The v2 tug of war, one snapshot: OpenGoat v2's two attacks (Equal, Not equal) pulling on the question, and Truth in the
# stands below. Every unit gets a place by what it does for its side now:
#   field     open (conjecture or in work): pulling. Its HOPE (shown as "strength" from Dec 12) (0..1, a fuzzy score of ours, below) sets its glow; how far it
#             reaches toward the question sets how far up the field it stands.
#   parked    blocked: open but set aside; at the back of the field, dim, pulling at a sixth of its hope.
#   endzone   proved and still in service: some open unit rests on it. Its SERVICE is the best hope it serves, fading
#             by a third for each step between them; at SERVICE_MIN or more it stands in the end zone.
#   stands    proved, but serving nothing open any more (or too faintly): true, and history, but no longer pulling.
#   refuted   shown false; withdrawn (OpenGoat's "x"): dropped. Both sit in the stands, marked.
# Truth (OpenGoat's in-house library: known results re-proved in Lean, the old record re-checked) supports neither side.
# HOPE = ready^0.7 x (0.2 + 0.8 reach) x momentum^0.6 x grit, where
#   ready    = (0.15 + 0.85 x the share of its direct prerequisites proved); 0.5 share with none
#   reach    = 1 if its own statement names P vs NP (a bridge to the question); else up to 0.7, by how many open
#              units build on it: 0.7 x log2(1 + n) / 5, at most 0.7
#   momentum = (in work 1, conjecture 0.6) x (0.5 + 0.5 e^(-hours since its last change / 96))
#   grit     = 1 - 0.12 x failed attempts (from its record, when fetched), at least 0.35
# A side's PULL is the sum of its hope (field, plus parked at a sixth). Not odds, not evidence: a way to see effort and promise.
# Usage: build_tug_v2.py <og data dir: head, map (live), prog/og-*.json, contributors.json, open/og-*.json> <out.json>
import glob, json, math, os, re, sys
from datetime import datetime
D, OUT = sys.argv[1:3]
J = lambda *p: json.load(open(os.path.join(D, *p)))
head, m = J('head.json'), J('map.json')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from map_state import map_state, ts
MAP = map_state(D); now = ts(MAP['pull_at'])   # ages count to the map's own date when the file has stopped updating: a frozen map must not fade
SERVICE_MIN, DECAY, PARK = 0.12, 2 / 3, 1 / 6
SETTLES = re.compile(r'\bP\s*(!=|≠|=|is not|equals|is)\s*NP\b|\bP\s*(?:!=|≠)\s*NP\b|NP\s*(?:⊄|is not (?:in|contained in))\s*P/poly', re.I)
titles = {}
for cb in J('contributors.json')['contributors']:
    for l in cb['lemmas']:
        if l.get('title'): titles[l['id']] = l['title']
recs = {}
for f in glob.glob(os.path.join(D, 'open', 'og-*.json')):
    try: r = json.load(open(f))
    except Exception: continue
    recs[r['id']] = r; titles[r['id']] = r.get('title') or titles.get(r['id'])
SIDE = {'Equal': -1, 'Not equal': 1, 'Truth': 0}
units, sides = [], {}
for p in m['programs']:
    name = p['title'].split(':')[0].strip()
    if name not in SIDE: continue
    s = SIDE[name]; nodes = J('prog', p['id'] + '.json')['nodes']; ids = p['ids']; N = len(nodes)
    deps = [[d - 1 for d in n[2] if isinstance(d, int) and 0 < d <= N] for n in nodes]
    st = [n[1] for n in nodes]
    users = [[] for _ in range(N)]
    for i, ds in enumerate(deps):
        for d in ds: users[d].append(i)
    out = [{'id': ids[i], 'st': st[i], 'cat': None, 'h': 0.0, 'v': 0.0, 'a': 0.0, 'deps': deps[i], 't': nodes[i][4]} for i in range(N)]
    if s:
        act = [i for i in range(N) if st[i] in 'jw']; park = [i for i in range(N) if st[i] == 'b']
        def below(i):                                   # every unit i rests on, with its distance in steps
            dist, fr = {}, [(d, 1) for d in deps[i]]
            while fr:
                x, k = fr.pop()
                if dist.get(x, 99) <= k: continue
                dist[x] = k; fr.extend((d, k + 1) for d in deps[x])
            return dist
        def above(i):                                   # open units resting on i
            seen, fr = set(), list(users[i])
            while fr:
                x = fr.pop()
                if x in seen: continue
                seen.add(x); fr.extend(users[x])
            return sum(1 for x in seen if st[x] in 'jw')
        for i in act + park:
            u = out[i]; ds = deps[i]; t = titles.get(ids[i]) or ''
            share = (sum(1 for d in ds if st[d] == 'c') / len(ds)) if ds else 0.5
            ready = 0.15 + 0.85 * share
            settles = bool(SETTLES.search(t))
            reach = 1.0 if settles else 0.7 * min(1.0, math.log2(1 + above(i)) / 5)
            hours = max(0.0, (now - nodes[i][4]) / 3600)
            momentum = (1.0 if st[i] == 'w' else 0.6) * (0.5 + 0.5 * math.exp(-hours / 96))
            r = recs.get(ids[i]); fails = sum(1 for a in (r or {}).get('attempts') or [] if a.get('outcome') not in ('checked', 'refuted'))
            grit = max(0.35, 1 - 0.12 * fails)
            hope = ready ** 0.7 * (0.2 + 0.8 * reach) * momentum ** 0.6 * grit
            if st[i] == 'b': hope *= PARK
            proved_below = sum(1 for d in below(i) if st[d] == 'c')
            u.update(cat='field' if st[i] in 'jw' else 'parked', h=round(hope, 4), settles=settles, fails=fails,
                     a=round(min(1.0, 0.12 + 0.5 * min(1, math.log2(1 + proved_below) / 10) + 0.38 * (1 if settles else reach * 0.7)), 3),
                     parts=[round(share, 2), round(reach, 2), round(momentum, 2), round(grit, 2)], below=proved_below)
        for i in act + park:                             # service flows down from what is open
            h = out[i]['h']
            if h <= 0: continue
            for d, k in below(i).items():
                if st[d] == 'c': out[d]['v'] = max(out[d]['v'], h * DECAY ** (k - 1))
        for i in range(N):
            u = out[i]
            if u['cat']: continue
            if st[i] == 'c': u['cat'] = 'endzone' if u['v'] >= SERVICE_MIN else 'stands'
            elif st[i] == 'r': u['cat'] = 'refuted'
            else: u['cat'] = 'withdrawn'
    else:
        for u in out: u['cat'] = 'truth'
    sides[s] = {'program': p['title'], 'id': p['id'], 'units': out}
# compact output: per side, rows [cat, status, hope or service x1000, reach-to-question x1000, deps (field only)]
CAT = ['field', 'parked', 'endzone', 'stands', 'refuted', 'withdrawn', 'truth']
STC = {'c': 0, 'j': 1, 'w': 2, 'r': 3, 'b': 4, 'x': 5}
res = {'generated_at': head['generated_at'], 'pull_at': MAP['pull_at'], 'map': MAP, 'counters': head['counters'], 'cats': CAT, 'service_min': SERVICE_MIN, 'sides': {}, 'titles': {}, 'notes': {}}
for s, sd in sides.items():
    us = sd['units']; idx = {u['id']: k for k, u in enumerate(us)}
    rows = []
    for k, u in enumerate(us):
        val = u['h'] if u['cat'] in ('field', 'parked') else u['v']
        rows.append([CAT.index(u['cat']), STC[u['st']], round(val * 1000), round(u['a'] * 1000),
                     u['deps'] if u['cat'] in ('field', 'parked') else 0])
        # titles: every open, parked and in-service unit, the retired ones, Truth's unsettled ones and one in 60 of its checked ones
        keep = u['cat'] in ('field', 'parked', 'endzone') or (u['cat'] == 'stands' and s) or s == 0 and (u['st'] != 'c' or k % 60 == 0)
        if keep and titles.get(u['id']): res['titles'][u['id']] = titles[u['id']][:180]
        if u['cat'] in ('field', 'parked'): res['notes'][u['id']] = [*u['parts'], u['fails'], u['below'], 1 if u['settles'] else 0]
    pull = sum(u['h'] for u in us if u['cat'] in ('field', 'parked'))
    cnt = {c: sum(1 for u in us if u['cat'] == c) for c in CAT}
    res['sides'][str(s)] = {'program': sd['program'], 'ids': [u['id'] for u in us], 'rows': rows, 'pull': round(pull, 1), 'count': cnt,
                            'top': [u['id'] for u in sorted((u for u in us if u['cat'] == 'field'), key=lambda u: -u['h'])[:8]]}
json.dump(res, open(OUT, 'w'), separators=(',', ':'), ensure_ascii=False)
for s in ('-1', '1', '0'):
    sd = res['sides'][s]; print(s, sd['program'][:32], 'pull', sd['pull'], {k: v for k, v in sd['count'].items() if v})
    for i in sd['top'][:5]: print('    top', i, round(sd['rows'][sd['ids'].index(i)][2] / 1000, 3), (res['titles'].get(i) or '')[:100])
print('records', len(recs), 'titles', len(res['titles']), 'bytes', os.path.getsize(OUT))
