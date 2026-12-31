"""Was every claim the Dec 12 field draws "with a result" really closed by then? (Dec 30, a follow-up to fix_tug_status.py)

    python3 -I pipeline/check_results.py <tug_v2.json> <og data dir of the later map: map.json, prog/> <folder searched for saved task pages> [out.csv]

The Dec 29 correction looked up the claims OpenGoat's map called open or blocked, and took the map's word for the ones it called proved. This looks up those too,
by the same rule: a claim is closed when its own page has a dated verdict (proved or refuted) or a dated conclusion (accepted) at or before the moment the map shows
(Dec 12, 12:56 UTC). `split` = the claim was cut into smaller claims before (it has claims under it on the map), `whole` = it wasn't.
"""
import collections, csv, glob, json, os, sys
from datetime import datetime, timezone
FIELD, OG, PAGES = sys.argv[1:4]; A = json.load(open(FIELD)); CAT = A['cats']; NOW = datetime(2026, 12, 12, 12, 56, 59, tzinfo=timezone.utc).timestamp()
where = {}
for p in glob.glob(os.path.join(PAGES, '**', '*.json'), recursive=True):
    b = os.path.basename(p)[:-5]
    if len(b) == 12: where.setdefault(b, []).append(p)
split = {}
for p in json.load(open(os.path.join(OG, 'map.json')))['programs']:
    f = os.path.join(OG, 'prog', p['id'] + '.json')
    if 'ids' in p and os.path.exists(f):
        for i, x in zip(p['ids'], json.load(open(f))['nodes']): split[i] = len(x[2]) > 0


def closed(d):                                            # the first dated verdict or conclusion, and what it says
    r, c, t = d.get('result') or {}, d.get('concluded') or {}, []
    if r.get('result') in ('proved', 'refuted') and r.get('at'): t.append((r['at'] / 1000, r['result']))
    if c.get('at'): t.append((int(c['at']) / 1000, r.get('result') or {'accepted': 'answered', 'dead': 'closed without a result', 'returned': 'withdrawn'}.get(c.get('as'), str(c.get('as')))))
    return min(t) if t else None


out, n, unread = [], collections.Counter(), collections.Counter()
for s in ('-1', '1'):
    for i, r in zip(A['sides'][s]['ids'], A['sides'][s]['rows']):
        if CAT[r[0]] not in ('endzone', 'stands'): continue
        k = (('Equal', 'Not equal')[s == '1'], 'split' if split.get(i) else 'whole'); d = None
        for p in where.get(i[3:], []):
            try: d = json.load(open(p))
            except ValueError: d = None
            if d and 'state' in d: break
            d = None
        if d is None: unread[k] += 1; continue
        q = closed(d); say = ('no date (' + d['state'] + ')') if not q else q[1] if q[0] <= NOW else q[1] + ', later'
        n[k + (say,)] += 1; out.append([i[3:], k[0], CAT[r[0]], k[1], say, datetime.fromtimestamp(q[0], timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ') if q else '', d['kind'], d['state']])
for k in sorted(set(x[:2] for x in n)): print(*k, '| read', sum(v for x, v in n.items() if x[:2] == k), '| not read', unread[k], '|', ', '.join(f'{x[2]} {v}' for x, v in n.most_common() if x[:2] == k))
if len(sys.argv) > 4: csv.writer(open(sys.argv[4], 'w'), lineterminator='\n').writerows([['id', 'side', 'drawn', 'cut', 'by_its_page', 'closed_utc', 'kind', 'state_now']] + sorted(out))
