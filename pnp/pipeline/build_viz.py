"""The data of the visualization at projects/pnp/viz/ ("the prize in the middle"), from OpenGoat's record of Dec 12, 2026, 4:56am PT.

    python3 -I pipeline/build_viz.py <tug_v2.json> <og data dir: map.json, prog/> tour/results_odd_1212.csv tour/viz_outcomes_1212.json <out.json> [<folder of saved task pages> ...]

With folders of saved task pages it first writes viz_outcomes_1212.json: for every claim open on Dec 12, its state when read (Dec 29 to 31) and its recorded breakdowns. No names are kept.
Without them it reads that file, so the picture can be built again from the repository plus the map.

Where a claim stands. Every claim hangs from the one it came out of, so each side is a tree under the question.
  layers   how many open claims are stacked up to and including this one. Something with a result counts 0. An open claim counts 1 more than its
           deepest unfinished part. Where OpenGoat recorded a breakdown, every piece of it is needed (so: its deepest piece); where it recorded
           several, any one will do (so: the shallowest breakdown). Everywhere else the record doesn't say, and an unfinished part counts as needed,
           because the outcomes say so (`parts` below: claims with an unfinished part got a result far less often).
  share    of the claims open on Dec 12 with that many layers, the share that had a result when OpenGoat's log stopped on Dec 29. Both sides together.
  line     an open claim with no open claim above it: one string to the prize. Its pull = its share. A side's pull = the sum over its lines.
"""
import csv, glob, json, os, sys
from collections import Counter, defaultdict
FIELD, OG, ODD, OUTC, OUT = sys.argv[1:6]; DIRS = sys.argv[6:]
T = json.load(open(FIELD)); CAT = T['cats']; short = lambda i: i.replace('og-', '')[:12]
link = {}
for p in json.load(open(os.path.join(OG, 'map.json')))['programs']:
    f = os.path.join(OG, 'prog', p['id'] + '.json')
    if os.path.exists(f):
        for i, x in zip(p['ids'], json.load(open(f))['nodes']): link[i] = [p['ids'][d - 1] for d in x[2] if isinstance(d, int) and 0 < d <= len(p['ids'])]
odd = {r['id']: r for r in csv.DictReader(open(ODD))}
S = {}
for k, name in (('-1', 'Equal'), ('1', 'Not equal')):
    sd = T['sides'][k]; ids = [short(i) for i in sd['ids']]; at = {i: n for n, i in enumerate(ids)}; st = []
    for i, r in zip(ids, sd['rows']):
        c = {'endzone': 'result', 'stands': 'result', 'field': 'open', 'parked': 'open'}.get(CAT[r[0]], CAT[r[0]]); o = odd.get(i)
        if o and o['side'] == name and not o['by_its_page'].startswith('no date'): c = 'open' if o['by_its_page'].endswith(', later') else 'refuted'
        st.append(c)
    deps = [[at[short(d)] for d in link.get(i, []) if short(d) in at] for i in sd['ids']]; par = [None] * len(ids)
    for n, ds in enumerate(deps):
        for d in ds: assert par[d] is None; par[d] = n
    S[k] = dict(name=name, ids=ids, at=at, st=st, deps=deps, par=par, titles=[T['titles'].get(i) or '' for i in sd['ids']])
if DIRS:
    pages = {}
    for d in DIRS:
        for f in glob.glob(d + '/**/*.json', recursive=True):
            try: t = json.load(open(f))
            except Exception: continue
            if isinstance(t, dict) and 'splits' in t and 'ask' in t:
                i = os.path.basename(f)[:12]
                if i not in pages or t['generated_at'] > pages[i]['generated_at']: pages[i] = t
    keep = {}
    for s in S.values():
        for n, i in enumerate(s['ids']):
            if s['st'][n] != 'open': continue
            t = pages[i]; sp = [[(c if isinstance(c, str) else c['id'])[:12] for c in x['children']] for x in t['splits'] or []]
            keep[i] = {'state': t['state'], 'kind': t['kind'], 'splits': [x for x in sp if x and all(c in s['at'] for c in x)], 'text': ' '.join(((t['ask'] or {}).get('plain') or '').split())[:260]}
    json.dump(keep, open(OUTC, 'w'), indent=0, sort_keys=True, ensure_ascii=False)
O = json.load(open(OUTC)); GOOD = {'accepted', 'settled', 'verified'}
words = lambda t, m=250: t if len(t) < m else t[:m].rsplit(' ', 1)[0].rstrip(' ,;:(') + '…'   # OpenGoat's own words, cut at a whole word
band = lambda h: 1 if h == 1 else 2 if h == 2 else 3 if h < 5 else 5   # 1, 2, 3 to 4, 5 or more: fewer than 20 claims stand on each layer past 4
def layers(s):
    m = {}
    def h(n):
        if s['st'][n] != 'open': return 0
        if n not in m:
            alt = [max(h(s['at'][c]) for c in x) for x in O[s['ids'][n]]['splits']]
            m[n] = 1 + (min(alt) if alt else max((h(d) for d in s['deps'][n]), default=0))
        return m[n]
    for n in range(len(s['ids'])): h(n)
    return m
