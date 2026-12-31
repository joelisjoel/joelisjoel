"""Jan 11's daily: how a slightly faster program proves a limit (Williams 2010, 2011), and the claims on the map that follow the method.

    python3 -I pipeline/daily_method.py <tug_v2.json> <walk.json> <folder of saved task pages> 2027-01-11 <out.json>
"""
import json, os, sys
FIELD, WALK, PAGES, DAY, OUT = sys.argv[1:6]; F = json.load(open(FIELD)); W = json.load(open(WALK)); CAT = F['cats']
ids = {s: F['sides'][s]['ids'] for s in ('-1', '1')}; at = {i[3:]: (s, k) for s in ids for k, i in enumerate(ids[s])}; cat = lambda s, k: CAT[F['sides'][s]['rows'][k][0]]
stop = next(s for s in W['stops'] if s['key'] == 'williams-2010'); lit = sorted(stop['lit']['1']); assert len(lit) == 2813 and '2,736 were still in play' in stop['text']
rows = F['sides']['1']['rows']; play = [k for k in lit if cat('1', k) == 'field' or (cat('1', k) in ('endzone', 'stands') and rows[k][2] > 0)]; assert len(play) == 2736, len(play)   # open, or a result with an open claim above it
C = {}
for n, i in (('method', 'f273848a3537'), ('done', 'b82b580c88a5'), ('next', '5469fbf2eeba'), ('routes', '45b8128cc4bc')):
    d = json.load(open(os.path.join(PAGES, i + '.json'))); C[n] = {'id': 'og-' + i, 'side': at[i][0], 'k': at[i][1], 'cat': cat(*at[i]), 'state': d['state'], 'plain': ' '.join(d['ask']['plain'].split())[:420]}
assert 'satisfiability algorithm' in C['method']['plain'] and 'time-hierarchy contradiction' in C['method']['plain'] and C['next']['state'] == C['routes']['state'] == 'open'
json.dump({'day': DAY, 'record': F['generated_at'], 'lit': {'1': lit}, 'play': len(play), 'claims': C}, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(lit), len(play), sum(cat('1', k) == 'field' for k in lit), {k: (v['k'], v['cat'], v['state']) for k, v in C.items()})
