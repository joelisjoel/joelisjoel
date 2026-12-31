"""Data for the Jan 7 daily: Levin's program that runs every program. Run from pnp/:
  python3 -I pipeline/daily_levin.py <tug_v2.json> <walk.json> <folder of saved claim pages> <day> <out.json>
The 147 claims are the tour's own list (build_tug_walk.py). The schedule is the claims' own rule, worked out here round by round:
in round k (counted from 0) program j (counted from 0) gets 2^(k-j) steps, for every j up to k, and each round starts over."""
import json, math, sys
tug, walk, pages, day, out = sys.argv[1:6]
d, w = json.load(open(tug)), json.load(open(walk)); st = next(s for s in w['stops'] if s['key'] == 'levin-1973'); S = d['sides']['-1']
I = [x if x.startswith('og-') else 'og-' + x for x in (S['ids'].split() if isinstance(S['ids'], str) else S['ids'])]; K = {x: k for k, x in enumerate(I)}; cat = lambda k: d['cats'][S['rows'][k][0]]
page = lambda i: json.load(open(f"{pages}/{i.replace('og-', '')}.json")); lit = st['lit']['-1']; assert len(lit) == 147 and not st['lit'].get('1')
rnd = lambda k: [2 ** (k - j) for j in range(k + 1)]                       # one round: each program's steps
def wait(j, t):                                                            # the round that first gives program j its t steps, and every step taken by the end of it
    k = j
    while 2 ** (k - j) < t: k += 1
    return k, sum(sum(rnd(i)) for i in range(k + 1))
R = [rnd(k) for k in range(5)]; k, steps = wait(2, 4); assert (k, steps) == (4, 57) and R[4][2] == 4 and R[3][2] == 2          # program three needs four steps
many = range(1, 5000); assert all(wait(2, t)[1] < 32 * t for t in many) and all(2 ** (wait(j, t)[0] + 2) < 8 * 2 ** j * t for j in range(12) for t in many)   # for program three, never 32 times as long
def least(n):                                                              # program number n (from 1): the least the wait is multiplied by, over all t; 4 x 2^(n-1), less a little when t is small
    if n <= 20: a = min(wait(n - 1, t)[1] / t for t in many); assert 0.99 * 4 * 2 ** (n - 1) <= a <= 4 * 2 ** (n - 1)
    return 4 * 2 ** (n - 1)
def name(n): return bin(n + 1)[3:]                                          # number n in the list of all strings of 0 and 1, shortest first: 0, 1, 00, 01, ...
import itertools
L = [''.join(x) for m in range(1, 7) for x in itertools.product('01', repeat=m)]; assert L[99] == name(100) and len(name(100)) == 6
def one(i):
    p = page(i); c = p.get('concluded') or {}; x = {'id': i, 'k': K[i], 'cat': cat(K[i]), 'state': p['state'], 'plain': p['ask']['plain']}
    assert K[i] in lit and x['cat'] == 'stands' and p['state'] in ('accepted', 'settled'), i
    if p['state'] == 'settled': q = [page(c[:12]) for s in p['splits'] for c in s['children']]; assert q and all(z['state'] == 'accepted' and z['result']['result'] == 'proved' for z in q); x['parts'] = len(q)
    return x
C = {n: one('og-' + i) for n, i in (('cost', '1d25ca23019d'), ('reach', '3b37748057eb'), ('all', 'a143dbeef2d8'), ('then', '1a879e3eaca3'), ('link', '53f74f720fc9'))}
top = page('2c639dce1764')['concluded']; assert 'KNOWN' in page('1d25ca23019d')['concluded']['line'] and 'P = NP now rests on one named machine' in top['line']
D = {'day': day, 'record': d['stamped_at'], 'lit': lit, 'rounds': R, 'steps': steps, 'round': k + 1, 'waits': [{'n': n, 'x': str(least(n)), 'log': round(math.log10(least(n)), 3)} for n in (10, 20, 30, 100)], 'hundred': name(100), 'claims': C, 'top': {'id': 'og-2c639dce1764', 'open': 'the open step is a polynomial bound for any finder'}}
assert D['top']['open'] in top['line']
json.dump(D, open(out, 'w'), separators=(',', ':'), ensure_ascii=False); print(day, len(lit), 'claims; rounds', R, 'steps', steps, D['waits'], D['hundred'], {n: (c['k'], c['state']) for n, c in C.items()})
