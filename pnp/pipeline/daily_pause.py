"""Wednesday's daily (Dec 30): what OpenGoat's agents left open when they paused, on the tug of war field.

    python3 -I pipeline/daily_pause.py <folder of saved task pages> <corrected tug_v2.json> <side_live.py output, read after the pause> <opengoat head.json> <out.json> [--draft]

The pages (opengoat.com/c/pnp/t/<id>.json) name contributors, so they stay outside the repository; only positions on the field, counts and OpenGoat's
own notice are written. The claims open on Dec 12 are those of tour/status_1212.csv (pipeline/fix_tug_status.py); all were read on Dec 29, after the pause.
Still open = the page says open, drafted or taken, with no verdict and no conclusion. Refuses if the log has moved since the pause. Also writes the list behind the count, one row a claim: tour/open_at_pause.csv, and the
others in tour/closed_by_pause.csv with the page fields they are counted by. A claim whose finding was sent back ("returned") counts as closed without a
result, on Dec 12 and at the pause alike (pipeline/fix_tug_status.py).
"""
import collections, csv, json, os, re, sys
A = [a for a in sys.argv[1:] if not a.startswith('--')]; PAGES, TUG, LIVE, HEAD, OUT = A
here = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); STOP, LAST = 1798541502, 3761451   # the last settled task (2:51:42am PT, Dec 29) and the log's last entry
FROM, TO = 1798358400, 1798617600     # midnight Dec 27 and midnight Dec 30, Pacific
log = [r for r in csv.DictReader(open(os.path.join(here, 'snapshots', 'settled_log.csv')))]; live = json.load(open(LIVE)); head = json.load(open(HEAD))
assert max(int(r['at']) for r in log) == STOP and live['open_list']['log'] == LAST, 'the log has moved since the pause: rethink this video'
assert 'paused while we rebuild, and nothing is lost' in head['notice']['text'], 'the notice has changed: read it'
hours = [[0, 0] for _ in range((TO - FROM) // 3600)]
for r in log:
    if r['side'] in ('eq', 'ne') and FROM <= int(r['at']) < TO: hours[(int(r['at']) - FROM) // 3600][r['side'] == 'ne'] += 1
T = json.load(open(TUG)); at = {}
for s in ('-1', '1'):
    for k, (i, r) in enumerate(zip(T['sides'][s]['ids'], T['sides'][s]['rows'])): at[i[3:]] = (s, k, r[3], T['cats'][r[0]])
rows = [r for r in csv.DictReader(open(os.path.join(here, 'tour', 'status_1212.csv')))]; col = [c for c in rows[0] if c.startswith('at 2026-12-12')][0]
opened, left, closed, direc, puzzle, listed, shut = {'-1': [], '1': []}, {'-1': [], '1': []}, collections.Counter(), [], [], [], []
KIND = {'accepted': 'settled', 'verified': 'settled', 'settled': 'split', 'moot': 'moot', 'dead': 'dropped', 'returned': 'dropped'}
for r in rows:
    if r[col] != 'open': continue
    s, k, a, cat = at[r['task']]; assert cat == 'field', r; opened[s].append(k); st = r['state on its page, Dec 29']
    if r['rule'] != 'still open':
        x = json.load(open(os.path.join(PAGES, r['task'] + '.json'))); res, con = (x.get('result') or {}).get('result') or '', (x.get('concluded') or {}).get('as') or ''; closed[KIND[st]] += 1
        how = {'settled': {'proved': 'proof', 'refuted': 'refutation'}.get(res, 'accepted answer'), 'split': 'split into smaller claims', 'moot': 'no longer needed', 'dropped': 'sent back unfinished' if st == 'returned' else 'dead'}[KIND[st]]
        shut.append([r['task'], r['side'], st, res, con, how, r['closed at'], f"https://opengoat.com/c/pnp/t/{r['task']}.json"]); continue
    assert st in ('open', 'drafted', 'taken'), r; left[s].append(k); d = json.load(open(os.path.join(PAGES, r['task'] + '.json'))); assert not d.get('result') and not d.get('concluded'), r
    t = d['ask'].get('plain') or ''
    if t.startswith('Direction:'): assert s == '1'; direc.append(k)
    if 'AG25-COVER-AREA54' in t: assert s == '1'; puzzle.append(k)
    listed.append([r['task'], r['side'], st, d['kind'], a, 'big direction' if t.startswith('Direction:') else 'covering puzzle' if 'AG25-COVER-AREA54' in t else '', f"https://opengoat.com/c/pnp/t/{r['task']}.json"])
near = max(((a, s, k, i) for i, (s, k, a, c) in at.items() if k in left[s] and c == 'field'))
assert near[3] == '38ccaf7f7102', near
with open(os.path.join(here, 'tour', 'open_at_pause.csv'), 'w', newline='') as f:
    w = csv.writer(f, lineterminator='\n'); w.writerow(['task', 'side', 'state on its page, Dec 29', 'kind', 'reach (0 to 1000, toward the middle of the field)', 'group in the video', 'page']); w.writerows(sorted(listed, key=lambda x: (x[1], -x[4], x[0])))
with open(os.path.join(here, 'tour', 'closed_by_pause.csv'), 'w', newline='') as f:
    w = csv.writer(f, lineterminator='\n'); w.writerow(['task', 'side', 'state on its page, Dec 29', 'result.result', 'concluded.as', 'counted as', 'closed at', 'page']); w.writerows(sorted(shut, key=lambda x: (x[1], x[5], x[0])))
print(collections.Counter(x[5] for x in shut))
json.dump({'day': '2026-12-30', 'from': FROM, 'to': TO, **({'draft': True} if '--draft' in sys.argv else {}), 'stop': STOP, 'rope': {'eq': sum(h[0] for h in hours), 'ne': sum(h[1] for h in hours)}, 'hours': hours,
           'notice': head['notice']['text'], 'open': opened, 'left': left, 'closed': dict(closed), 'directions': direc, 'puzzle': puzzle, 'near': [near[1], near[2]], 'waiting': live['open_list']}, open(OUT, 'w'), separators=(',', ':'))
print({k: (v if not isinstance(v, (list, dict)) or len(str(v)) < 200 else len(v)) for k, v in json.load(open(OUT)).items()}, {s: len(left[s]) for s in left}, len(direc), len(puzzle))
