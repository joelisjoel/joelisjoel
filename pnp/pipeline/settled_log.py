# Every task settled on OpenGoat since midnight, Dec 27 (Pacific), with the moment it settled and its side, from OpenGoat's public event log.
# Usage: settled_log.py snapshots/settled_log.csv <cache folder>        (adds what is new since the last run; safe to stop and run again)
# Settled = the log says an answer was accepted ("concluded" as accepted) or a proof or refutation that passed the Lean checker was
# recorded ("recorded" as proved or refuted). A task counts once, at the first of these. Why the log and not the totals in home.json:
# the totals run hours behind the log and catch up in bursts (measured Dec 28), so they can't say when anything settled.
# One line per task: log number, UTC second, side (eq, ne, truth, other), how (proof, refutation, answer), first 12 characters of its id.
# Names, texts and authors in the log are never written anywhere. One request at a time, with a pause.
import collections, json, os, sys, time, urllib.error, urllib.request
OUT, CACHE = sys.argv[1:3]; os.makedirs(CACHE, exist_ok=True); API = 'https://data.pequalnp.com/c/pnp/'
# The log's address since OpenGoat rebuilt its hub: opengoat.com/c/pnp/ still answers, with a copy frozen on Dec 29. Same numbers, same entries
# (checked Jan 1 on three pages before the pause: 1,038 of 1,038 the same).
# Since Jan 1 each verdict names a basis, "author" or "recheck" (before the pause there was none). We read that as the author's own run of the Lean checker,
# and a repeat run: the rules in cause.json say verify.author_close = on and verify.author_recheck_bp = 2000. Both count as settled here; the .json next
# to the list keeps how many were which.
START = 1798358400   # Dec 27, 2026, 00:00 PST
ROOT = {'df79a3421d3e': 'eq', '2e45c5225a30': 'ne', '14ec92de881b': 'truth'}
def get(path):
    for wait in (3, 10, 30, 60, None):
        try:
            with urllib.request.urlopen(urllib.request.Request(API + path, headers={'User-Agent': 'python'}), timeout=120) as r: d = json.loads(r.read())
            time.sleep(.35); return d
        except urllib.error.HTTPError as e:
            if e.code == 404: return None
            err = e
        except Exception as e: err = e
        if wait is None: sys.exit(f'STOP: {path}: {err}')
        time.sleep(wait)
def page(after):
    d = get(f'events.json?after={after}')
    return get(d['page'].split('/c/pnp/')[1]) if d and d.get('page') else d   # a full page is its own file
head = get('home.json'); tree = {t['id'][:12]: (t.get('parent') or '')[:12] for t in head['tree']}
P = os.path.join(CACHE, 'parents.json'); parent = json.load(open(P)) if os.path.exists(P) else {}   # task -> parent, kept between runs
C = os.path.join(CACHE, 'cursor.json')
rows = [l.rstrip('\n').split(',') for l in open(OUT)][1:] if os.path.exists(OUT) else []
if os.path.exists(C) and rows: at = json.load(open(C))['log']
elif rows: at = int(rows[-1][0])
else:   # find the first event of the start day by halving
    lo, hi = 3_400_000, 3_761_451   # the last entry before the pause
    while hi - lo > 400:
        mid = (lo + hi) // 2; e = page(mid)['events']
        if e and e[0]['at'] / 1000 < START: lo = mid
        else: hi = mid
    at = lo
