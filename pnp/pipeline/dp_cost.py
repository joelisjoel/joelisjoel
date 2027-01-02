# What does Davis and Putnam's method of 1960 cost? It decides a logic puzzle by removing one unknown at a time: keep the rules without it, and add every rule
# that follows from a pair that disagrees on it. Run here on the pigeon puzzles (n + 1 pigeons, n holes, one pigeon a hole: never possible), which the agents
# also use. Rules that say nothing (tautologies) are dropped, and so is any rule a shorter one already covers, which is the kindest way to count.
# The order of removal is the only choice. Tried here: hole by hole, pigeon by pigeon, and always the unknown that looks cheapest, ties broken at random.
# The best peak found is the true best when it equals the starting pile; otherwise a better order may exist, so read it as "at most".
# Usage: dp_cost.py <out.json> [largest number of holes, default 6] [random tries, default 6]        Nothing is read from outside.
import json, random, sys, time
def php(n):   # unknown p*n+h: pigeon p sits in hole h. A rule is a pair of bit masks: (one of these holds, or one of those doesn't)
    R = [(sum(1 << (p * n + h) for h in range(n)), 0) for p in range(n + 1)]
    return {*R, *((0, 1 << (p * n + h) | 1 << (q * n + h)) for h in range(n) for p in range(n + 1) for q in range(p))}
def least(S):   # drop every rule that a shorter one covers
    by = {}; out = []
    for a, b in S: by.setdefault(a.bit_count() + b.bit_count(), []).append((a, b))
    for k in sorted(by):
        ok = [(a, b) for a, b in by[k] if not any(x & a == x and y & b == y for x, y in out)]; out += ok
    return set(out)
def remove(S, v):
    b = 1 << v; P = [c for c in S if c[0] & b]; N = [c for c in S if c[1] & b]; keep = {c for c in S if not (c[0] | c[1]) & b}; new = set()
    for p in P:
        for q in N:
            r = (p[0] & ~b | q[0], p[1] | q[1] & ~b)
            if not r[0] & r[1]: new.add(r)
    return least(keep | new), len(new - keep)
def run(n, pick, cap):   # the pile after each removal, and every rule written down; stops early once it's worse than the best so far
    S = php(n); left = set(range((n + 1) * n)); pile = [len(S)]; made = len(S); order = []
    while left:
        v = pick(S, left, len(order)); S, k = remove(S, v); left.discard(v); order.append(v); made += k; pile.append(len(S))
        if max(pile) >= cap: return None
    assert S == {(0, 0)}, 'the puzzle has no solution, so the empty rule must be left'
    return max(pile), made, pile, order
def cheapest(rnd):
    def pick(S, left, _):
        P = dict.fromkeys(left, 0); N = dict.fromkeys(left, 0)
        for a, b in S:
            for v in left: P[v] += a >> v & 1; N[v] += b >> v & 1
        return min(left, key=lambda v: (P[v] * N[v] - P[v] - N[v], rnd.random()))
    return pick
if __name__ == '__main__':
    top = int(sys.argv[2]) if len(sys.argv) > 2 else 6; T = int(sys.argv[3]) if len(sys.argv) > 3 else 6; out = []; rnd = random.Random(1960)
    for n in range(2, top + 1):
        V = (n + 1) * n; t0 = time.time(); best = None
        ways = [('hole by hole', lambda S, L, i: (i % (n + 1)) * n + i // (n + 1)), ('pigeon by pigeon', lambda S, L, i: i)] + [('cheapest first', cheapest(rnd))] * T
        for name, pick in ways[:2 if n > 7 else None]:   # the random tries get slow past 7 holes, and never won before that
            r = run(n, pick, best[0] if best else 1 << 60)
            if r: best = (*r, name)
            if best[0] == len(php(n)): break
        out.append({'pigeons': n + 1, 'holes': n, 'unknowns': V, 'rules': len(php(n)), 'peak': best[0], 'true_best': best[0] == len(php(n)), 'written': best[1], 'how': best[4], 'orders_tried': 2 if n > 7 else len(ways), 'pile': best[2]})
        print({k: v for k, v in out[-1].items() if k != 'pile'}, round(time.time() - t0), 's', flush=True); json.dump(out, open(sys.argv[1], 'w'), indent=1)
