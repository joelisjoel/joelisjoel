# New work, or older work signed off since the restart? Each task settled since OpenGoat's pause gets the date its result was made, beside the date it was logged.
# A proof's or refutation's own log entry names that moment (settled_log.py keeps it). An accepted answer's doesn't, so its task page is read here: it names
# the finding the answer was accepted from, and the page's thread dates that finding. One request per answer, with a pause; safe to stop and run again.
# The pages hold contributors' names: only the date is kept. Prints counts.
# Usage: own_dates.py snapshots/settled_log.csv
import collections, csv, json, os, re, sys, time, urllib.request
from datetime import datetime
from zoneinfo import ZoneInfo
log = sys.argv[1]; PT = ZoneInfo('America/Los_Angeles'); PAUSE, RESUME = 1798542000, 1798790400   # Dec 29, 3am, and Jan 1, 12am
R = list(csv.DictReader(open(log))); K = ('log', 'at', 'side', 'how', 'task', 'done'); lost = []
def save():
    with open(log + '.part', 'w') as f: f.write(','.join(K) + '\n' + ''.join(','.join(r[k] or '' for k in K) + '\n' for r in R))
    os.replace(log + '.part', log)
def page(i):
    with urllib.request.urlopen(urllib.request.Request(f'https://data.pequalnp.com/c/pnp/t/{i}.json', headers={'User-Agent': 'python'}), timeout=90) as f: d = json.load(f)
    time.sleep(.4); return d
since = [r for r in R if int(r['at']) >= RESUME]; todo = [r for r in since if not r['done']]
for k, r in enumerate(todo):
    d = page(r['task']); t = d.get('thread') or []; t = t if isinstance(t, list) else [t]; c = d.get('concluded') or {}
    named = set(re.findall(r'\b[0-9a-f]{12}\b', c.get('line') or ''))   # one line can accept several findings; the task's own is in its thread
    at = max((x['at'] for x in t if x.get('id', '')[:12] in named), default=None) if r['how'] == 'answer' else (d.get('result') or {}).get('at') if isinstance(d.get('result'), dict) else None
    if at: r['done'] = str(at // 1000)
    else: r['done'] = '0'; lost.append(r['task'])   # looked up, and no date given: an answer carried by another task, say
    if k % 50 == 49: save()
save()
C = collections.Counter(); day = lambda r: datetime.fromtimestamp(int(r['at']), PT).strftime('%a %b %-d')
for r in since:
    if int(r['done'] or 0): C[day(r), r['side'], r['how'] == 'answer', int(r['done']) < PAUSE] += 1
    if int(r['done'] or 0) > int(r['at']) + 60: sys.exit(f"STOP: {r['task']} was made after it was logged")
for d in dict.fromkeys(day(r) for r in since):
    for s, w in (('eq', 'Equal'), ('ne', 'Not equal'), ('truth', 'Truth')):
        g = lambda a, o: C[d, s, a, o]; print(f'{d} {w}: new {g(0, 0) + g(1, 0)} ({g(0, 0)} passed the checker, {g(1, 0)} answers); from before the pause {g(0, 1) + g(1, 1)} ({g(0, 1)} passed the checker, {g(1, 1)} answers)')
print(f'{len(todo)} looked up now; no date found for {len(lost)}', lost[:8])
