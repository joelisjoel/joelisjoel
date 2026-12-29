# Data for the daily video of Dec 29, 2026, "Where did the new work go?": every task added since OpenGoat's own map stopped, by side.
# Usage: daily_map.py <side map folder> <OpenGoat's last map.json> <map stopped, ISO> <end, Pacific midnight YYYY-MM-DD> <out.json>
# Counts, times and task ids only. It stops, writing nothing, if a side is unknown for any task, a task is counted twice, the log has a gap,
# or the example lemmas don't say what the video says.
import collections, csv, json, os, re, sys
from datetime import datetime
from zoneinfo import ZoneInfo
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import side_map as M
W, last_map, stopped, end, out = sys.argv[1:6]; draft = '--draft' in sys.argv; PT = ZoneInfo('America/Los_Angeles')
A = int(datetime.fromisoformat(stopped.replace('Z', '+00:00')).timestamp()); B = int(datetime.fromisoformat(end).replace(tzinfo=PT).timestamp())
R, S, P, on, need = M.sides(W, last_map, ask=600)
got = max(r[1] for r in R)
if got < B:
    if not draft: sys.exit(f'STOP: the log is read only to {datetime.fromtimestamp(got, PT)}')
    B = got
add = {}
for n, at, k, t, u, w, sh in R:
    if k == 'added' and A <= at < B: add.setdefault(t, (at, w, sh))   # a task added twice counts once, at its first moment
un = [t for t in add if t not in S]
if un and not draft: sys.exit(f'STOP: no side for {len(un)} tasks, such as {un[:3]}')
STEP = 7200; n = (B - A + STEP - 1) // STEP; cols = [[0, 0, 0] for _ in range(n)]; K = ('eq', 'ne', 'truth'); tot = collections.Counter(); kind = collections.Counter()
for t, (at, w, sh) in add.items():
    s = S.get(t, 'other'); tot[s] += 1; kind[w] += 1
    if s in K: cols[(at - A) // STEP][K.index(s)] += 1
gap = [i for i, c in enumerate(cols) if not sum(c)]
if gap and not draft: sys.exit(f'STOP: nothing added in {len(gap)} two-hour steps: {gap[:5]}')
assert sum(map(sum, cols)) == sum(tot[k] for k in K)
fam = collections.Counter(x[2] for x in add.values() if x[2]); rep = {'tasks': sum(v for v in fam.values() if v > 1), 'wordings': sum(1 for v in fam.values() if v > 1), 'distinct': len(fam), 'biggest': max(fam.values())}
res = collections.Counter((S.get(t, 'other'), w) for n, at, k, t, u, w, sh in R if k == 'recorded' and A <= at < B)
# one question cut into numbered cases: pairs 10 to 20, double score 3 to 9, threshold 10 to 20, so 11 x 7 x 11 = 847. Each task's words name its case.
Q, FIRST = 'af1f77098661', 'c733de39d979'
def cases():
    f = os.path.join(W, 'cases.json'); C = json.load(open(f)) if os.path.exists(f) else {}
    want = next(r[6] for r in R if r[2] == 'added' and r[3] == FIRST)
    for i, t in enumerate(dict.fromkeys(r[3] for r in R if r[2] == 'added' and r[6] == want and r[4] == Q)):
        if t in C and C[t]['res']: continue
        d = M.get(f't/{t}.json'); m = re.search(r'piece (\d+) of (\d+) of an attack line.*\(pairs=(\d+), double=(\d+), threshold=(\d+)\)', d['ask']['plain'])
        C[t] = {'up': d['parent'][:12], 'state': d['state'], 'res': (d.get('result') or {}).get('result'), 'p': list(map(int, m.groups()))}
        if i % 50 == 0: json.dump(C, open(f, 'w'))
    json.dump(C, open(f, 'w')); C = {t: c for t, c in C.items() if c['up'] == Q}; g = {}
    for t, c in C.items():
        k, n, a, b, h = c['p']; assert n == 847 and k == (a - 10) * 77 + (b - 3) * 11 + (h - 10) + 1, (t, c)   # the number and the values name the same case
        assert k not in g, ('a case twice', k); g[k] = {'proved': 'p', 'refuted': 'r'}.get(c['res'], 'o')
    return {'question': Q, 'of': 847, 'side': S.get(FIRST), 'cells': ''.join(g.get(k, '.') for k in range(1, 848))}
CS = cases(); one = collections.Counter(CS['cells'])
again = {x for x, v in fam.items() if v > 1}; rc = [[0, 0, 0] for _ in range(n)]
for t, (at, w, sh) in add.items():
    s = S.get(t, 'other')
    if s in K and sh in again: rc[(at - A) // STEP][K.index(s)] += 1
# the rope: tasks settled since midnight, Dec 27, from the tug page's own log
L = [(int(r['at']), r['side']) for r in csv.DictReader(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'snapshots', 'settled_log.csv')))]
a0 = int(datetime(2026, 12, 27, tzinfo=PT).timestamp()); b0 = int(datetime.fromisoformat(end).replace(tzinfo=PT).timestamp())
if max(x for x, _ in L) < b0:
    if not draft: sys.exit('STOP: the settled log ends before the day does: run settled_log.py')
