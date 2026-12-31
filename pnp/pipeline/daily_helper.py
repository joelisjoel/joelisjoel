"""Jan 8's daily: a magic helper, two made-up worlds, and the wall they make (Baker, Gill and Solovay, 1975).

    python3 -I pipeline/daily_helper.py <tug_v2.json> <walk.json> <folder of saved task pages> 2027-01-08 <out.json>

The game: 2^n boxes, one for each name of n zeros and ones. A program may open q of them; all it opens are empty. If q < 2^n, a box is left, so whatever it answers can be made wrong.
"""
import json, os, re, sys
FIELD, WALK, PAGES, DAY, OUT = sys.argv[1:6]; A = json.load(open(FIELD)); W = json.load(open(WALK)); CAT = A['cats']; T = {**A['titles'], **W['said']}
page = lambda i: json.load(open(os.path.join(PAGES, i + '.json'))); at = {i[3:]: (s, k) for s in ('-1', '1') for k, i in enumerate(A['sides'][s]['ids'])}; cat = lambda i: CAT[A['sides'][at[i][0]]['rows'][at[i][1]][0]]
# claims about computers with a helper: the 1975 result, its parts, the definitions they share, and its later cousin (algebrization). All 71 read by eye, Dec 30
RX = re.compile(r'Baker.{0,6}Gill|\bBGS|relativi[sz]|Defs/Oracle|f89c849161f6|algebri[sz]', re.I)
lit = {s: [k for k, i in enumerate(A['sides'][s]['ids']) if RX.search(T.get(i, ''))] for s in ('-1', '1')}; assert (len(lit['-1']), len(lit['1'])) == (6, 65)
# the two worlds, each proved on its own page, and the open claim that asks which step would fail
apart, half, open_, top = (page(i) for i in ('f89c849161f6', 'a11789a553e8', '38ccaf7f7102', '5fcae0fa2f98')); same = page('aa2befe9e16d')
for d in (apart, half, same): assert d['state'] in ('accepted', 'verified') and d['result']['result'] == 'proved', d['state']
assert top['state'] == 'accepted' and 'aa2befe9e16d' in top['concluded']['line'] and open_['state'] == 'open' and cat('38ccaf7f7102') == 'field'
eq = A['sides']['-1']; reach = [(r[3], i[3:]) for i, r in zip(eq['ids'], eq['rows']) if CAT[r[0]] == 'field']; assert max(reach)[1] == '38ccaf7f7102'          # Equal's open claim nearest the middle
# the small game: five of sixteen; the boxes on screen are one play of it
looks = [6, 11, 1, 14, 9]; hide = 4; assert len(set(looks)) == 5 and hide not in looks and max(looks + [hide]) < 16
# at scale: n x n x n looks at 2^n boxes
scale = [{'n': n, 'boxes': 2 ** n, 'looks': n ** 3} for n in (10, 20)]; assert scale[0]['boxes'] - scale[0]['looks'] == 24 and scale[1]['looks'] / scale[1]['boxes'] < 0.01
assert all(n ** 3 < 2 ** n for n in range(10, 400))                                                       # from ten letters on, a box is always left
say = lambda d: ' '.join(d['ask']['plain'].split())
C = {n: {'id': 'og-' + i, 'side': at.get(i, (None, None))[0], 'k': at.get(i, (None, None))[1], 'cat': cat(i) if i in at else None, 'state': d['state'], 'plain': say(d)[:420]}
     for n, i, d in (('apart', 'f89c849161f6', apart), ('half', 'a11789a553e8', half), ('same', 'aa2befe9e16d', same), ('top', '5fcae0fa2f98', top), ('open', '38ccaf7f7102', open_))}
json.dump({'day': DAY, 'record': A['generated_at'], 'lit': lit, 'game': {'boxes': 16, 'looks': looks, 'hide': hide}, 'scale': scale, 'claims': C}, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
print({k: (v['side'], v['k'], v['cat'], v['state']) for k, v in C.items()}, scale)
