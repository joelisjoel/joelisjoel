"""The field of Dec 12 with each claim's true status at the moment it shows (correction of Dec 29, tour/AUDIT.md).

    python3 -I pipeline/fix_tug_status.py <published tug_v2.json> <published tug_hist.json> <og data dir of the later map: map.json, prog/> <folder of saved task pages> <out tug_v2.json> <out status.csv>

What was wrong. OpenGoat's map file of Dec 12 is stamped 19:36 UTC, but no claim on it was filed after 12:47 UTC and none changed after 12:56, on either side:
it shows the record at 12:56 UTC (4:56 am PT). And at that moment it ran behind the task pages: proofs that had passed waited as "in work", answered questions
stayed "open" for up to a day, and what it calls "blocked" had been closed without a result (dead, not needed, superseded), so it wasn't pulling at all.

The rule, for both sides alike. Every claim the map calls open or blocked is looked up on its own page (opengoat.com/c/pnp/t/<id>.json, read Dec 29):
  closed   the page has a dated verdict (proved or refuted) or a dated conclusion (accepted, dead, returned) at or before 12:56 UTC, whichever came first
  open     everything else, also when the page says moot, or settled by being split up, with no date: we can't tell when, so it stays open and is counted (`undated`)
Claims the map calls proved, refuted or withdrawn stay as they are. Truth, which supports neither side, wasn't looked up: its block is the map's.
Which claims are on the field, their order, their statements and every rule of the score (build_tug_v2.py) stay exactly as published; ages now count to 12:56.
First the published file is made again from its own parts with no status changed, and the script stops if it doesn't come back.
"""
import collections, csv, json, math, os, sys
from datetime import datetime, timezone
PUB, HIST, OG, PAGES, OUT, LIST = sys.argv[1:7]
A = json.load(open(PUB)); CAT = A['cats']; CODE = 'cjwrbx'; SERVICE_MIN, DECAY, PARK = A['service_min'], 2 / 3, 1 / 6
STAMP = datetime.fromisoformat(A['generated_at'].replace('Z', '+00:00')).timestamp(); iso = lambda t: datetime.fromtimestamp(t, timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
node, link, owner = {}, {}, {}
for p in json.load(open(os.path.join(OG, 'map.json')))['programs']:
    f = os.path.join(OG, 'prog', p['id'] + '.json')
    if 'ids' not in p or not os.path.exists(f): continue
    N = json.load(open(f))['nodes']
    for i, x in zip(p['ids'], N): node[i] = x; owner[i] = {'Equal': '-1', 'Not equal': '1'}.get(p['title'].split(':')[0]); link[i] = [p['ids'][d - 1] for d in x[2] if isinstance(d, int) and 0 < d <= len(N)]
# the moment the map shows: the last time any claim on it was settled, on either side (the published replay keeps those times to the minute)
H = json.load(open(HIST)); last = 0
for s in ('-1', '1'):
    for tr in H['sides'][s]['track']:
        q = [tr[j:j + 4] for j in range(0, len(tr), 4)]; last = max([last] + [b[0] for a, b in zip(q, q[1:]) if a[1] in (1, 2) and b[1] >= 5 or a[1] in (1, 2) and b[1] in (3, 4)])
NOW = H['start'] + last * 60 + 59


def page(i):
    f = os.path.join(PAGES, i[3:] + '.json'); return json.load(open(f)) if os.path.exists(f) else None


def closing(d):                                           # (when, new status, what, how) of the first dated verdict or conclusion, or None
    r, c, t = d.get('result') or {}, d.get('concluded') or {}, []
    if r.get('result') in ('proved', 'refuted') and r.get('at'): t.append((r['at'] / 1000, 'c' if r['result'] == 'proved' else 'r', r['result'], 'verdict'))
    if c.get('at'): t.append((int(c['at']) / 1000, 'r' if r.get('result') == 'refuted' else 'c' if c.get('as') == 'accepted' else 'x', {'accepted': 'answered' if not r.get('result') else r['result'], 'dead': 'closed without a result', 'returned': 'withdrawn'}.get(c.get('as'), str(c.get('as'))), 'conclusion'))
    return min(t) if t else None


def side(s, fixed, listing=None, undated=None):       # undated='x': what if every claim that is moot or split up now, with no date, had closed by then
    ids, rows = A['sides'][s]['ids'], A['sides'][s]['rows']; at = {i: k for k, i in enumerate(ids)}; N = len(ids); st = [CODE[r[1]] for r in rows]; miss = 0
    deps = [r[4] if r[4] else [at[d] for d in link[i] if d in at] for i, r in zip(ids, rows)]
    if fixed:
        for k, i in enumerate(ids):
            if st[k] not in 'jwb': continue
            d = page(i)
            if d is None: miss += 1; continue
            q = closing(d); was = st[k]
            gone = not q and d.get('state') in ('moot', 'settled')
            if q and q[0] <= NOW: st[k] = q[1]
            elif gone and undated: st[k] = undated
            if listing is not None:
                was, done = 'blocked' if was == 'b' else 'open', q and q[0] <= NOW
                listing.append([i[3:], {'-1': 'equal', '1': 'not equal'}[s], was, q[2] if done else was, q[3] if done else 'undated' if gone else 'closed later' if q else 'still open', iso(q[0]) if q else '', d['kind'], d.get('state')])
    users = [[] for _ in ids]
    for i, ds in enumerate(deps):
        for d in ds: users[d].append(i)

    def below(i):
        dist, fr = {}, [(d, 1) for d in deps[i]]
        while fr:
            x, k = fr.pop()
            if dist.get(x, 99) <= k: continue
            dist[x] = k; fr.extend((d, k + 1) for d in deps[x])
        return dist

    def above(i):
        seen, fr = set(), list(users[i])
        while fr:
            x = fr.pop()
            if x in seen: continue
            seen.add(x); fr.extend(users[x])
        return sum(1 for x in seen if st[x] in 'jw')
    out, notes, serve, h = [None] * N, {}, [0.0] * N, {}
    for i in [i for i in range(N) if st[i] in 'jw'] + [i for i in range(N) if st[i] == 'b']:
        old = A['notes'][ids[i]]; ds = deps[i]; share = sum(1 for d in ds if st[d] == 'c') / len(ds) if ds else 0.5
        settles = bool(old[6]); reach = 1.0 if settles else 0.7 * min(1.0, math.log2(1 + above(i)) / 5); mo, gr, fails = old[2], old[3], old[4]
        if fixed:                                         # the kept momentum counts hours to the file's stamp; count them to the moment it shows
            c = 1.0 if CODE[rows[i][1]] == 'w' else 0.6; hours = -96 * math.log(max(1e-6, 2 * mo / c - 1)); mo = c * (0.5 + 0.5 * math.exp(-max(0.0, hours - (STAMP - NOW) / 3600) / 96))
        v = (0.15 + 0.85 * share) ** 0.7 * (0.2 + 0.8 * reach) * mo ** 0.6 * gr * (PARK if st[i] == 'b' else 1)
        bl = below(i); pb = sum(1 for d in bl if st[d] == 'c'); h[i] = v
        a = min(1.0, 0.12 + 0.5 * min(1, math.log2(1 + pb) / 10) + 0.38 * (1 if settles else reach * 0.7))
        out[i] = [CAT.index('parked' if st[i] == 'b' else 'field'), CODE.index(st[i]), round(v * 1000), round(a * 1000), ds]
        notes[ids[i]] = [round(share, 2), round(reach, 2), round(mo, 2), round(gr, 2), fails, pb, 1 if settles else 0]
        for d, k in bl.items():
            if st[d] == 'c': serve[d] = max(serve[d], v * DECAY ** (k - 1))
    for i in range(N):
        if out[i]: continue
        c = 'endzone' if st[i] == 'c' and serve[i] >= SERVICE_MIN else {'c': 'stands', 'r': 'refuted', 'x': 'withdrawn'}[st[i]]
        out[i] = [CAT.index(c), CODE.index(st[i]), round(serve[i] * 1000), 0, 0]
    return ids, st, out, notes, sum(h.values()), miss


if __name__ == '__main__':
    for s in ('-1', '1'):                                 # with nothing changed, the published file must come back
        ids, st, rows, notes, pull, _ = side(s, False); old = A['sides'][s]['rows']
        off = [k for k in range(len(ids)) if rows[k][0] != old[k][0]]; far = max(abs(rows[k][2] - old[k][2]) for k in range(len(ids)))
        print(s, 'as published: pull', round(pull, 1), 'against', A['sides'][s]['pull'], '| zones that differ', len(off), '| largest strength gap', far / 1000)
        assert abs(pull - A['sides'][s]['pull']) < 0.3 and len(off) <= 30, off[:20]   # the kept parts have two decimals, so a few proofs right at the 0.12 line land on its other side
    print('the map shows the record at', iso(NOW), '; its stamp says', A['generated_at'])
    res = {**A, 'generated_at': iso(NOW), 'stamped_at': A['generated_at'], 'sides': {'0': A['sides']['0']}, 'notes': {}, 'corrected': {'on': '2026-12-29', 'was': {s: {'pull': A['sides'][s]['pull'], 'count': A['sides'][s]['count']} for s in ('-1', '1')}}}
    listing = []
    for s in ('-1', '1'):
        ids, st, rows, notes, pull, miss = side(s, True, listing); have = set(ids); cnt = {c: sum(1 for r in rows if CAT[r[0]] == c) for c in CAT}; res['notes'].update(notes)
        res['sides'][s] = {**A['sides'][s], 'rows': rows, 'pull': round(pull, 1), 'count': cnt, 'top': [ids[k] for k in sorted((k for k in range(len(ids)) if rows[k][0] == 0), key=lambda k: -rows[k][2])[:8]]}
        print(s, 'corrected: pull', round(pull, 1), {k: v for k, v in cnt.items() if v}, '| pages still to read', miss)
        print('   if every undated one had closed by then: pull', round(side(s, True, None, 'x')[4], 1), '| filed by then but not on the map, at least', sum(1 for i, n in node.items() if owner[i] == s and i not in have and n[4] <= NOW))
    json.dump(res, open(OUT, 'w'), separators=(',', ':'), ensure_ascii=False)
    with open(LIST, 'w', newline='') as f:
        w = csv.writer(f, lineterminator='\n'); w.writerow(['task', 'side', 'on the map', 'at ' + iso(NOW), 'rule', 'closed at', 'kind', 'state on its page, Dec 29']); w.writerows(sorted(listing, key=lambda r: (r[1], r[2] != 'open', r[0])))
