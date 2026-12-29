# What 2026 added up to: tourvid/data/d0101.json for the daily of Jan 1, 2027.
# Usage: daily_year.py <up to, YYYY-MM-DD, midnight Pacific> <out.json> [--draft]
# The record's own totals from every reading in snapshots/, OpenGoat's public log since Dec 27, and the year's outside events (each sourced in
# tour/RESEARCH.md). --draft takes the readings as they stand, for previews before the year closes.
import csv, datetime, glob, json, os, sys
from zoneinfo import ZoneInfo
draft = '--draft' in sys.argv; DAY, OUT = [a for a in sys.argv[1:] if a != '--draft']; HERE = os.path.dirname(os.path.abspath(__file__)); PT = ZoneInfo('America/Los_Angeles')
end = int(datetime.datetime.fromisoformat(DAY).replace(tzinfo=PT).timestamp()); START = 1798358400   # Dec 27, 2026, 00:00 PST
ts = lambda s: datetime.datetime.fromisoformat(s.replace('Z', '+00:00')).timestamp()
series = []
for f in sorted(glob.glob(f'{HERE}/../snapshots/2026-*.json')):
    d = json.load(open(f)); c = d['counters']; at = ts(c['last_checked_at']) if f.endswith('2026-12-09T0047Z.json') else ts(d['generated_at'])   # that file's last check was on Dec 6
    if at < end: series.append([int(at), c['checked'], c['refuted'], c['lemmas']])
assert all(a[0] < b[0] and a[1] <= b[1] and a[2] <= b[2] for a, b in zip(series, series[1:]))
if series[-1][0] < end - 7200 and not draft: sys.exit(f'STOP: the last reading is {datetime.datetime.fromtimestamp(series[-1][0], PT):%b %d %H:%M}; take one within two hours of midnight')
log = list(csv.reader(open(f'{HERE}/../snapshots/settled_log.csv')))[1:]; new = [r for r in log if START <= int(r[1]) < end]
json.dump({'day': DAY, 'from': START, 'to': end, 'draft': draft, 'rope': {s: sum(r[2] == s for r in new) for s in ('eq', 'ne')}, 'series': series,
           'events': [['2026-10-05', '3SUM and shortest paths', 'F0.9'], ['2026-10-31', 'ETH, claimed refuted', 'F0.7'], ['2026-11-22', 'OpenGoat’s record begins', 'F7.11'], ['2026-11-23', 'VP ≠ VNP, claimed', 'F0.10']]}, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
print('draft' if draft else '', len(series), 'readings', series[0], series[-1])
