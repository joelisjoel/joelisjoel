"""Jan 12's daily: what a finished answer looks like. A method from above and a limit from below that meet, on the smallest grid product, and the gap P vs NP still has.

    python3 -I pipeline/daily_close.py <tug_v2.json> <folder of saved task pages> 2027-01-12 <out.json>
"""
import datetime, json, os, re, sys, zoneinfo
FIELD, PAGES, DAY, OUT = sys.argv[1:5]; F = json.load(open(FIELD)); T, CAT = F['titles'], F['cats']; PT = zoneinfo.ZoneInfo('America/Los_Angeles')
at = {i: (s, k) for s in ('-1', '1') for k, i in enumerate(F['sides'][s]['ids'])}; cat = lambda s, k: CAT[F['sides'][s]['rows'][k][0]]
# every claim that says in its own words that it is about the grid product (matrix multiplication) itself. All matches read by eye on Dec 31; eight of Equal's nine only use the word in passing.
hit = {s: [k for k, i in enumerate(F['sides'][s]['ids']) if i in T and re.search(r'matrix[- ](multipl|product)|matmul', T[i], re.I)] for s in ('-1', '1')}
eq = {'og-84debfdd87b2'}; lit = {'1': hit['1'], '-1': [k for k in hit['-1'] if F['sides']['-1']['ids'][k] in eq]}
assert (len(hit['1']), len(hit['-1']), len(lit['-1'])) == (32, 9, 1) and all(cat('1', k) == 'stands' for k in lit['1']), (len(hit['1']), len(hit['-1']), len(lit['-1']))
def claim(i, words, kind, n):   # one step of the proof on the map: the number it fixes, and when a checker accepted it
    d = json.load(open(os.path.join(PAGES, i + '.json'))); s, k = at['og-' + i]; p = ' '.join(d['ask']['plain'].split())
    assert words in p and d['result']['result'] == 'proved' and d['concluded']['as'] == 'accepted', i
    t = datetime.datetime.fromtimestamp(d['result']['at'] / 1000, PT); assert (t.month, t.day) == (12, 9)
    return {'id': 'og-' + i, 'side': s, 'k': k, 'cat': cat(s, k), 'kind': kind, 'n': n, 'at': d['result']['at'], 'clock': t.strftime('%-I:%M am'), 'plain': p[:300]}
steps = [claim('2fec0821c033', 'has rank at most a*b*c', 'method', 2 * 2 * 2), claim('73e79fdd2b9c', 'has rank at most 7 over Q', 'method', 7),
         claim('e547969f9958', 'does not have rank at most n^2 - 1', 'limit', 2 ** 2), claim('669e45f65868', 'does not have rank at most 6', 'limit', 7)]
assert [s['at'] for s in steps] == sorted(s['at'] for s in steps); took = (steps[-1]['at'] - steps[0]['at']) / 60000; assert 60 < took < 70
# nobody proved either half on the map before these: the other claims of the same two facts, checked later
for i in ('fc565ef32655', '7574e2582c7b'): assert json.load(open(os.path.join(PAGES, i + '.json')))['result']['at'] > steps[1]['at']
for i in ('b0bb33be4342', '18222b739ff2'): assert json.load(open(os.path.join(PAGES, i + '.json')))['result']['at'] > steps[3]['at']
N = 100; allw = 2 ** N; gap = {'inputs': N, 'limit': round(3.1 * N), 'all': str(allw), 'digits': len(str(allw))}
json.dump({'day': DAY, 'record': F['generated_at'], 'lit': lit, 'steps': steps, 'took': round(took), 'gap': gap}, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
print({s: len(v) for s, v in lit.items()}, [(s['clock'], s['kind'], s['n'], s['k']) for s in steps], round(took, 1), 'minutes', gap)
