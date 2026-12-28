# The live rope's data (the tug of war page, backlog 18): what each side has settled since our first reading.
# Usage: build_tug_live.py snapshots/side_series.json snapshots/settled_sample.json <out live.json>
# A bar runs between two of our readings, at least an hour apart (closer ones are merged). A day is a Pacific day, and its count
# runs from the last reading of the day before to its own last reading. Nothing is filled in between readings.
import json, sys
from datetime import datetime, timezone
from zoneinfo import ZoneInfo
series, sample, out = sys.argv[1:4]
R = json.load(open(series))['readings']; S = json.load(open(sample)); PT = ZoneInfo('America/Los_Angeles')
ts = lambda r: int(datetime.strptime(r['at'], '%Y-%m-%dT%H:%M:%SZ').replace(tzinfo=timezone.utc).timestamp())
K = ('eq', 'ne', 'truth'); did = lambda a, b: {k: b[k]['finished'] - a[k]['finished'] for k in K}
bars, a = [], R[0]
for r in R[1:]:
    if ts(r) - ts(a) >= 3600: bars.append({'from': ts(a), 'to': ts(r), **did(a, r)}); a = r
if a is not R[-1]:   # a last reading too close to the one before joins the bar before it
    if bars: b = bars.pop(); a = next(r for r in R if ts(r) == b['from'])
    bars.append({'from': ts(a), 'to': ts(R[-1]), **did(a, R[-1])})
days, prev = [], R[0]
for d in sorted({datetime.fromtimestamp(ts(r), PT).date() for r in R}):
    last = [r for r in R if datetime.fromtimestamp(ts(r), PT).date() == d][-1]
    days.append({'day': d.isoformat(), 'to': ts(last), **did(prev, last)}); prev = last
total = did(R[0], R[-1])
for k in K:
    assert total[k] == sum(b[k] for b in bars) == sum(d[k] for d in days) >= 0, k
    assert all(b[k] >= 0 for b in bars), f'{k}: a settled count went down between readings; look before publishing'
top = max(({'from': b['from'], 'to': b['to'], 'n': b['eq'] + b['ne']} for b in bars), key=lambda x: x['n'])
L = {'source': 'https://opengoat.com/c/pnp/home.json', 'first': ts(R[0]), 'last': ts(R[-1]), 'readings': len(R), 'settled': total, 'busiest': top, 'bars': bars, 'days': days, 'sample': S}
json.dump(L, open(out, 'w'), separators=(',', ':')); print(total, len(bars), 'bars', len(days), 'days', 'busiest', top)
