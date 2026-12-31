# What 2026 added up to: tourvid/data/d0101.json for the daily of Jan 1, 2027.
# Usage: daily_year.py <folder with the saved task pages> <site's projects/pnp/tug folder> <the video's date, YYYY-MM-DD> <out.json>
# Where the year's news touches the map of Dec 12: the claims themselves, checked against their own pages on OpenGoat. Kept: ids, each task's
# own description, dates, places on the field. Never who. Plus OpenGoat's own count of checked claims, one point per reading in snapshots/,
# up to its pause of Dec 29. Outside events are sourced in tour/RESEARCH.md.
import datetime, glob, json, os, re, sys
W, TUG, DAY, OUT = sys.argv[1:]; HERE = os.path.dirname(os.path.abspath(__file__)); PAUSE = 1798541502   # the log's last settled task, Dec 29, 2:51:42am Pacific
R = json.load(open(f'{TUG}/tug_v2.json')); cats, titles, N = R['cats'], R['titles'], R['sides']['1']; K = {i[3:]: k for k, i in enumerate(N['ids'])}
page = lambda i: json.load(open(f'{W}/{i}.json')); cat = lambda k: cats[N['rows'][k][0]]
def mark(i):
    d = page(i); assert d['id'].startswith(i); k = K[i]; deps = N['rows'][k][4] if cat(k) == 'field' and isinstance(N['rows'][k][4], list) else []
    return {'id': i, 'k': k, 'cat': cat(k), 'deps': deps, 'plain': d['ask']['plain'], 'state': d['state']}
ROAD, STEP, OTHER, ALG, FREGE, MCSP, TC0 = 'og-56fe520bb8cc og-d2582ed96c67 og-8e0debb94c30 og-ecc34277ca1d og-1e446bfdea06 og-da3fc8edc664 og-5469fbf2eeba'.replace('og-', '').split()
road, step, other, alg, frege, mcsp, tc0 = map(mark, (ROAD, STEP, OTHER, ALG, FREGE, MCSP, TC0))
# the road: a question about the exponential time hypothesis (ETH), and its main step, checked on Dec 11
assert 'exponentialtimehypothesis' in road['plain'].lower() and 'imply P != NP' in road['plain'] and road['cat'] == 'field' and step['k'] in road['deps'] and step['cat'] == 'endzone'
assert page(STEP)['result']['result'] == 'proved' and 'ETH implies PEqualNP.Library.P != PEqualNP.Library.NP' in step['plain']
at = page(STEP)['result']['at']; step['at'] = at if isinstance(at, (int, float)) else datetime.datetime.fromisoformat(at.replace('Z', '+00:00')).timestamp() * 1000
# the other road: it starts from a fast method for 3-SAT, "premise NOT known to hold"; open on the map of Dec 12, replaced by a longer outline on Dec 13
assert 'premise NOT known to hold' in other['plain'] and '3-SAT in time 2^(eps m) for every eps > 0' in other['plain'] and other['cat'] == 'field'
# the algebraic question, and two milestones: open on the map and still open at the pause
assert 'VP versus VNP' in alg['plain'] and 'Frege' in frege['plain'] and 'minimum circuit size problem' in mcsp['plain'] and all(x['cat'] == 'field' and x['state'] in ('open', 'taken') for x in (alg, frege, mcsp))
# December: circuits of majority gates, asked about NP
assert 'majority gates (TC0)' in tc0['plain'] and 'NP outside TC0' in tc0['plain'] and tc0['cat'] == 'field' and tc0['state'] in ('open', 'taken')
eth = [i for i in N['ids'] if re.match(r'(N38 )?ETH\b', titles.get(i, ''))]; assert set(road['deps']) <= {K[i[3:]] for i in eth} | {k for k in road['deps'] if N['ids'][k] not in titles}   # everything under it that we can read is about ETH
ts = lambda s: datetime.datetime.fromisoformat(s.replace('Z', '+00:00')).timestamp(); series = []
for f in sorted(glob.glob(f'{HERE}/../snapshots/2026-*.json')):
    d = json.load(open(f)); c = d['counters']; at = ts(c['last_checked_at']) if f.endswith('2026-12-09T0047Z.json') else ts(d['generated_at'])   # that file's last check was on Dec 6
    series.append([int(at), c['checked']])
assert all(a[0] < b[0] and a[1] <= b[1] for a, b in zip(series, series[1:])) and series[-1][0] >= PAUSE
short = lambda m: {k: m[k] for k in ('id', 'k', 'cat', 'deps')}
json.dump({'day': DAY, 'record': '2026-12-12T12:56:59Z', 'pause': PAUSE, 'eth': len(eth), 'road': short(road), 'step': {**short(step), 'at': step['at'] / 1000}, 'other': short(other), 'alg': short(alg), 'frege': short(frege), 'mcsp': short(mcsp), 'tc0': short(tc0), 'series': series,
           'events': [['2026-10-26', 'SAT', 'F0.7'], ['2026-11-22', 'OpenGoat’s record begins', 'F7.11'], ['2026-11-23', 'VP ≠ VNP', 'F0.10'], ['2026-12-26', 'TC0 and NC1', 'F0.23'], ['2026-12-29', 'OpenGoat pauses', 'F9.13']]}, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
print('road', road['k'], len(road['deps']), 'under it; ETH titles', len(eth), '; main step checked', datetime.datetime.fromtimestamp(step['at'] / 1000), 'UTC; other road', other['k'], len(other['deps']), '; algebraic', len(alg['deps']), '; Frege', len(frege['deps']), '; MCSP', len(mcsp['deps']))
print(len(series), 'readings', series[0], series[-1])
