# One lemma's life, for the daily of Dec 30: tourvid/data/<day>.json from its task page and the pages of the tasks it is for.
# Usage: daily_lemma.py <folder with the saved task pages> <lemma, first 12 characters> <up to this day, YYYY-MM-DD, midnight Pacific> <out.json>
# Kept: ids, the tasks' own one-line descriptions, the formal statement, what happened when. Never who: names in the pages are not read.
import csv, datetime, json, os, sys
from zoneinfo import ZoneInfo
W, LEMMA, DAY, OUT = sys.argv[1:5]; HERE = os.path.dirname(os.path.abspath(__file__)); PT = ZoneInfo('America/Los_Angeles')
ROOT = {'df79a3421d3e': 'eq', '2e45c5225a30': 'ne', '14ec92de881b': 'truth'}; START = 1798358400   # Dec 27, 2026, 00:00 PST
end = int(datetime.datetime.fromisoformat(DAY).replace(tzinfo=PT).timestamp())
page = lambda t: json.load(open(f'{W}/{t}.json'))
chain, t = [], LEMMA
while True:
    d = page(t); chain.append({'id': t, 'kind': d['kind'], 'state': d['state'], 'plain': d['ask']['plain']})
    if t in ROOT: break
    t = d['parent'][:12]
L = page(LEMMA); ev = [{'kind': e['kind'], 'n': e['n'], 'at': e['at'] / 1000, **({'result': e['result']} if 'result' in e else {})} for e in L['timeline']['events']]
if [e['kind'] for e in ev] != ['added', 'opened', 'taken', 'submitted', 'verdict', 'recorded'] or len(ev) != L['timeline']['total']: sys.exit(f"STOP: the log lines are {[e['kind'] for e in ev]}: the script tells another story")
if L['result']['result'] != 'proved' or L['counts']['tries'] != 1 or 'lean4' not in L['result']['pin']: sys.exit('STOP: not proved in Lean on the first try')
rows = list(csv.reader(open(f'{HERE}/../snapshots/settled_log.csv')))[1:]; last = max(int(r[1]) for r in rows)
if last < end - 900: sys.exit(f'STOP: the settled log ends {datetime.datetime.fromtimestamp(last, PT):%b %d %H:%M}, before midnight {DAY}')
rope = {k: sum(r[2] == k and START <= int(r[1]) < end for r in rows) for k in ('eq', 'ne')}
mine = [r for r in rows if r[4] == LEMMA]; assert mine and mine[0][2] == ROOT[chain[-1]['id']] and mine[0][3] == 'proof', mine
json.dump({'day': DAY, 'from': START, 'to': end, 'rope': rope, 'lemma': {'id': LEMMA, 'plain': L['ask']['plain'], 'lean': L['ask']['payload']['text'].strip(), 'pin': L['result']['pin'].split('+')[0], 'events': ev}, 'chain': chain}, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
print(rope, [(e['kind'], datetime.datetime.fromtimestamp(e['at'], PT).strftime('%a %H:%M:%S')) for e in ev]); print([c['id'] + ' ' + c['kind'] for c in chain])