tally = defaultdict(lambda: [0, 0])
for s in S.values():
    s['h'] = layers(s)
    for n, h in s['h'].items():
        tally[band(h)][0] += O[s['ids'][n]]['state'] in GOOD; tally[band(h)][1] += 1
share = {h: tally[h][0] / tally[h][1] for h in tally}
res = {'record': '2026-12-12T12:56:59Z', 'outcomes': '2026-12-29', 'layers': {h: [*tally[h], round(share[h], 4)] for h in sorted(tally)}, 'sides': {}}
for k, s in S.items():
    N = len(s['ids']); opened = [n for n in range(N) if s['st'][n] == 'open']
    def up(n):                                     # the nearest open claim above
        n = s['par'][n]
        while n is not None and s['st'][n] != 'open': n = s['par'][n]
        return n
    above = {n: up(n) for n in opened}; kids = defaultdict(list)
    for n, a in above.items(): kids[a].append(n)
    under = Counter(); rest = []                   # results by the nearest open claim above; the rest have none
    for n in range(N):
        if s['st'][n] == 'result': a = up(n); under[a] += 1; rest.append((a, s['ids'][n]))
    def size(n): return 1 + sum(size(c) for c in kids[n])
    def have(n): return under[n] + sum(have(c) for c in kids[n])
    heads = sorted(kids[None], key=lambda n: (-have(n) - size(n), s['ids'][n])); order = []
    def walk(n, line, p):
        me = len(order); o = O[s['ids'][n]]; order.append([s['ids'][n], p, s['h'][n], line, under[n], 1 if o['state'] in GOOD else 0 if o['state'] in ('open', 'taken', 'drafted', 'returned') else -1, words(o['text'] or s['titles'][n])])
        idx[n] = me
        for c in sorted(kids[n], key=lambda c: (-have(c) - size(c), s['ids'][c])): walk(c, line, me)
    idx = {None: -1}
    for l, n in enumerate(heads): walk(n, l, -1)
    c = Counter(s['st'])
    res['sides'][k] = {'name': s['name'], 'claims': N, 'count': dict(c), 'open': order, 'lines': [[idx[n], size(n), have(n)] for n in heads],
                       'results': [[idx[a], i] for a, i in sorted(rest, key=lambda r: idx[r[0]])], 'loose': under[None], 'pull': round(sum(share[band(s['h'][n])] for n in heads), 2)}
e, q = res['sides']['-1']['pull'], res['sides']['1']['pull']; res['knot'] = round((q - e) / (q + e), 3)
# Unfinished pieces a claim needs, and how often it got a result: counted from this file's own tree and the recorded breakdowns, so anyone can count it again from the two published files
parts = {c: [0, 0] for c in ('none', 'one', 'two or more')}
for s in res['sides'].values():
    row = s['open']; at = {o[0]: i for i, o in enumerate(row)}; kids = defaultdict(list)
    for i, o in enumerate(row):
        if o[1] >= 0: kids[o[1]].append(i)
    for i, o in enumerate(row):
        ways = [[at[c] for c in w if c in at] for w in O[o[0]]['splits']] or [kids[i]]
        need = len(min(ways, key=lambda w: (max((row[j][2] for j in w), default=0), len(w)))); c = ('none', 'one', 'two or more')[min(need, 2)]
        parts[c][0] += o[5] == 1; parts[c][1] += 1
res['parts'] = parts
names = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'tour', 'viz_names.json')))   # our plain names for the biggest lines; the card always gives OpenGoat's own words
ids = {}
for k, s in res['sides'].items():                  # the results' ids go in a file of their own: only a tap on a result needs them
    ids[k] = ''.join(i for _, i in s.pop('results')); own = {o[0] for o in s['open']}
    s['names'] = {i: n for i, n in names.items() if i in own}
assert sum(len(s['names']) for s in res['sides'].values()) == len(names), 'a named line is not an open claim'
json.dump(ids, open(os.path.join(os.path.dirname(OUT), 'ids.json'), 'w'), separators=(',', ':'))
json.dump(res, open(OUT, 'w'), separators=(',', ':'), ensure_ascii=False)
print('layers', res['layers']); print('parts', {a: f'{b[0]}/{b[1]} {100 * b[0] / b[1]:.0f}%' for a, b in res['parts'].items()})
for s in res['sides'].values(): print(s['name'], s['count'], 'lines', len(s['lines']), 'pull', s['pull'], 'results under no open claim', s['loose'], 'breakdowns', sum(len(O[o[0]]['splits']) > 0 for o in s['open']), 'choice', sum(len(O[o[0]]['splits']) > 1 for o in s['open']))
print('knot', res['knot'], 'bytes', os.path.getsize(OUT))
