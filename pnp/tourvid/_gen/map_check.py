"""Second opinion on data/maps.json: every claim again with a SAT solver (pip install python-sat), on borders worked out
independently from the shapes' own points (a border = two or more shared consecutive points). Run from pnp/tourvid."""
import json, itertools
from pysat.solvers import Cadical153
T = json.load(open('data/us-counties-albers-10m.json')); M = json.load(open('data/maps.json'))
sx, sy = T['transform']['scale']; arcs = []
for a in T['arcs']:
    x = y = 0; pts = []
    for dx, dy in a: x += dx; y += dy; pts.append((x, y))
    arcs.append(pts)
def segs(g):   # every little edge of the outline, without direction
    out = set(); polys = [g['arcs']] if g['type'] == 'Polygon' else g.get('arcs', [])
    for poly in polys:
        for ring in poly:
            for i in ring:
                p = arcs[i if i >= 0 else ~i]
                out |= {tuple(sorted(e)) for e in zip(p, p[1:]) if e[0] != e[1]}
    return out
def pairs(gs):
    by = {}
    for i, g in enumerate(gs):
        for e in segs(g): by.setdefault(e, set()).add(i)
    return {tuple(sorted(p)) for s in by.values() for p in itertools.combinations(s, 2)}
def ok(n, E, k, skip=()):
    v = lambda i, c: i * k + c + 1
    with Cadical153() as s:
        for i in range(n):
            if i not in skip: s.add_clause([v(i, c) for c in range(k)])
        for a, b in E:
            if a not in skip and b not in skip:
                for c in range(k): s.add_clause([-v(a, c), -v(b, c)])
        return s.solve()
St = {g['id']: g for g in T['objects']['states']['geometries']}; S = [St[i] for i in M['states']['ids']]; E = pairs(S); n = len(S)
assert n == 48 and len(E) == M['states']['borders'] == 105, len(E)
assert E == {(a, b) for a, r in enumerate(M['states']['nb']) for b in r if a < b}
assert ok(n, E, 4) and not ok(n, E, 3) and not any(ok(n, E, 3, (i,)) for i in range(n))
two = [p for p in itertools.combinations(range(n), 2) if ok(n, E, 3, p)]; assert len(two) == M['states']['leaveWays'] and tuple(M['states']['leave']) in two
f = M['states']['four']; assert all(f[a] != f[b] for a, b in E) and len(set(f)) == 4
t = M['states']['three']; L = M['states']['leave']; assert all(t[a] != t[b] for a, b in E if a not in L and b not in L) and [i for i, c in enumerate(t) if c < 0] == L
yes = 0
for m in M['counties']['maps']:
    g = [c for c in T['objects']['counties']['geometries'] if c['id'][:2] == m['id']]; e = pairs(g); r = ok(len(g), e, 3)
    # Lexington, Virginia, lies inside Rockbridge County and its outline shrinks to a point at this scale: the one border the points can't show
    lost = {tuple(sorted(i for i, c in enumerate(g) if c['properties']['name'] in ('Lexington', 'Rockbridge')))} if m['name'] == 'Virginia' else set()
    assert not lost & e; e |= lost
    assert ok(len(g), e, 3) == r == m['ok'] and len(g) == m['n'] and len(e) == m['borders'], m['name']; yes += r
    if r: assert all(m['c'][a] != m['c'][b] for a, b in e)
    else:
        ix = {c['id']: i for i, c in enumerate(g)}; ring = [ix[i] for i in m['ring']]; v = ix[m['stuck']]
        assert len(ring) % 2 == 1 and all(tuple(sorted(p)) in e for p in zip(ring, ring[1:] + ring[:1])) and all(tuple(sorted((v, r))) in e for r in ring), m['name']
print('agrees: 105 borders, 4 colors yes, 3 colors no, 46 of 48 at best;', yes, 'of 48 county maps can be done')
