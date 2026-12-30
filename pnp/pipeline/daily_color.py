"""Data for the Jan 6 daily: why Equal's side has so much coloring. Run from pnp/:
  python3 -I pipeline/daily_color.py <tug_v2.json> <walk.json> <folder of saved claim pages> <day> <out.json>
The claims that mention coloring are the tour's own list (build_tug_walk.py). The gadgets are the claims that ask what a small piece does to the colors
of its two ends; here every piece of up to five dots is listed and colored in every way, so the agents' list and answers can be checked against ours."""
import itertools, json, re, sys
tug, walk, pages, day, out = sys.argv[1:6]
d, w = json.load(open(tug)), json.load(open(walk)); st = next(s for s in w['stops'] if s['key'] == 'karp-1972'); T = {**d['titles'], **w['said']}
ids = lambda s: [x if x.startswith('og-') else 'og-' + x for x in (d['sides'][s]['ids'].split() if isinstance(d['sides'][s]['ids'], str) else d['sides'][s]['ids'])]
EQ = ids('-1'); K = {x: k for k, x in enumerate(EQ)}; cat = lambda k: d['cats'][d['sides']['-1']['rows'][k][0]]; page = lambda i: json.load(open(f'{pages}/{i.replace("og-", "")}.json'))
CO = range(3)   # the three colors: 0 no, 1 yes, 2 the third
def ways(n, E):   # how many colorings when the two ends match, and when they differ (one color pair of each kind; the others are the same by symmetry)
    c = [0, 0]
    for x in itertools.product(CO, repeat=n):
        if x[0] == 0 and x[1] < 2 and all(x[a] != x[b] for a, b in E): c[x[1]] += 1
    return c
kind = lambda c: 'match' if c[0] and not c[1] else 'differ' if c[1] and not c[0] else 'either' if c[0] else 'none'
def canon(n, E):   # the same piece whichever way its inner dots are named and its ends are swapped
    return min(tuple(sorted(tuple(sorted((q[a], q[b]))) for a, b in E)) for ends in ((0, 1), (1, 0)) for p in itertools.permutations(range(2, n)) for q in [dict(zip(range(n), ends + p))])
def fits(n, E):   # the claims' own rule: connected, and every inner dot has at least two lines
    adj = {v: set() for v in range(n)}
    for a, b in E: adj[a].add(b); adj[b].add(a)
    seen, todo = {0}, [0]
    while todo:
        for u in adj[todo.pop()] - seen: seen.add(u); todo.append(u)
    return len(seen) == n and all(len(adj[v]) > 1 for v in range(2, n))
full = {(n, canon(n, E)) for n in range(2, 6) for P in [list(itertools.combinations(range(n), 2))] for m in range(1 << len(P)) for E in [[P[j] for j in range(len(P)) if m >> j & 1]] if fits(n, E)}
G, got, times = [], set(), []
for x, k in K.items():
    if not (m := re.match(r'Determine the two-terminal 3-colouring signature for the connected gadget on (\d) vertices with edges ([\d,-]+), for', T.get(x, ''))): continue
    n, E = int(m[1]), [tuple(map(int, e.split('-'))) for e in m[2].split(',')]; p = page(x); c = ways(n, E)
    say = re.search(r'\.card = \(if a = b then (\d+) else (\d+)\)', p['ask']['payload']['text']); assert [int(say[1]), int(say[2])] == c, x            # the statement they proved gives our count
    assert 'connected gadgets through five vertices, with internal degree at least two' in p['feeds'] and cat(k) == 'endzone' and (n, canon(n, E)) not in got
    if p['state'] == 'accepted': done = p['concluded']['at']; assert p['result']['result'] == 'proved'
    else:   # settled in pieces
        q = [page(c[:12]) for s in p['splits'] for c in s['children']]; assert p['state'] == 'settled' and all(z['state'] == 'accepted' for z in q); done = max(z['concluded']['at'] for z in q)
    got.add((n, canon(n, E))); times.append((p['opened_at'] / 1000, done / 1000)); G.append({'k': k, 'id': x, 'n': n, 'edges': E, 'ways': c, 'kind': kind(c)})
assert got <= full; miss = [{'n': n, 'edges': list(E), 'ways': ways(n, E), 'kind': kind(ways(n, E))} for n, E in sorted(full - got)]
# the switch: inputs a and b, a middle dot next to each, and the top dot, which must be yes. Dots: 0 a, 1 b, 2 and 3 the middle, 4 the top
OR = [(0, 2), (1, 3), (2, 3), (2, 4), (3, 4)]; free = lambda E, n, fix: next((list(x) for x in itertools.product(CO, repeat=n) if all(x[i] == c for i, c in fix.items()) and all(x[a] != x[b] for a, b in E)), None)
table = [{'in': [a, b], 'color': free(OR, 5, {0: a, 1: b, 4: 1})} for a, b in ((0, 0), (1, 0), (0, 1), (1, 1))]; assert [t['color'] is not None for t in table] == [False, True, True, True]
# two in a chain: 0 a, 1 b, 2 3 middle, 4 the first one's top, 5 c, 6 7 middle, 8 the top
TWO = OR + [(4, 6), (5, 7), (6, 7), (6, 8), (7, 8)]; chain = {x: free(TWO, 9, {0: x[0], 1: x[1], 5: x[2], 8: 1}) for x in itertools.product((0, 1), repeat=3)}; assert all((c is not None) == any(x) for x, c in chain.items())
one = lambda i: {'id': i, 'k': K[i], 'cat': cat(K[i]), 'filed': page(i)['opened_at'] / 1000, 'proved': page(i)['result']['at'] / 1000, 'plain': page(i)['ask']['plain']}
D = {'day': day, 'record': d['stamped_at'], 'lit': {'eq': st['lit']['-1'], 'ne': st['lit']['1']}, 'read': {n: sum(bool(T.get(x)) for x in ids(q)) for n, q in (('eq', '-1'), ('ne', '1'))}, 'gadgets': G, 'missing': miss, 'full': len(full),
     'filed': [min(t[0] for t in times), max(t[0] for t in times)], 'settled': max(t[1] for t in times), 'or': {'edges': OR, 'table': table}, 'chain': {'edges': TWO, 'show': [0, 0, 1], 'color': chain[(0, 0, 1)]},
     'claims': {n: one(i) for n, i in (('or', 'og-507418e9b903'), ('clause', 'og-1f0168429190'), ('not', 'og-398c1571d16c'))}, 'line': {'id': 'og-8ea4c5b7262d', 'plain': page('og-8ea4c5b7262d')['ask']['plain']}}
assert all(len(st['lit'][s]) == n for s, n in (('-1', 2096), ('1', 90)))
json.dump(D, open(out, 'w'), separators=(',', ':'), ensure_ascii=False)
import collections; print(day, len(G), 'of', len(full), dict(collections.Counter(g['kind'] for g in G)), 'missing', miss, 'filed in', round(times and D['filed'][1] - D['filed'][0]), 's; all settled', round((D['settled'] - D['filed'][0]) / 60), 'min after the first; open under', cat(K['og-8ea4c5b7262d']))