first, new, seen, n, last_at = at, [], {r[4] for r in rows}, 0, START * 1000
J = OUT.replace('.csv', '.json')
check, hours, basis, silent, prev = {}, collections.Counter(), collections.Counter(), [], None   # silent: stretches of 30 minutes or more with no entry at all, where the numbers run straight on, so nothing is missing from our copy. hours: how many entries the log itself has in each clock hour since the pause, so a quiet hour can be told from a gap in our copy; basis: how the proofs recorded since the pause were checked
if rows and os.path.exists(J): was = json.load(open(J)); last_at = was['to'] * 1000; basis.update(was.get('checked_by', {})); hours.update({int(k): v for k, v in was.get('log_hours', {}).items()}); silent = was.get('silent', []); prev = was.get('last_entry')   # a quiet log doesn't move the end back (OpenGoat paused Dec 29)
looked_before = was.get('looked') if rows and os.path.exists(J) else None
while True:
    p = page(at); ev = [e for e in (p or {}).get('events', []) if e['n'] > at]   # a page can start before the entry asked for
    if not ev: break
    check.update({e['task']: e['body'].get('basis') for e in ev if e['type'] == 'verdict'})
    for e in ev:
        if prev and e['n'] == prev[0] + 1 and e['at'] // 1000 - prev[1] >= 1800: silent.append([prev[1], e['at'] // 1000])
        if prev and looked_before:   # what the last run saw itself: when it looked, the log still ended at the entry we hold. OpenGoat skips some numbers, so a stretch can be quiet without the numbers running on (Jan 1, 5:07pm)
            if looked_before - prev[1] >= 1800 and e['at'] // 1000 > looked_before: silent.append([prev[1], looked_before])
            looked_before = None
        prev = [e['n'], e['at'] // 1000]
        if e['n'] > 3_761_451: hours[e['at'] // 3_600_000 * 3600] += 1
        b = e.get('body') if isinstance(e.get('body'), dict) else {}; t = (e.get('task') or '')[:12]
        if e['type'] == 'added' and b.get('parent'): parent[t] = b['parent'][:12]
        how = 'answer' if e['type'] == 'concluded' and b.get('as') == 'accepted' else {'proved': 'proof', 'refuted': 'refutation'}.get(b.get('result')) if e['type'] == 'recorded' else None
        if how and t and t not in seen and e['at'] / 1000 >= START:
            seen.add(t); own = b.get('at') if how != 'answer' and e['n'] > 3_761_451 else None   # a proof's entry names the moment it was checked, which can be weeks before it is logged (Jan 1)
            new.append([str(e['n']), str(e['at'] // 1000), '', how, t, str(own // 1000) if own else ''])
            if e['n'] > 3_761_451 and how != 'answer': b = check.get(e['task']); basis[b if b in ('author', 'recheck', 'house') else 'other'] += 1   # an accepted answer has no checker run to name
    n += 1; at = ev[-1]['n']; last_at = max([last_at] + [e['at'] for e in ev])
    if n % 50 == 0: print(f'{n} pages, log {at}, {len(new)} new', flush=True)
end = at; looked_now = int(time.time())   # the moment we reached the log's end, before any task page is asked for
for t in (get('index.json') or {}).get('tasks', []): parent.setdefault(t['id'][:12], (t.get('direction') or t.get('parent') or '')[:12])
asked = 0
def side(t):   # climb to a side's root; ask OpenGoat for a task's page only when nothing we hold names its parent
    global asked
    trail = []
    while t and t not in ROOT and t not in trail:
        trail.append(t); up = tree.get(t) or parent.get(t)
        if up is None:
            d = get(f't/{t}.json'); asked += 1; up = ((d or {}).get('parent') or '')[:12]; parent[t] = up
            if asked % 200 == 0: print(f'{asked} task pages', flush=True); json.dump(parent, open(P, 'w'))
        t = up
    return ROOT.get(t, 'other')
for r in new: r[2] = side(r[4])
json.dump(parent, open(P, 'w'))
with open(OUT + '.part', 'w') as f: f.write('log,at,side,how,task,done\n' + ''.join(','.join(r) + '\n' for r in rows + new))
os.replace(OUT + '.part', OUT); json.dump({'log': end}, open(C, 'w'))
json.dump({'from': START, 'looked': looked_now, 'to': last_at // 1000, 'log': end, 'checked_by': dict(basis), 'silent': silent, 'last_entry': prev, 'log_hours': {str(k): hours[k] for k in sorted(hours)}}, open(OUT.replace('.csv', '.json'), 'w'))   # what this file covers
c = collections.Counter((r[2], r[3]) for r in rows + new)
print(f'log {first} to {end}: {len(new)} newly settled, {len(rows) + len(new)} in all; {asked} task pages asked; since the pause, checked by {dict(basis)}')
for s in ('eq', 'ne', 'truth', 'other'): print(s, {h: c[s, h] for h in ('proof', 'refutation', 'answer')})
