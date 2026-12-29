"""The replay (Dec 7 to 12) with each claim's true status and closing time (correction of Dec 29, tour/AUDIT.md).

    python3 -I pipeline/fix_tug_history.py <published tug_hist.json> <published tug_v2.json> <corrected tug_v2.json> <status_1212.csv> <og data dir of the later map> <out tug_hist.json>

Writes the record as it stood at the moment the map shows (12:56 UTC, fix_tug_status.py), one node per claim on the field, and runs build_tug_history.py on it unchanged:
  born     the published replay's own birth times (each track's first moment on the field), or the claim's closing if that is earlier
  changed  claims the map called open or blocked that had closed: the dated closing on their own page (status_1212.csv); claims still open: the time their
           published momentum stands for; settled claims the map had right: the published replay's own time
"""
import csv, json, math, os, subprocess, sys, tempfile
from datetime import datetime
HIST, PUB, FIXED, LIST, OG, OUT = sys.argv[1:7]
H, A, B = (json.load(open(f)) for f in (HIST, PUB, FIXED)); CODE = 'cjwrbx'; ts = lambda s: datetime.fromisoformat(s.replace('Z', '+00:00')).timestamp()
START, STAMP, END = H['start'], ts(B['stamped_at']), ts(B['generated_at'])
R = list(csv.DictReader(open(LIST))); K = next(c for c in R[0] if c.startswith('at ')); shut = {'og-' + r['task']: ts(r['closed at']) for r in R if r[K] not in ('open', 'blocked')}
node, link = {}, {}
for p in json.load(open(os.path.join(OG, 'map.json')))['programs']:
    f = os.path.join(OG, 'prog', p['id'] + '.json')
    if 'ids' not in p or not os.path.exists(f): continue
    N = json.load(open(f))['nodes']
    for i, x in zip(p['ids'], N): node[i] = x; link[i] = [p['ids'][d - 1] for d in x[2] if isinstance(d, int) and 0 < d <= len(N)]
tmp = tempfile.mkdtemp(); os.mkdir(os.path.join(tmp, 'prog')); progs = []; how = {}
for s, name in (('-1', 'Equal'), ('1', 'Not equal'), ('0', 'Truth')):
    ids = B['sides'][s]['ids']; at = {i: k for k, i in enumerate(ids)}; nodes, born = [], []
    for k, i in enumerate(ids):
        st = CODE[B['sides'][s]['rows'][k][1]]
        if s != '0':
            tr = H['sides'][s]['track'][k]; q = [tr[j:j + 4] for j in range(0, len(tr), 4)]; first = START + next(e for e in q if e[1])[0] * 60
            if i in shut: t, w = shut[i], 'its page'
            elif st in 'jwb':
                mo = A['notes'][i][2] / (1.0 if CODE[A['sides'][s]['rows'][k][1]] == 'w' else 0.6); t, w = STAMP + min(0.0, 96 * math.log(max(1e-6, 2 * mo - 1))) * 3600, 'its momentum'
            else: t, w = START + next((b[0] for a, b in zip(q, q[1:]) if a[1] in (1, 2) and b[1] >= 3), (first - START) / 60) * 60, 'the published replay'
            t = min(t, END); born.append(min(first, t)); how[s, w] = how.get((s, w), 0) + 1
        else: t = node[i][4]; born.append(START + H['sides']['0']['born'][k] * 60)
        nodes.append([k + 1, st, [at[d] + 1 for d in link[i] if d in at], '', t, 0, 0])
    json.dump({'nodes': nodes, 'born': born}, open(os.path.join(tmp, 'prog', f'p{s}.json'), 'w')); progs.append({'title': name + ':', 'id': f'p{s}', 'ids': ids})
print('closing times taken from', how)
json.dump({'programs': progs}, open(os.path.join(tmp, 'map.json'), 'w'))
tug = os.path.join(tmp, 'tug.json'); json.dump({**B, 'pull_at': B['generated_at']}, open(tug, 'w'))
subprocess.run([sys.executable, '-I', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'build_tug_history.py'), tmp, tug, OUT], check=True)
