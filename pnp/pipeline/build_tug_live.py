# The live rope's data (the tug of war page, backlog 18): what each side has settled since midnight, Dec 27 (Pacific).
# Usage: build_tug_live.py snapshots/settled_log.csv <out live.json> [--looked "what a person found"]
# It stops, writing nothing, if the sums don't add up, a task is listed twice, an hour in the middle is empty for both sides and can't be
# accounted for (so it may be a gap in our copy of the log), or a side's day is more than 5 times its day before (the studio's rule, Dec 27: someone looks first; --looked
# says what they found). It looks only at days that weren't complete in the <out live.json> it replaces, so a jump is looked at once, not
# at every later run. Its output goes in the site PR.
# A bar covers whole clock hours: one hour at first, then 2, 3, 6, 12 or 24 so there are never more than 48. A day is a Pacific day.
# The file holds numbers only, under a fixed set of keys: every word and link the page shows lives in the page (Dec 27).
import collections, csv, json, os, sys
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo
log, out = sys.argv[1:3]; looked = sys.argv[sys.argv.index('--looked') + 1] if '--looked' in sys.argv else ''
PT = ZoneInfo('America/Los_Angeles'); K = ('eq', 'ne', 'truth'); HOW = ('proof', 'refutation', 'answer')
R = list(csv.DictReader(open(log))); M = json.load(open(log.replace('.csv', '.json'))); first, last = M['from'], M['to']
if len({r['task'] for r in R}) != len(R): sys.exit('STOP: a task is listed twice')
T = [(int(r['at']), r['side'], r['how']) for r in R if r['side'] in K]
if any(not first <= t <= last for t, _, _ in T): sys.exit('STOP: a task settled outside the hours we read')
def count(a, b, end=False):   # settled by each side, and how many of those are accepted answers (the rest passed the Lean checker)
    c, q = collections.Counter(), collections.Counter()
    for t, s, x in T:
        if a <= t < b or end and t == b: c[s] += 1; q[s] += x == 'answer'
    return {**{k: c[k] for k in K}, 'eqa': q['eq'], 'nea': q['ne']}
def cuts(step):   # clock times every `step` hours, Pacific, from the first moment to the last
    d = datetime.fromtimestamp(first, PT); x = [first]
    while True:
        d = d + timedelta(hours=step) if step < 24 else (d + timedelta(days=1)).replace(hour=0)
        if d.timestamp() >= last: break
        x.append(int(d.timestamp()))
    if len(x) > 1 and last - x[-1] < step * 1800: x.pop()   # a last bar shorter than half a step joins the one before it
    return x + [last]
def spans(x): return [{'from': a, 'to': b, **count(a, b, b == last)} for a, b in zip(x, x[1:])]
# Two kinds of empty hour are real: OpenGoat's pause (nothing settled from Dec 29, 2:51am until after midnight on Jan 1; its notices say so), and a quiet
# hour since then in which the log we read has entries of other kinds, or none at all while its entry numbers run straight on (so none is missing). The page marks the pause as a break in the time line.
PAUSE = (1798542000, 1798790400); busy = {int(k) for k, v in M.get('log_hours', {}).items() if v}   # Dec 29, 3am, to Jan 1, 12am
hourly = spans(cuts(1)); none = [b['from'] for b in hourly if not b['eq'] + b['ne']]; empty = [h for h in none if not PAUSE[0] <= h < PAUSE[1] and h not in busy and not any(a <= h and b >= h + 3600 for a, b in M.get('silent', []))]
if empty: sys.exit(f'STOP: {len(empty)} hours with nothing settled on either side, the first at {datetime.fromtimestamp(empty[0], PT)}: is our copy of the log complete?')
step = next(s for s in (1, 2, 3, 6, 12, 24) if len(cuts(s)) <= 49 or s == 24); bars = spans(cuts(step))
mid, d = [first], datetime.fromtimestamp(first, PT)
while (d := (d + timedelta(days=1)).replace(hour=0)).timestamp() < last: mid.append(int(d.timestamp()))
days = spans(mid + [last]); total = count(first, last, True)
for k in (*K, 'eqa', 'nea'):
    if not total[k] == sum(b[k] for b in bars) == sum(x[k] for x in days): sys.exit(f'STOP: {k}: the bars or the days do not add up to the total')
