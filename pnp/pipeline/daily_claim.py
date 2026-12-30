# One claim's life, for the daily of Jan 3: tourvid/data/<day>.json from its task page and the tug of war page's record.
# Usage: daily_claim.py <folder with the saved task page> <claim, first 12 characters> <site's projects/pnp/tug folder> <day, YYYY-MM-DD> <out.json>
# Kept: ids, the task's own one-line description, the formal statement, what happened when, its place on the field, the open question that
# rests on it. Never who: names in the pages are not read.
import datetime, itertools, json, sys
from zoneinfo import ZoneInfo
W, CLAIM, TUG, DAY, OUT = sys.argv[1:]
PT = ZoneInfo('America/Los_Angeles')
L = json.load(open(f'{W}/{CLAIM}.json')); R = json.load(open(f'{TUG}/tug_v2.json'))
ev = sorted(({'kind': e['kind'], 'n': e['n'], 'at': e['at'] / 1000, **({'result': e['result']} if 'result' in e else {})} for e in L['timeline']['events']), key=lambda e: (e['at'], e['n']))
if len(ev) != L['timeline']['total'] or L['result']['result'] != 'proved' or 'lean4' not in L['result']['pin']: sys.exit('STOP: not the whole timeline, or not proved in Lean')
tries, held = [], None                                   # each time it was held: from taken to put back, or to the proof
for e in ev:
    if e['kind'] == 'taken': held = e['at']
    if e['kind'] in ('dropped', 'submitted') and held: tries.append([held, e['at'], 'proof' if e['kind'] == 'submitted' else 'put back']); held = None
if [t[2] for t in tries] != ['put back', 'put back', 'proof']: sys.exit(f'STOP: the tries are {tries}: the script tells another story')
side = next(s for s in ('-1', '1') if f'og-{CLAIM}' in R['sides'][s]['ids']); ids, rows = R['sides'][side]['ids'], R['sides'][side]['rows']; k = ids.index(f'og-{CLAIM}')
up = [j for j, r in enumerate(rows) if len(r) > 4 and isinstance(r[4], list) and k in r[4]]; assert len(up) == 1 and R['cats'][rows[k][0]] == 'endzone' and R['cats'][rows[up[0]][0]] == 'field', up
deps = rows[up[0]][4]; assert all(R['cats'][rows[d][0]] == 'endzone' for d in deps)
# The two-layer count, checked by trying: an AND of some switches (each on, off or ignored) that is true only for odd patterns can't ignore
# any switch, because flipping the ignored one gives an even pattern it also accepts. So an OR of ANDs needs one AND per odd pattern.
for n in range(1, 8):
    odd = [p for p in itertools.product((0, 1), repeat=n) if sum(p) % 2]; assert len(odd) == 2 ** (n - 1)
    for gate in itertools.product((0, 1, None), repeat=n):
        if None in gate: free = [i for i, x in enumerate(gate) if x is None]; assert any(sum(x or 0 for x in gate) + a & 1 == 0 for a in (0, 1)) and free
# How many claims on the map have a result: proved in service, or proved and retired to the stands. One small fact each.
results = {n: sum(R['cats'][r[0]] in ('endzone', 'stands') for r in R['sides'][s]['rows']) for s, n in (('-1', 'eq'), ('1', 'ne'))}
title = R['titles'][ids[up[0]]]
json.dump({'day': DAY, 'results': results, 'record': R['generated_at'], 'side': side,
           'claim': {'id': CLAIM, 'k': k, 'plain': L['ask']['plain'], 'lean': ' '.join(L['ask']['payload']['text'].split()), 'pin': L['result']['pin'].split('+')[0], 'events': ev, 'tries': tries},
           'question': {'id': ids[up[0]][3:], 'k': up[0], 'plain': title, 'deps': deps}, 'gates': [2 ** (n - 1) for n in range(1, 8)]}, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
print(results, [(e['kind'], datetime.datetime.fromtimestamp(e['at'], PT).strftime('%b %d %H:%M:%S')) for e in ev]); print(k, up, len(deps), title)
