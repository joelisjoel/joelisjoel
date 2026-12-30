# The longest chain of questions on the map, for the daily of Jan 4: tourvid/data/<day>.json from the tug of war page's record and the saved task pages.
# Usage: daily_deep.py <tug_v2.json> <folder with the chain's task pages> <folder with the pages of the split that answered its first question> <day, YYYY-MM-DD> <out.json>
# Kept: ids, places on the field, when each was added, how each ended. Never who: names in the pages are not read.
import collections, glob, itertools, json, sys
TUG, W, ROAD, DAY, OUT = sys.argv[1:]; R = json.load(open(TUG)); cats = R['cats']
def tree(s):
    ids, rows = R['sides'][s]['ids'], R['sides'][s]['rows']; par = {k: j for j, r in enumerate(rows) if len(r) > 4 and isinstance(r[4], list) for k in r[4]}
    def up(k):
        c = [k]
        while c[-1] in par: c.append(par[c[-1]])
        return c
    return ids, rows, [up(k) for k in range(len(rows))]
longest = {}; T = {s: tree(s) for s in ('-1', '1')}
for s in T: longest[s] = max(len(c) for c in T[s][2])
ids, rows, chains = T['1']; deep = [c for c in chains if len(c) == longest['1']]
assert longest == {'-1': 7, '1': 22} and len({tuple(c[1:]) for c in deep}) == 1                       # one path, then 21 last steps side by side
last = [c for c in deep if ids[c[0]] == 'og-a0291d3b149c'][0]; chain = last[::-1]
page = lambda i, d=W: json.load(open(f'{d}/{i}.json')); steps = []
for n, k in enumerate(chain):
    d = page(ids[k][3:]); at = min(e['at'] for e in d['timeline']['events']) / 1000; c = d.get('concluded') or {}
    if n: assert d['parent'][:12] == steps[-1]['id']                                                  # the page agrees with the map about what each step serves
    steps.append({'id': ids[k][3:], 'k': k, 'cat': cats[rows[k][0]], 'at': int(at), 'state': d['state'], **({'closed': int(c['at'] / 1000) if isinstance(c['at'], (int, float)) else c['at']} if c.get('at') else {})})
assert [s['state'] for s in steps] == ['accepted'] + ['moot'] * 19 + ['accepted'] * 2 and [s['cat'] for s in steps] == ['field'] * 21 + ['endzone']
mins = (steps[19]['at'] - steps[1]['at']) / 60; assert 86 <= mins < 87 and all(a['at'] < b['at'] for a, b in zip(steps, steps[1:]))
# What each step is about, read from its statement: these words must be in it
ABOUT = [('circuits', range(1, 6), 'circuit|gate|wire|sample'), ('graphs', range(6, 13), 'graph|two true wires|unicyclic'), ('rings', range(13, 17), 'cycle'), ('a hidden pair', range(17, 22), 'pair|two-element subset')]
import re
for name, r, words in ABOUT:
    for n in r: assert re.search(words, page(steps[n - 1]['id'])['ask']['plain'].lower()), (name, n)
# The road that answered step 1: the split its page names, down to its last claims
road = []
for p in sorted(glob.glob(f'{ROAD}/*.json')):
    d = json.load(open(p)); r = d.get('result') or {}
    if r.get('result') == 'proved': road.append(d['id'][:12])
top = page(steps[0]['id']); assert 'all seventeen terminal claims proved' in top['concluded']['line'] and len(road) == 17 and not {s['id'] for s in steps} & set(road)
where = {i[3:]: k for k, i in enumerate(ids)}; on = [{'k': where[i], 'cat': cats[rows[where[i]][0]]} for i in road if i in where]; assert len(on) == 15 and all(x['cat'] in ('stands', 'endzone') for x in on)
# The game at step 21, by trying every way: n cups, two coins; a pick of two cups says whether exactly one hides a coin; one answer gets lost, and you see which. Picks are fixed up front.
def works(n, picks):
    P = list(itertools.combinations(range(n), 2))
    return all(len({tuple((a in p) != (b in p) for i, (a, b) in enumerate(picks) if i != lost) for p in P}) == len(P) for lost in range(len(picks)))
def least(n):
    P = list(itertools.combinations(range(n), 2)); D = [set(x) for r in (2, 4) for x in itertools.combinations(range(n), r)]
    cut = {p: [(p[0] in d) != (p[1] in d) for d in D] for p in P}
    for m in range(1, 9):
        for E in itertools.combinations_with_replacement(P, m):
            if all(sum(cut[e][j] for e in E) >= 2 for j in range(len(D))): assert works(n, E); return m
RING = [[i, (i + 1) % 5] for i in range(5)]; assert [least(n) for n in (5, 6, 7)] == [n - n // 6 for n in (5, 6, 7)] == [5, 5, 6] and works(6, RING)
# An example for step 1, with simpler counts than the real ones: two tables of 36 answers, one a neat rule, one a jumble, and every row and column total the same
import random
neat = [[(r + c) % 2 for c in range(6)] for r in range(6)]; mix = [r[:] for r in neat]; rnd = random.Random(4)
for _ in range(400):
    a, b, c, d = rnd.randrange(6), rnd.randrange(6), rnd.randrange(6), rnd.randrange(6)
    if mix[a][c] and mix[b][d] and not mix[a][d] and not mix[b][c]: mix[a][c] = mix[b][d] = 0; mix[a][d] = mix[b][c] = 1
totals = lambda t: ([sum(r) for r in t], [sum(c) for c in zip(*t)]); assert totals(neat) == totals(mix) and sum(x != y for p, q in zip(neat, mix) for x, y in zip(p, q)) >= 14
json.dump({'day': DAY, 'tables': {'neat': neat, 'mix': mix}, 'record': R['generated_at'], 'longest': {'eq': longest['-1'], 'ne': longest['1']}, 'steps': steps, 'minutes': round(mins, 1), 'about': [[n, r[0], r[-1]] for n, r, _ in ABOUT],
           'ends': len(deep), 'road': {'n': len(road), 'at': on, 'ids': road}, 'game': {'cups': 6, 'picks': RING}}, open(OUT, 'w'), separators=(',', ':'))
import datetime; from zoneinfo import ZoneInfo; f = lambda t: datetime.datetime.fromtimestamp(t, ZoneInfo('America/Los_Angeles')).strftime('%b %d %H:%M:%S')
print(len(steps), 'steps,', round(mins, 1), 'minutes from step 2 to step 20;', [(n + 1, f(s['at'])) for n, s in enumerate(steps) if n in (0, 1, 19, 20, 21)], 'closed', [(n + 1, f(s['closed'])) for n, s in enumerate(steps) if 'closed' in s])
