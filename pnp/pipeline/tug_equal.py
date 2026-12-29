"""The claims tour chapter 3, "Why take equal seriously?", lights up on the tug of war field.

    python3 -I pipeline/tug_equal.py <page's tug_v2.json> <field_1212.json> <out.json>

- A claim is picked when its own statement names the thing. Only statements the page holds are read (8,121 of Equal's 13,224 and 10,174 of Not
  equal's 12,332, each cut at 180 characters), so every count is "at least".
- coloring   both sides: the statement names coloring (coloring, colors, 3COL, threeCol), in either spelling
- sat        Equal: names SAT or satisfiability
- primes     Equal: names the tests for primes behind two known results, AKS (Agrawal, Kayal, Saxena 2002) and Pratt's certificates (1975)
- lp         Equal: the line LINE-E05, "can a polynomial linear program decide an NP-hard problem?", what it rests on, and the claims that name it
             or its two results (Yannakakis 1991; Fiorini, Massar, Pokutta, Tiwary, de Wolf 2012)
- levin      Equal: the claims under Levin's search and existence without construction (field_1212.json `ideas.exist`)
- refuted    both sides: every claim the record shows false, read or not
- marked     single claims the video points at, by id
Output: each claim's place in the page's field (the order of field_1212.json), and how many are in play.
"""
import json, re, sys
A, F = json.load(open(sys.argv[1])), json.load(open(sys.argv[2])); LIVE = {'field', 'endzone', 'parked'}
ids = {s: A['sides'][s]['ids'] for s in ('-1', '1')}; rows = {s: F['sides'][s]['rows'] for s in ids}; cat = lambda s, k: F['cats'][rows[s][k][0]]
for s in ids: assert len(ids[s]) == len(rows[s])
def pick(s, rx): R = re.compile(rx); return [k for k, i in enumerate(ids[s]) if R.search(A['titles'].get(i, ''))]
COLOR = r'(?i)\b3-?col\b|threeCol|colou?r(?:ing|able|ability|ings)\b|\bcolou?rs?\b(?! refinement)|\bcolou?red\b'
MARKED = {'clock': '1a879e3eaca3', 'machine': 'a143dbeef2d8', 'levin': '2c639dce1764', 'share': '1d25ca23019d', 'aks': '6df1af7b1465', 'binomial': 'a615f40caad2', 'lp': '7265dca6afb5'}
at = {i[3:]: k for k, i in enumerate(ids['-1'])}; marked = {n: at[i] for n, i in MARKED.items()}
G = {'coloring': {s: pick(s, COLOR) for s in ids}, 'refuted': {s: [k for k in range(len(ids[s])) if cat(s, k) == 'refuted'] for s in ids},
     'sat': {'-1': pick('-1', r'\b3?-?SAT\b|(?i:satisfiab)')}, 'primes': {'-1': pick('-1', r'\bAKS\b|Agrawal|(?i:\bpratt\b)|(?i:primality)')},
     'lp': {'-1': sorted(set(pick('-1', r'\bE05\b|Fiorini|(?<!Schaffer-)Yannakakis 1991|(?i:extension complexity)')) | set(rows['-1'][marked['lp']][4]))}, 'levin': {'-1': F['ideas']['exist']}}
out = {'record': A['generated_at'], 'read': {s: sum(i in A['titles'] for i in ids[s]) for s in ids}, 'of': {s: len(ids[s]) for s in ids}, 'marked': marked,
       'groups': {n: {s: {'at': u, 'n': len(u), 'play': sum(cat(s, k) in LIVE for k in u)} for s, u in g.items()} for n, g in G.items()}}
json.dump(out, open(sys.argv[3], 'w'), separators=(',', ':'))
print('read', out['read'], 'of', out['of'])
for n, g in out['groups'].items(): print(n.ljust(10), {('equal' if s == '-1' else 'not equal'): (v['n'], 'in play', v['play']) for s, v in g.items()})
if '-v' in sys.argv:
    for n in ('coloring',): [print('   NE', A['titles'][ids['1'][k]][:150]) for k in out['groups'][n]['1']['at'][::4]]
    for n in ('primes', 'lp', 'sat'): [print('  ', n, cat('-1', k), A['titles'].get(ids['-1'][k], '(no statement on the page)')[:140]) for k in out['groups'][n]['-1']['at'][:: (6 if n == 'sat' else 1)]]
