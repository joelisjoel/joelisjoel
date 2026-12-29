# Every task settled on OpenGoat since midnight, Dec 27 (Pacific), with the moment it settled and its side, from OpenGoat's public event log.
# Usage: settled_log.py snapshots/settled_log.csv <cache folder>        (adds what is new since the last run; safe to stop and run again)
# Settled = the log says an answer was accepted ("concluded" as accepted) or a proof or refutation that passed the Lean checker was
# recorded ("recorded" as proved or refuted). A task counts once, at the first of these. Why the log and not the totals in home.json:
# the totals run hours behind the log and catch up in bursts (measured Dec 28), so they can't say when anything settled.
# One line per task: log number, UTC second, side (eq, ne, truth, other), how (proof, refutation, answer), first 12 characters of its id.
# Names, texts and authors in the log are never written anywhere. One request at a time, with a pause.
import collections, json, os, sys, time, urllib.error, urllib.request
OUT, CACHE = sys.argv[1:3]; os.makedirs(CACHE, exist_ok=True); API = 'https://opengoat.com/c/pnp/'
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
def page(after): return get(f'events.json?after={after}')
head = get('home.json'); tree = {t['id'][:12]: (t.get('parent') or '')[:12] for t in head['tree']}
P = os.path.join(CACHE, 'parents.json'); parent = json.load(open(P)) if os.path.exists(P) else {}   # task -> parent, kept between runs
C = os.path.join(CACHE, 'cursor.json')
rows = [l.rstrip('\n').split(',') for l in open(OUT)][1:] if os.path.exists(OUT) else []
if os.path.exists(C) and rows: at = json.load(open(C))['log']
elif rows: at = int(rows[-1][0])
else:   # find the first event of the start day by halving
    lo, hi = 3_400_000, head['n']
    while hi - lo > 400:
        mid = (lo + hi) // 2; e = page(mid)['events']
        if e and e[0]['at'] / 1000 < START: lo = mid
        else: hi = mid
    at = lo
first, new, seen, n, last_at = at, [], {r[4] for r in rows}, 0, START * 1000
J = OUT.replace('.csv', '.json')
if rows and os.path.exists(J): last_at = json.load(open(J))['to'] * 1000   # a quiet log doesn't move the end back (OpenGoat paused Dec 29)
while at < head['n']:
    p = page(at)
    if not p or not p['events']: break
    for e in p['events']:
        b = e.get('body') if isinstance(e.get('body'), dict) else {}; t = (e.get('task') or '')[:12]
        if e['type'] == 'added' and b.get('parent'): parent[t] = b['parent'][:12]
        how = 'answer' if e['type'] == 'concluded' and b.get('as') == 'accepted' else {'proved': 'proof', 'refuted': 'refutation'}.get(b.get('result')) if e['type'] == 'recorded' else None
        if how and t and t not in seen and e['at'] / 1000 >= START: seen.add(t); new.append([str(e['n']), str(e['at'] // 1000), '', how, t])
    n += 1; at = p['next'] or max(e['n'] for e in p['events']); last_at = max([last_at] + [e['at'] for e in p['events']])
    if n % 50 == 0: print(f'{n} pages, log {at}, {len(new)} new', flush=True)
end = at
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
with open(OUT + '.part', 'w') as f: f.write('log,at,side,how,task\n' + ''.join(','.join(r) + '\n' for r in rows + new))
os.replace(OUT + '.part', OUT); json.dump({'log': end}, open(C, 'w'))
json.dump({'from': START, 'to': last_at // 1000, 'log': end}, open(OUT.replace('.csv', '.json'), 'w'))   # what this file covers
c = collections.Counter((r[2], r[3]) for r in rows + new)
print(f'log {first} to {end}: {len(new)} newly settled, {len(rows) + len(new)} in all; {asked} task pages asked')
for s in ('eq', 'ne', 'truth', 'other'): print(s, {h: c[s, h] for h in ('proof', 'refutation', 'answer')})
