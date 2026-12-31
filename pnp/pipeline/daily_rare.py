"""Jan 9's daily: if the hard cases were rare, P would equal NP (Berman 1978 for one label per size, Mahaney 1982 in full).

    python3 -I pipeline/daily_rare.py <tug_v2.json> <walk.json> <folder of saved task pages> 2027-01-09 <out.json>

The puzzle: a search where every guess splits in two, and each branch carries one of three labels. Same label, same answer. So one branch for each label is enough, at every step.
"""
import json, os, random, re, sys
FIELD, WALK, PAGES, DAY, OUT = sys.argv[1:6]; F = json.load(open(FIELD)); T = {**F['titles'], **json.load(open(WALK))['said']}; CAT = F['cats']
ids = {s: F['sides'][s]['ids'] for s in ('-1', '1')}; at = {i[3:]: (s, k) for s in ids for k, i in enumerate(ids[s])}; cat = lambda s, k: CAT[F['sides'][s]['rows'][k][0]]
page = lambda i: json.load(open(os.path.join(PAGES, i + '.json')))
RX = re.compile(r'Mahaney|Berman(?! et al)|[Ss]parse (set|language|route|search|target|NP|bridge)|[Tt]ally (set|search|language|target|route|version)|[Tt]ally[- ](NP|reduction)|'
                r'\bSPARSE-(PROPER|COMPL|INSIDE|COUNT|SUB|UNION|FINITE|EMPTY|NOT|CUM|LANG|SET)|\bTALLY-|Defs/SparseLanguages')
# read by eye, Dec 30: these match the words but are about something else (another Berman, sums and tables, padding); three more belong to Equal's own version of the search
NOT = {'-1': '0de3fe077702 1cc6f931fc27 2f294d302097 a43dc30c078c facc0c54cc8c', '1': '0fb1f21d89a8 ebafd8a75855 9187be871b4d 94b0f78e9764'}; MORE = {'-1': 'fa490f20c7cb aca60a1aa978 20439f1adfca', '1': ''}
lit = {s: sorted({k for k, i in enumerate(ids[s]) if RX.search(T.get(i, '')) and i[3:] not in NOT[s].split()} | {at[w][1] for w in MORE[s].split()}) for s in ids}
assert (len(lit['-1']), len(lit['1'])) == (20, 36), (len(lit['-1']), len(lit['1']))
full, ask, step, route = (page(i) for i in ('30128968cdcd', '925328423c90', 'f57f80f43762', 'aca60a1aa978'))
assert full['result']['result'] == 'proved' and 'a sparse NP-hard language gives P = NP' in full['ask']['plain'] and step['result']['result'] == 'proved' and 'equal labels agree on it' in step['ask']['plain']
assert 'a sparse NP-hard language forces P = NP' in ask['ask']['plain'] and cat(*at['925328423c90']) == 'field'
under = [k for k in F['sides']['1']['rows'][at['925328423c90'][1]][4]]
# the search tree: four guesses, sixteen branches. Label A leads to the answer; a branch does if and only if one of its two does. Same label, same answer
rnd = random.Random(1); tree = [['A']]
for d in range(4):
    row = []
    for x in tree[-1]: row += rnd.choice([['A', 'B'], ['C', 'A'], ['B', 'A'], ['A', 'C']]) if x == 'A' else rnd.choice([['B', 'C'], ['C', 'B'], ['B', 'B'], ['C', 'C']])
    tree.append(row)
assert all(('A' in tree[d + 1][2 * i:2 * i + 2]) == (x == 'A') for d in range(4) for i, x in enumerate(tree[d]))
keep = [[0]]
for d in range(1, 5):
    seen, k = set(), []
    for p in keep[-1]:
        for c in (2 * p, 2 * p + 1):
            if tree[d][c] not in seen: seen.add(tree[d][c]); k.append(c)
    keep.append(k)
assert [len(k) for k in keep] == [1, 2, 3, 3, 3] and all('A' in [tree[d][c] for c in k] for d, k in enumerate(keep)), [len(k) for k in keep]      # never wider than three, and the answer is never lost
C = {n: {'id': 'og-' + i, 'side': at[i][0] if i in at else None, 'k': at[i][1] if i in at else None, 'cat': cat(*at[i]) if i in at else None, 'state': d['state'], 'plain': ' '.join(d['ask']['plain'].split())[:420]}
     for n, i, d in (('full', '30128968cdcd', full), ('ask', '925328423c90', ask), ('step', 'f57f80f43762', step), ('route', 'aca60a1aa978', route))}
json.dump({'day': DAY, 'record': F['generated_at'], 'lit': lit, 'under': len(under), 'tree': tree, 'keep': keep, 'big': str(2 ** 100), 'claims': C}, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
print(tree, keep, {k: (v['side'], v['k'], v['cat'], v['state']) for k, v in C.items()}, len(under), f"{2 ** 100:,}")
