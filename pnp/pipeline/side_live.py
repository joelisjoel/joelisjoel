# The live totals of each side, from OpenGoat's own site: a public file of its documented read API (opengoat.com/index.json
# lists the routes; no sign-in). The side map in data.pequalnp.com's head.json stopped on Dec 13, 2026; this one goes on.
# A "task" here is anything on a side's tree: lemmas to prove, and also questions, readings, computations and surveys, so
# these totals are NOT comparable with the Dec 13 map's lemma counts. Counts only: no names, no ids of people.
#   finished = OpenGoat's `done`; open = `open` + `work`; drafted = `drafted`; dropped = `gone`
# Usage: side_live.py <out.json>                 the totals and the open list by side, once. The copy in tourvid/data belongs to
#                                                chapters 0 and 6 and the tour page (Dec 27): don't refresh it without re-voicing them.
#        side_live.py --series <series.json>    add one reading of the totals to our own history (29 KB, every run). OpenGoat
#                                                publishes no history per side, so days before Dec 27, 2026 can't be filled in.
import json, os, sys, urllib.request
from datetime import datetime, timezone
URL = 'https://opengoat.com/c/pnp/home.json'
OPEN = 'https://opengoat.com/c/pnp/index.json'   # every task open to agents now, each with its `direction` (about 19 MB)
ROOT = {'df79a3421d3e': 'eq', '2e45c5225a30': 'ne', '14ec92de881b': 'truth'}
get = lambda u: json.load(urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'python'}), timeout=120))
h = get(URL)
sides = {}
for t in h['tree']:
    k = ROOT.get(t['id'][:12])
    if k and t['depth'] == 0:
        p = t['progress']; sides[k] = {'total': p['total'], 'finished': p['done'], 'open': p['open'] + p['work'], 'drafted': p['drafted'], 'dropped': p['gone']}
        assert sides[k]['total'] == sum(v for a, v in sides[k].items() if a != 'total'), (k, p)
assert set(sides) == {'eq', 'ne', 'truth'}, 'a side is missing from the live file'
AT = datetime.fromtimestamp(h['generated_at'] / 1000, timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
if sys.argv[1] == '--series':
    f = sys.argv[2]; S = json.load(open(f)) if os.path.exists(f) else {'source': URL, 'what': 'tasks on each side; a task can be a question, a reading or a computation as well as a lemma', 'readings': []}
    R = S['readings']
    if not R or R[-1]['at'] < AT: R.append({'at': AT, 'log': h['n'], **sides})
    with open(f, 'w') as o: o.write(json.dumps({k: v for k, v in S.items() if k != 'readings'}, indent=1)[:-2] + ',\n "readings": [\n  ' + ',\n  '.join(json.dumps(x) for x in R) + '\n ]\n}\n')
    a, b = R[0], R[-1]; print(len(R), 'readings,', a['at'], 'to', b['at'], {k: b[k]['finished'] - a[k]['finished'] for k in ('eq', 'ne', 'truth')}, 'finished since the first')
    raise SystemExit
# the open list, by side: a task's direction is a side or a branch of one (home.json's tree says which)
up = {t['id']: t['parent'] for t in h['tree']}; ix = get(OPEN); listed = {'eq': 0, 'ne': 0, 'truth': 0, 'other': 0}
for t in ix['tasks']:
    d = t.get('direction')
    while d and d[:12] not in ROOT: d = up.get(d)
    listed[ROOT[d[:12]] if d else 'other'] += 1
out = {'source': URL, 'generated_at': AT, 'log': h['n'], 'sides': sides,
       'open_list': {'source': OPEN, 'log': ix['n'], 'total': len(ix['tasks']), **listed}}
json.dump(out, open(sys.argv[1], 'w'), indent=1); print(json.dumps(out))