rope = collections.Counter(s for x, s in L if a0 <= x < b0)
# the example: seven lemmas on adding numbers that go up by two, and the climb from one of them
IDS = ['a2e5ad0955c0', '40d112bc4def', 'da35072b3112', '2f2f0d73cb23', 'f397de70f6e0', 'a3b598a0c89a', 'a676054a74b4']; ex = []
for t in IDS:
    d = M.get(f't/{t}.json'); m = re.search(r'sum_\{i<n\} \(2i\+(\d)\) = n\*\(n\+(\d)\) for every n', d['ask']['plain']); assert m, t
    if d['state'] != 'verified' or (d['result'] or {}).get('result') != 'proved': print('left out, not marked proved on its own page:', t, d['state']); continue
    k, j = map(int, m.groups()); assert all(sum(2 * i + k for i in range(q)) == q * (q + j) for q in range(200)); ex.append({'id': t, 'start': k, 'plus': j, 'at': int(d['result']['at']) // 1000})
assert ex[0]['id'] == IDS[0] and ex[0]['start'] == 2 and all(B - 86400 <= e['at'] < B for e in ex) or draft
climb, t = [], IDS[0]
while True:
    d = M.get(f't/{t}.json'); climb.append({'id': t, 'kind': d['kind'], 'plain': d['ask']['plain'][:160]})
    if t in M.ROOT: break
    t = d['parent'][:12]
assert M.ROOT[t] == 'eq' and len(climb) == 4
json.dump({'from': A, 'to': B, 'step': STEP, 'cols': cols, 'again': rc, 'cases': CS, 'total': {k: tot[k] for k in (*K, 'other')}, 'kinds': dict(kind), 'repeats': rep, 'recorded': {f'{a}/{b}': v for (a, b), v in sorted(res.items())},
           'rope': {'from': a0, 'to': b0, **{k: rope[k] for k in K}}, 'example': {'lemmas': ex, 'climb': climb}}, open(out, 'w'), indent=None, separators=(',', ':'))
pt = lambda s: datetime.fromtimestamp(s, PT).strftime('%a %b %-d %-I:%M%p PT')
print(f"added {pt(A)} to {pt(B)}: {len(add):,}", dict(tot), '| unknown', len(un), '| repeats', rep); print('cases', dict(one), 'on', CS['side']); print('kinds', kind.most_common(8)); print('recorded', dict(res)); print('rope', dict(rope)); print('example', [(e['start'], e['at'] and pt(e['at'])) for e in ex]); print([c['plain'][:70] for c in climb])
