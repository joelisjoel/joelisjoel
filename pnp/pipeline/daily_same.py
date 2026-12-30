"""Tuesday Jan 5's daily: what do both sides agree on? One puzzle proved on both sides of the map, and every published work both sides name.

    python3 -I pipeline/daily_same.py <page's tug_v2.json> <walk.json> <dir of claim pages> <day> <out>

1. The puzzle: the pebble game on a pyramid, which OpenGoat's pages credit to Cook 1974. The two marks are the two sides' proofs of the same floor
   (no sliding, any height: one pebble more than the pyramid has rows). Dates come from the claims' own pages; no contributor's name is read or written.
2. The answer for the pyramid on screen (four rows, ten stones), worked out here by trying every position, with a shortest play.
3. Works both sides name: surnames right before a year in a claim's statement, read as in pipeline/daily_ideas.py, over every statement the page shows
   (19,845 of 25,556, each cut at 180 characters), so every count is "at least". All 82 matches were read by eye on Dec 30: the same work each time.
"""
import collections, json, os, sys
A, UP, DIR, DAY, OUT = json.load(open(sys.argv[1])), json.load(open(sys.argv[2])), sys.argv[3], sys.argv[4], sys.argv[5]
assert UP['record'] == A['generated_at'], 'walk.json belongs to another record'
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'daily_ideas.py')).read().split('first = {s:')[0]
part = "t = A['titles'].get(i)"; assert src.count(part) == 1
g = {}; exec(src.replace(part, part + " or UP['said'].get(i)"), g)   # its reader of works, over the page's added statements too
S, ids, cat, cites = g['S'], g['ids'], g['cat'], g['cites']
W = {s: collections.defaultdict(set) for s in S}
for s in S:
    for k, v in cites[s].items():
        for w in v: W[s][w].add(k)
both = sorted(set(W['eq']) & set(W['ne'])); lit = {s: sorted(set().union(*[W[s][w] for w in both])) for s in S}

page = lambda i: json.load(open(os.path.join(DIR, i + '.json')))
def claim(s, i):
    p = page(i); assert p['result']['result'] == 'proved' and p['concluded']['as'] == 'accepted' and p['kind'] == 'prove', i
    k = ids[s].index('og-' + i); return {'id': i, 'k': k, 'cat': cat(s, k), 'filed': p['opened_at'] / 1000, 'proved': p['result']['at'] / 1000, 'plain': p['ask']['plain']}
def ask(s, i):
    k = ids[s].index('og-' + i); return {'id': i, 'k': k, 'cat': cat(s, k), 'plain': page(i)['ask']['plain']}
# each side's floor (no fewer) and ceiling (that many will do), and the question each one serves
PZ = {'ne': {'floor': claim('ne', '760d1b4d534c'), 'ceiling': claim('ne', 'b201e51fdb5d'), 'for': [ask('ne', '5f027b26f53a'), ask('ne', '095bb6f46721')]},
      'eq': {'floor': claim('eq', 'f3f177251986'), 'ceiling': claim('eq', '2b073f54d3f1'), 'for': [ask('eq', 'a5b5493f6fa2'), ask('eq', 'af35f1f0b758')]}}
up = lambda s, i: (lambda k: ids[s][k - UP['up'][S[s]][k]][3:] if UP['up'][S[s]][k] else None)(ids[s].index('og-' + i))
assert up('ne', '760d1b4d534c') == '5f027b26f53a' and up('eq', 'f3f177251986') == up('eq', '2b073f54d3f1') == 'a5b5493f6fa2' and up('eq', 'a5b5493f6fa2') == 'af35f1f0b758'
# neither side's pages name one of the other's
near = {s: [PZ[s][x]['id'] for x in ('floor', 'ceiling')] + [q['id'] for q in PZ[s]['for']] for s in S}
raw = {i: open(os.path.join(DIR, i + '.json')).read() for s in S for i in near[s]}
assert not any(o in raw[i] for i in near['eq'] for o in near['ne']) and not any(o in raw[i] for i in near['ne'] for o in near['eq'])

def solve(rows, k):
    """a shortest play that reaches the top with at most k pebbles, or None: every position is tried. Stone (r, c): row r from the bottom, c-th from the left."""
    V = [(r, c) for r in range(rows) for c in range(rows - r)]; ix = {v: i for i, v in enumerate(V)}
    pre = [0 if r == 0 else 1 << ix[r - 1, c] | 1 << ix[r - 1, c + 1] for r, c in V]; top = 1 << ix[rows - 1, 0]
    came, q = {0: None}, collections.deque([0])
    while q:
        m = q.popleft()
        if m & top:
            path = []
            while came[m] is not None: m, v = came[m]; path.append(v)
            return [[*V[v]] for v in reversed(path)]
        for v in range(len(V)):
            b = 1 << v; n = m & ~b if m & b else m | b if pre[v] & m == pre[v] else None
            if n is not None and bin(n).count('1') <= k and n not in came: came[n] = (m, v); q.append(n)
for r in range(2, 6): assert solve(r, r) is None and solve(r, r + 1), r   # the rule both sides proved, checked for two to five rows
play = solve(4, 5)
out = {'day': DAY, 'record': A['generated_at'], 'puzzle': PZ, 'rows': 4, 'stones': 10, 'fewest': 5, 'play': play, 'works': len(both), 'list': [[y, '-'.join(n), len(W['eq'][y, n]), len(W['ne'][y, n])] for y, n in both], 'lit': lit, 'read': g['read']}
json.dump(out, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
hrs = (PZ['eq']['floor']['proved'] - PZ['ne']['floor']['proved']) / 3600
print(DAY, 'works', len(both), 'lit', {s: len(v) for s, v in lit.items()}, 'read', g['read'], 'play', len(play), 'hours apart', round(hrs, 2), {s: (PZ[s]['floor']['cat'], PZ[s]['ceiling']['cat'], [q['cat'] for q in PZ[s]['for']]) for s in S})
