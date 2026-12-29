# Every graph on 1 to 7 dots with no triangle, once each up to renaming its dots, each with a proper coloring that uses as few colors as
# possible: data/trifree.json, for the daily of Dec 30. Built by adding one dot at a time, joined to a set of dots with no link between them.
# Checked: the number of graphs per size against the published counts (OEIS A006785: 1, 2, 3, 7, 14, 38, 107), and every coloring link by link.
# Also the Grötzsch graph (11 dots, no triangle), with a proof by full search that three colors aren't enough for it.
import itertools, json, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
def canon(n, E):   # smallest edge code over the renamings that keep dots in order of (degree, neighbours' degrees)
    adj = [set() for _ in range(n)]
    for a, b in E: adj[a].add(b); adj[b].add(a)
    key = [(len(adj[v]), sorted(len(adj[u]) for u in adj[v])) for v in range(n)]; cls = {}
    for v in range(n): cls.setdefault(repr(key[v]), []).append(v)
    best = None
    for parts in itertools.product(*[itertools.permutations(cls[k]) for k in sorted(cls)]):
        o = [v for p in parts for v in p]; pos = {v: i for i, v in enumerate(o)}
        code = tuple(sorted(tuple(sorted((pos[a], pos[b]))) for a, b in E))
        if best is None or code < best: best = code
    return best
def color(n, E, k):   # the first proper coloring with k colors, by full search with the first dot fixed; None if there is none
    adj = [[] for _ in range(n)]
    for a, b in E: adj[max(a, b)].append(min(a, b))
    c = [0] * n
    def go(v):
        if v == n: return True
        for x in range(min(k, (max(c[:v]) + 2) if v else 1)):
            if all(c[u] != x for u in adj[v]):
                c[v] = x
                if go(v + 1): return True
        c[v] = 0; return False
    return c[:] if go(0) else None
def ring(n, E):   # an order of the dots around a circle with the fewest crossing links, then the shortest links
    best = None
    for q in itertools.permutations(range(1, n)):
        o = (0,) + q; pos = {v: i for i, v in enumerate(o)}; L = [tuple(sorted((pos[a], pos[b]))) for a, b in E]
        x = sum(a < c < b < d or c < a < d < b for (a, b), (c, d) in itertools.combinations(L, 2)); w = sum(min(b - a, n - b + a) for a, b in L)
        if best is None or (x, w, o) < best: best = (x, w, o)
    return list(best[2])
levels, out = {1: {()}}, []
for n in range(1, 7):
    nxt = set()
    for E in levels[n]:
        L = set(E)
        for r in range(n + 1):
            for S in itertools.combinations(range(n), r):
                if any((a, b) in L for a, b in itertools.combinations(S, 2)): continue
                nxt.add(canon(n + 1, list(E) + [(a, n) for a in S]))
    levels[n + 1] = nxt
counts = [len(levels[n]) for n in range(1, 8)]; assert counts == [1, 2, 3, 7, 14, 38, 107], counts
for n in range(1, 8):
    for E in sorted(levels[n], key=lambda e: (len(e), e)):
        k = next(k for k in range(1, 8) if color(n, E, k)); c = color(n, E, k)
        assert k <= 3 and all(c[a] != c[b] for a, b in E) and not any({(a, b), (b, d), (a, d)} <= set(E) for a, b, d in itertools.combinations(range(n), 3))
        out.append({'n': n, 'e': [list(x) for x in E], 'c': c, 'k': k, 'o': ring(n, E)})
# Grötzsch graph: Mycielski's construction on a ring of five
G = [(i, (i + 1) % 5) for i in range(5)] + [(5 + i, (i + d) % 5) for i in range(5) for d in (1, 4)] + [(5 + i, 10) for i in range(5)]
G = sorted({tuple(sorted(e)) for e in G}); s = set(G)
assert len(G) == 20 and not any({(a, b), (b, d), (a, d)} <= s for a, b, d in itertools.combinations(range(11), 3)) and color(11, G, 3) is None
json.dump({'counts': counts, 'graphs': out, 'needs': {k: sum(g['k'] == k for g in out) for k in (1, 2, 3)}, 'groetzsch': {'n': 11, 'e': G, 'c': color(11, G, 4)}}, open('data/trifree.json', 'w'), separators=(',', ':'))
print(sum(counts), 'graphs', counts, {k: sum(g['k'] == k for g in out) for k in (1, 2, 3)}, os.path.getsize('data/trifree.json'), 'bytes')