name = lambda s: datetime.fromtimestamp(s, PT).strftime('%a %b %-d')
shown = json.load(open(out))['last'] if os.path.exists(out) else 0   # how far the published rope already went
jumps = [f"{name(q['from'])} {k}: {q[k]:,} after {p[k]:,}" for p, q in zip(days, days[1:]) for k in ('eq', 'ne') if q['to'] > shown and q[k] > 5 * max(p[k], 1)]
if jumps and not looked: sys.exit('STOP: more than 5 times the day before: ' + '; '.join(jumps))
# since the pause: work done since, against work finished before it and only signed off now (own_dates.py gives each task its own date)
made = {'new': {'eq': 0, 'ne': 0}, 'old': {'eq': 0, 'ne': 0}, 'undated': {'eq': 0, 'ne': 0}}
for r in R:
    if r['side'] in ('eq', 'ne') and int(r['at']) >= PAUSE[1]:
        if not r['done']: sys.exit(f"STOP: {r['task']} has no date of its own: run own_dates.py first")
        made['undated' if r['done'] == '0' else 'old' if int(r['done']) < PAUSE[0] else 'new'][r['side']] += 1
h = collections.Counter(x for _, s, x in T if s != 'truth')
if total['eqa'] + total['nea'] != h['answer']: sys.exit('STOP: the answers by side do not add up')
L = {'first': first, 'last': last, 'step': step, 'settled': total, 'how': {x: h[x] for x in HOW}, 'looked': M.get('looked', last), 'since': made, 'bars': bars, 'days': days}
def numbers(x, at='live'):
    if isinstance(x, dict): [numbers(v, f'{at}.{k}') for k, v in x.items()]
    elif isinstance(x, list): [numbers(v, f'{at}[]') for v in x]
    elif isinstance(x, bool) or not isinstance(x, (int, float)): sys.exit(f'STOP: {at} is not a number: {x!r}')
numbers(L); json.dump(L, open(out, 'w'), separators=(',', ':'))
pt = lambda s: datetime.fromtimestamp(s, PT).strftime('%a %b %-d, %-I:%M%p PT')
print(f"log read: {pt(first)} to {pt(last)}; {len(bars)} bars of {step} hour{'s' if step > 1 else ''}\nsettled: Equal {total['eq']:,}, Not equal {total['ne']:,}, Truth {total['truth']:,}; {len(R) - len(T):,} on none of the three, left out")
print('the two sides, how: ' + ', '.join(f"{L['how'][x]:,} {w}" for x, w in zip(HOW, ('proofs', 'refutations', 'accepted answers'))))
print(f"passed the checker: Equal {total['eq'] - total['eqa']:,}, Not equal {total['ne'] - total['nea']:,}; accepted answers: Equal {total['eqa']:,}, Not equal {total['nea']:,}")
print(f"since the pause, new work: Equal {made['new']['eq']:,}, Not equal {made['new']['ne']:,}; finished before it: Equal {made['old']['eq']:,}, Not equal {made['old']['ne']:,}; no date given: {sum(made['undated'].values()):,}")
print('days: ' + '; '.join(f"{name(x['from'])} {x['eq']:,} / {x['ne']:,}" for x in days))
print('OK: bars and days add up to the totals; no task twice; no empty hour' + (f' but the {sum(PAUSE[0] <= h < PAUSE[1] for h in none)} of the pause and {sum(h >= PAUSE[1] for h in none)} quiet ones the log covers' if none else '') + '; ' + (f'jumps looked at ({"; ".join(jumps)}): {looked}' if jumps else "no new day over 5 times the day before" if len(days) > 1 else 'one day only, so no day before to compare'))
