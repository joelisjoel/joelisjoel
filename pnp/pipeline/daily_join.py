# The daily "What happens when you join two rivals' lemmas?": one finished lemma from each side of P vs NP, and what they say together (RESEARCH.md F9.20).
# Reads the four claims' own public pages, finds the two that are on the Dec 12 picture, and takes the pile sizes from our own run (dp_cost.py).
# It stops if a page no longer says what the script says. Usage, from pnp/: python3 -I pipeline/daily_join.py <viz.json> <ids.json> tourvid/data/djoin.json
# The publish day is set here once the day is known. No names are read or kept: only a claim's own words, its state and its dates.
import json, sys, time, urllib.request
VIZ, IDS, OUT = sys.argv[1:4]; DAY = '2027-01-04'   # a stand-in until the day is known
V, I = json.load(open(VIZ)), json.load(open(IDS)); pt = lambda ms: time.strftime('%Y-%m-%d %H:%M', time.gmtime(ms / 1000 - 28800))
def page(t):
    time.sleep(.5); r = urllib.request.Request(f'https://data.pequalnp.com/c/pnp/t/{t}.json', headers={'User-Agent': 'python'})
    return json.loads(urllib.request.urlopen(r, timeout=60).read())
def claim(t, must):
    d = page(t); w = d['ask']['plain']; assert d['state'] in ('accepted', 'verified') and all(m in w for m in must), (t, d['state'], w)
    return {'id': t, 'plain': w, 'at': pt(d['result']['at'])}
def on_map(s, t):   # a result's place in the picture, and the open claim it is under
    ids = [I[s][i:i + 12] for i in range(0, len(I[s]), 12)]; r = ids.index(t); S = V['sides'][s]; at = S['loose']
    assert r >= at
    for o in S['open']:
        if r < at + o[4]: return r, o[0]
        at += o[4]
ne = claim('3f48daeb53dd', ['every refuting derivation has at least 2^(n/c) lines']); same = claim('4835b6acb859', ['Haken 1985', '3f48daeb53dd'])
eq = claim('c6bbad1276f5', ['in any order of variables', 'is derivable from F by resolution']); right = claim('ea963a394d60', ['the Davis and Putnam procedure decides satisfiability'])
for c in (ne, same): c['r'], c['under'] = on_map('1', c['id'])
assert ne['under'] == same['under'] and ne['at'][:10] == '2026-12-08' and eq['at'][:10] == right['at'][:10] == '2027-01-01'
S = V['sides']['1']; i = next(k for k, o in enumerate(S['open']) if o[0] == ne['under']); head = next(l for l in S['lines'] if l[0] == i)
runs = [{'pigeons': r['pigeons'], 'holes': r['holes'], 'start': r['rules'], 'written': r['written']} for r in json.load(open('snapshots/dp_cost.json'))]
# the smallest puzzle, step by step, as the scene draws it: 3 pigeons, 2 holes
assert runs[0] == {'pigeons': 3, 'holes': 2, 'start': 9, 'written': 20} and [r['pigeons'] for r in runs] == list(range(3, 12)) and runs[1]['written'] == 70 and runs[-1]['written'] == 126014
assert all(r['start'] == r['pigeons'] + r['holes'] * r['pigeons'] * (r['pigeons'] - 1) // 2 for r in runs)
json.dump({'day': DAY, 'record': V['record'], 'ne': ne, 'same': same, 'eq': eq, 'right': right, 'line': {'id': ne['under'], 'name': S['names'][ne['under']], 'open': head[1], 'results': head[2]},
           'results': sum(V['sides'][k]['count']['result'] for k in V['sides']), 'runs': runs,
           'quote': {'text': 'whether some order of removal keeps them few', 'at': '2027-01-01 17:00', 'where': "the note on OpenGoat's P vs NP page"}}, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(open(OUT).read()[:2600])
