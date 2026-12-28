# The live rope's data (the tug of war page, backlog 18): what each side has settled since our first reading.
# Usage: build_tug_live.py snapshots/side_series.json snapshots/settled_sample.json <out live.json> [--looked "what a person found"]
# It stops, writing nothing, if the totals don't add up, a count went down, or a side's day is more than 5 times its day before
# (the studio's rule, Dec 27: someone looks first; --looked says what they found). Its output goes in the site PR.
# A bar runs between two of our readings, at least an hour apart (closer ones are merged). A day is a Pacific day, and its count
# runs from the last reading of the day before to its own last reading. Nothing is filled in between readings.
import json, sys
from datetime import datetime, timezone
from zoneinfo import ZoneInfo
series, sample, out = sys.argv[1:4]; looked = sys.argv[sys.argv.index('--looked') + 1] if '--looked' in sys.argv else ''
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
    if any(did(p, q)[k] < 0 for p, q in zip(R, R[1:])): sys.exit(f'STOP: {k}: a settled count went down between two readings')
    if not total[k] == sum(b[k] for b in bars) == sum(d[k] for d in days): sys.exit(f'STOP: {k}: the bars or the days do not add up to the total')
jumps = [f"{q['day']} {k}: {q[k]:,} after {p[k]:,}" for p, q in zip(days, days[1:]) for k in ('eq', 'ne') if q[k] > 5 * max(p[k], 1)]
if jumps and not looked: sys.exit('STOP: more than 5 times the day before: ' + '; '.join(jumps))
top = max(({'from': b['from'], 'to': b['to'], 'n': b['eq'] + b['ne']} for b in bars), key=lambda x: x['n'])
L = {'source': 'https://opengoat.com/c/pnp/home.json', 'first': ts(R[0]), 'last': ts(R[-1]), 'readings': len(R), 'settled': total, 'busiest': top, 'bars': bars, 'days': days, 'sample': S}
json.dump(L, open(out, 'w'), separators=(',', ':'))
pt = lambda s: datetime.fromtimestamp(s, PT).strftime('%a %b %-d, %-I:%M%p PT')
print(f"readings: {len(R)}, {pt(L['first'])} to {pt(L['last'])}\nsettled: Equal {total['eq']:,}, Not equal {total['ne']:,}, Truth {total['truth']:,}")
print('days: ' + '; '.join(f"{d['day']} {d['eq']:,} / {d['ne']:,}" for d in days))
print('OK: bars and days add up to the totals; no count went down; ' + (f'jumps looked at ({"; ".join(jumps)}): {looked}' if jumps else 'no day over 5 times the day before' if len(days) > 1 else 'one day only, so no day before to compare'))
