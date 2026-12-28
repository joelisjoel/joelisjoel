# Numbers for chapter 6 ("What would answer it?"), from files in this repo: python3 _gen/answer_data.py -> data/answer.json
#   copies   when each saved copy of OpenGoat's record was made, and whether its "breakthrough" field held anything (../snapshots/20*.json)
#   settled  tasks each side settled in OpenGoat's public log, midnight PT on Dec 27 to the last read (../snapshots/settled_log.csv)
import csv, glob, json, os
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
copies = []
for f in sorted(glob.glob(R + '/snapshots/20*.json')):
    d = json.load(open(f)); assert 'breakthrough' in d, f
    copies.append({'at': d['generated_at'], 'flag': bool(d['breakthrough'])})
log = json.load(open(R + '/snapshots/settled_log.json')); rows = list(csv.DictReader(open(R + '/snapshots/settled_log.csv')))
n = {s: sum(r['side'] == s for r in rows) for s in ('eq', 'ne')}
out = {'copies': copies, 'settled': {'from': log['from'], 'to': log['to'], **n}}
json.dump(out, open(os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/data/answer.json', 'w'), indent=1)
print(len(copies), 'copies,', copies[0]['at'], 'to', copies[-1]['at'], 'flags', sum(c['flag'] for c in copies), '| settled', out['settled'])
