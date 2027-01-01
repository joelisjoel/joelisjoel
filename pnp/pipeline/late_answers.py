# Of the answers OpenGoat accepted on one Pacific day, how many were written before its pause (Dec 29, 3am) and only accepted since?
# Each answer's own page names the finding it was accepted from, and the page's thread gives that finding's time. Prints counts only; keeps nothing:
# the pages hold contributors' names.
# Usage: late_answers.py snapshots/settled_log.csv 2027-01-01
import collections, csv, json, re, sys, time, urllib.request
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo
log, day = sys.argv[1:3]; PT = ZoneInfo('America/Los_Angeles'); PAUSE = 1798542000
a = datetime.fromisoformat(day).replace(tzinfo=PT); b = a + timedelta(days=1)
R = [r for r in csv.DictReader(open(log)) if a.timestamp() <= int(r['at']) < b.timestamp()]
ASK = re.compile(r'^For .+; provide exact verified numbers and explicit witness structures\.?$'); C = collections.Counter(); ends = []; lost = []
for r in R:
    if r['how'] != 'answer': C[r['side'], 'passed the checker'] += 1; continue
    with urllib.request.urlopen(urllib.request.Request(f"https://data.pequalnp.com/c/pnp/t/{r['task']}.json", headers={'User-Agent': 'python'}), timeout=90) as f: d = json.load(f)
    t = d.get('thread') or []; t = t if isinstance(t, list) else [t]; m = re.search(r'finding ([0-9a-f]{12})', (d.get('concluded') or {}).get('line') or '')
    at = next((x['at'] / 1000 for x in t if m and x.get('id', '').startswith(m[1])), None); time.sleep(.4)
    if at is None: lost.append(r['task']); continue
    early = at < PAUSE; C[r['side'], 'answer written before the pause' if early else 'answer written since'] += 1
    if early: ends.append(at); C[r['side'], 'of those, from the one list of questions'] += bool(ASK.match(d['ask'].get('plain') or ''))
for k in sorted(C): print(*k, C[k])
if ends: print('written from', datetime.fromtimestamp(min(ends), PT), 'to', datetime.fromtimestamp(max(ends), PT))
print('accepted answers whose own time was not found:', lost)
