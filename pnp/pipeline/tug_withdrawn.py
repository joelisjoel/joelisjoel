"""What the withdrawn claims on Equal's largest line of attack ("a faster algorithm") are, on the tug of war field (Dec 12).

    python3 -I pipeline/tug_withdrawn.py <page's tug_v2.json> tourvid/data/field_1212.json <folder of saved tasks> <out.json>

Each claim's public page (opengoat.com/c/pnp/t/<id>.json) is read and saved outside the repository first (those pages name contributors).
Only counts are written here. Tried = OpenGoat's record counts at least one try. Days are UTC.
"""
import collections, json, os, sys, time
A, F, OUT = json.load(open(sys.argv[1])), json.load(open(sys.argv[2])), sys.argv[4]; Q = A['sides']['-1']
line = F['ideas']['fastalg']; ids = [Q['ids'][k][3:] for k in line if A['cats'][Q['rows'][k][0]] == 'withdrawn']; tried = 0; days = collections.Counter()
for i in ids:
    d = json.load(open(os.path.join(sys.argv[3], i + '.json'))); assert d['id'].startswith(i), i
    tried += d['counts'].get('tries', 0) > 0; days[time.strftime('%Y-%m-%d', time.gmtime((d.get('opened_at') or d['since']) / 1000))] += 1
day, most = days.most_common(1)[0]
out = {'source': 'opengoat.com/c/pnp/t/<id>.json, each withdrawn claim of the line on the Dec 12 field', 'line': len(line), 'withdrawn': len(ids), 'tried': tried, 'untried': len(ids) - tried, 'busiest_day': [day, most]}
json.dump(out, open(OUT, 'w'), indent=1); print(out)
