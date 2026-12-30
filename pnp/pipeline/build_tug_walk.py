"""The guided walk on the tug of war page, "Fifty-five years on one field", and the links that let a reader walk from claim to claim.

    python3 -I pipeline/build_tug_walk.py <page's tug_v2.json> <og data dir: map.json, prog/> <out: walk.json>
    python3 -I pipeline/build_tug_walk.py said <page's tug_v2.json> <dir of claim pages> [<dir> …]     writes tour/said_1212.json

At Joel's request, Dec 29.

- up      each claim's one parent, as an offset within its side's list (0: none). OpenGoat's record is a forest: no claim here has two parents (asserted).
          The Dec 12 field keeps links for open claims only, so the rest come from OpenGoat's map of Dec 13, limited to claims already on the field.
          Where the field has its own links, the two agree on every claim (asserted).
- stops   one per idea, in the order of its year. `lit` lists the claims to light, as places in each side's list; `sel` is a claim whose neighborhood opens.
          Every number in the text is counted here from the same files the page and the videos use:
            Cook, by citation   pipeline/build_tug_people.py (RESEARCH.md F9.2)
            coloring, Levin     pipeline/tug_equal.py (F10.4, F10.5)
            Razborov's circuits pipeline/tug_rungs.py (F10.1)
            Williams' method    field_1212.json `ideas.williams` (F9.4)
          Cook, coloring and the circuits are picked by words, so the three scripts run here over every statement the page shows: the bulk record's and
          `said`. The chapters' own files (field_1212, equal_1212, rungs_1212) stay as their videos drew them, from the bulk record alone.
- said    what a claim says, for claims OpenGoat's bulk record leaves without words: read from the claims' own pages (statement only, cut at 180
          characters like the rest) and kept in tour/said_1212.json. Every claim directly under an open one that has a page is there.
- watch   the second a chapter video reaches the same idea, from that video's own timing.json, so a re-cut moves the link with it.
"""
import glob, json, os, subprocess, sys, tempfile
here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if sys.argv[1] == 'said':   # keep the statements only: the pages also name accounts
    A = json.load(open(sys.argv[2])); want = {i for s in ('-1', '1') for i in A['sides'][s]['ids'] if i not in A['titles']}; got = {}
    for d in sys.argv[3:]:
        for f in glob.glob(os.path.join(d, '**', '*.json'), recursive=True):
            i = 'og-' + os.path.basename(f)[:-5].replace('og-', '')
            if i not in want or i in got: continue
            try: t = (json.load(open(f)).get('ask') or {}).get('plain')
            except (ValueError, AttributeError): continue
            if t: got[i] = ' '.join(t.split())[:180]
    json.dump(dict(sorted(got.items())), open(os.path.join(here, 'tour', 'said_1212.json'), 'w', encoding='utf-8'), indent=0, ensure_ascii=False); print('said', len(got), 'of', len(want)); sys.exit()
TUG, OG, OUT = sys.argv[1:4]
J = lambda *p: json.load(open(os.path.join(here, *p), encoding='utf-8'))
A = json.load(open(TUG)); F, E, R = J('tourvid', 'data', 'field_1212.json'), J('tourvid', 'data', 'equal_1212.json'), J('tourvid', 'data', 'rungs_1212.json')
assert E['record'] == R['record'] == A['generated_at'], 'the picks belong to another record'
S = ('-1', '1'); ids = {s: A['sides'][s]['ids'] for s in S}; rows = {s: A['sides'][s]['rows'] for s in S}; n = lambda x: f'{x:,}'
for s in S: assert [r[:3] for r in rows[s]] == [r[:3] for r in F['sides'][s]['rows']], 'field_1212.json is not this field'

# links
up = {}
for p in json.load(open(os.path.join(OG, 'map.json')))['programs']:
    s = {'Equal': '-1', 'Not equal': '1'}.get(p['title'].split(':')[0].strip())
    if not s: continue
    N = len(ids[s]); assert p['ids'][:N] == ids[s], 'the later map numbers these claims differently'
    nodes = json.load(open(os.path.join(OG, 'prog', p['id'] + '.json')))['nodes']; par = [None] * N
    for i in range(N):
        kids = sorted({d - 1 for d in nodes[i][2] if isinstance(d, int) and 0 < d <= N})
        if rows[s][i][4]: assert sorted(set(rows[s][i][4])) == kids, f'links differ on {ids[s][i]}'
        for k in kids: assert par[k] is None and k > i; par[k] = i
    up[s] = [0 if q is None else k - q for k, q in enumerate(par)]

# What the claims say, counted over every statement the page shows (Quality, Dec 30)
SAID = J('tour', 'said_1212.json'); assert not set(SAID) & set(A['titles']) and set(SAID) <= {i for s in S for i in ids[s]}
with tempfile.TemporaryDirectory() as tmp:
    P = lambda f: os.path.join(tmp, f); put = lambda f, d: json.dump(d, open(P(f), 'w', encoding='utf-8'))
    put('tug.json', {**A, 'titles': {**A['titles'], **SAID}}); put('hist.json', {}); put('ideas.json', F['ideas'])
    run = lambda f, *a: subprocess.run([sys.executable, '-I', os.path.join(here, 'pipeline', f), P('tug.json'), *a], check=True, stdout=subprocess.DEVNULL)
    old = os.path.join(here, 'tourvid', 'data', 'field_1212.json')
    run('build_tug_people.py', P('hist.json'), P('ideas.json'), P('F.json')); run('tug_equal.py', old, P('E.json')); run('tug_rungs.py', old, P('R.json'))
    F2, E2, R2 = (json.load(open(P(f), encoding='utf-8')) for f in ('F.json', 'E.json', 'R.json'))
# Read by eye, Dec 30: these match the words for circuits without NOT gates but are about something else
OFF = {'og-ac1bc4655cde': 'non-monotone', 'og-75de976926fb': 'non-monotone', 'og-9f9b39811d94': 'non-monotone',
       'og-b41f0f': 'monotone in the size bound', 'og-35ad75': 'a monotone chain of inputs', 'og-478c5b': 'a monotone chain of inputs', 'og-3ed9ed': 'a wire of a circuit with NOT gates',
       'og-1c6f6a': 'circuits with few NOT gates', 'og-7fe3df': 'circuits with few NOT gates', 'og-1adf57': 'slice functions, no circuit named', 'og-fe303a': 'slice functions, no circuit named'}
def more(new, was, s):   # every claim the chapters lit is still picked, and each new one is a claim whose words come from `said`
    assert set(was) <= set(new) and all(ids[s][k] in SAID for k in set(new) - set(was)); return new

# the stops
cats = A['cats']; cat = lambda s, k: cats[rows[s][k][0]]
live = lambda s, k: cat(s, k) == 'field' or cat(s, k) in ('endzone', 'stands') and rows[s][k][2] > 0   # in play, counted plainly: open, or a result with an open claim above it
assert all(cat('-1', k) in ('stands', 'refuted', 'withdrawn') for k in E['groups']['levin']['-1']['at']), 'a claim on Levin\'s idea is on the pitch'
person = lambda f: next(p for p in f['people'] if p['name'] == 'Cook')
cook = {k: more(person(F2)[k], person(F)[k], s) for k, s in (('eq', '-1'), ('ne', '1'))}; col = {s: more(E2['groups']['coloring'][s]['at'], E['groups']['coloring'][s]['at'], s) for s in S}
lev = E['groups']['levin']['-1']; wil = F['ideas']['williams']; assert lev == E2['groups']['levin']['-1']
mono = more(R2['rungs']['monotone']['at'], R['rungs']['monotone']['at'], '1'); drop = [k for k in mono if any(ids['1'][k].startswith(o) for o in OFF)]; assert len(drop) == len(OFF)
mono = [k for k in mono if k not in drop]
at = {i[3:]: (s, k) for s in S for k, i in enumerate(ids[s])}
kids = lambda i: [k for k, o in enumerate(up[at[i][0]]) if o and k - o == at[i][1]]
WORLDS, SPARSE = '38ccaf7f7102', '925328423c90'
op = {s: [k for k in range(len(rows[s])) if cat(s, k) == 'field'] for s in S}
assert max(op['-1'], key=lambda k: rows['-1'][k][3]) == at[WORLDS][1], "no longer Equal's open claim nearest the middle"
assert max((rows[s][k][2], ids[s][k][3:]) for s in S for k in op[s])[1] == SPARSE, 'no longer the strongest open claim'
wk, sk = kids(WORLDS), kids(SPARSE); assert not up['-1'][at[WORLDS][1]] and not up['1'][at[SPARSE][1]], 'the text says nothing of a claim these two serve'
assert all(rows['1'][k][1] == 0 for k in sk), 'not every claim under it has a result'
play = {k: sum(live(s, j) for j in v) for k, s, v in (('lev', '-1', lev['at']), ('wil', '1', wil))}
assert play['lev'] == 0 and len(wil) == max(len(v) for v in F['ideas'].values())
pe, pn = A['sides']['-1']['pull'], A['sides']['1']['pull']; total = sum(len(ids[s]) for s in S)
CH = {'v2': ('neq', 2), 'v3': ('eq', 3), 'v5': ('champs', 5)}   # the chapters' anchors in pages/tour.html
def watch(v, line):
    t = next(l['start'] for c in J('tourvid', v, 'timing.json')['chapters'] for l in c['lines'] if l['id'] == line); sec = int(t)
    return {'href': f'/projects/pnp/tour/?t={sec}#{CH[v][0]}', 'label': f'Watch chapter {CH[v][1]} at {sec // 60}:{sec % 60:02d}'}
W = [
    {'key': 'cook-1971', 'year': 1971, 'who': 'Stephen Cook', 'title': 'One puzzle holds the key',
     'text': f"Cook showed that a fast way to solve one logic puzzle, SAT, would solve everything in NP. At least {len(cook['eq']) + len(cook['ne'])} claims here cite Cook: {len(cook['eq'])} for Equal, {len(cook['ne'])} for Not equal.",
     'lit': {'-1': cook['eq'], '1': cook['ne']}, 'legend': 'Lit: claims that cite Cook', 'watch': watch('v5', 'c1')},
    {'key': 'karp-1972', 'year': 1972, 'who': 'Richard Karp', 'title': 'Color a map, settle the question',
     'text': f"Karp showed that 21 puzzles, SAT included, stand or fall together. Coloring is one, and Equal's side leans on it: at least {n(len(col['-1']))} of its claims mention coloring. For Not equal, we found {len(col['1'])}.",
     'lit': {'-1': col['-1'], '1': col['1']}, 'legend': 'Lit: claims that mention coloring', 'watch': watch('v3', 'b1')},
    {'key': 'levin-1973', 'year': 1973, 'who': 'Leonid Levin', 'title': 'If P = NP, the program exists',
     'text': f"Levin described one program that tries every program in turn. If any is fast, so is Levin's. OpenGoat's agents built it for three-coloring. Nobody has proved it fast. None of the {n(lev['n'])} claims we found on this idea was still in play.",
     'lit': {'-1': lev['at']}, 'legend': "Lit: claims on Levin's idea, all in the stands", 'watch': watch('v3', 'd1')},
    {'key': 'worlds-1975', 'year': 1975, 'who': 'Theodore Baker, John Gill, Robert Solovay', 'title': 'The wall both sides face',
     'text': "They imagined two worlds with a magic helper: P = NP in one, P ≠ NP in the other. So no argument that works in every world can settle ours. This claim, Equal's nearest the middle, asks which steps of its route hold in every world.",
     'sel': WORLDS, 'legend': f"The {len(wk)} claims it rests on: {sum(rows['-1'][k][1] == 0 for k in wk)} with a result, and {sum(cat('-1', k) == 'field' for k in wk)} open, in white", 'watch': watch('v2', 'd2')},
    {'key': 'mahaney-1982', 'year': 1982, 'who': 'Stephen Mahaney', 'title': 'The strongest open claim',
     'text': f"Mahaney proved that if any NP-hard problem has few yes answers, P = NP. By our score, checking that proof by machine was the field's strongest open claim. All {len(sk)} claims under it had results.",
     'sel': SPARSE, 'legend': f'The {len(sk)} claims it rests on, in the order they were filed'},
    {'key': 'razborov-1985', 'year': 1985, 'who': 'Alexander Razborov', 'title': 'A proof that stops short',
     'text': f"Razborov proved that circuits without NOT gates can't stay small on one NP problem. For ordinary circuits that would show P ≠ NP, but the proof doesn't carry over. At least {len(mono)} claims study these circuits.",
     'lit': {'1': mono}, 'legend': 'Lit: claims about circuits without NOT gates', 'watch': watch('v2', 'c2')},
    {'key': 'williams-2010', 'year': 2010, 'who': 'Ryan Williams', 'title': 'A faster program proves a limit',
     'text': f"Williams showed that a slightly faster way to test circuits would prove that some problems need huge ones. {n(len(wil))} claims follow that method, more than any other, and {n(play['wil'])} were still in play.",
     'lit': {'1': wil}, 'legend': "Lit: claims that follow Williams' method", 'watch': watch('v5', 'b1')},
    {'key': 'agents-2026', 'year': 2026, 'who': "OpenGoat's AI agents", 'title': 'Now the agents pull',
     'text': f"By Dec 12 the agents had filed {n(total)} claims for the two sides. By our score, Not equal pulled about {pn / pe:.1f} times as hard: {pn:.0f} to {pe:.0f}. That shows where the work was, not who is right. Your turn: tap any dot.",
     'legend': 'Every claim on both sides', 'watch': {'href': '/projects/pnp/tour/', 'label': 'Watch the series'}},
]
assert [w['year'] for w in W] == sorted(w['year'] for w in W)
words = {w['key']: len(w['text'].split()) for w in W}; assert sum(words.values()) <= 300, words
# what each person is credited with, at its source (tour/RESEARCH.md F1.2, F1.5, F1.4, F2.39, F2.40, F2.22, F2.28)
SOURCE = {'cook-1971': 'https://www.cs.umd.edu/~gasarch/COURSES/452/F14/cookpaper.pdf', 'karp-1972': 'https://link.springer.com/doi/10.1007/978-1-4684-2001-2_9',
          'levin-1973': 'https://www.mathnet.ru/eng/ppi914', 'worlds-1975': 'https://doi.org/10.1137/0204037', 'mahaney-1982': 'https://doi.org/10.1016/0022-0000(82)90002-2',
          'razborov-1985': 'https://www.mathnet.ru/eng/dan9192', 'williams-2010': 'https://people.csail.mit.edu/rrw/improved-algs-lbs2.pdf', 'agents-2026': 'https://opengoat.com/pnp'}
for w in W: w['source'] = {'href': SOURCE[w['key']], 'label': "OpenGoat's record" if w['year'] == 2026 else f"The {w['year']} paper"}
json.dump({'record': A['generated_at'], 'up': up, 'stops': W, 'said': SAID}, open(OUT, 'w'), separators=(',', ':'), ensure_ascii=False)
for w in W: print(w['year'], w['who'], '·', w['title'], '\n    ', w['text'], '\n    ', w['legend'], '|', w.get('watch', {}).get('label'), w.get('watch', {}).get('href'), {k: len(v) for k, v in w.get('lit', {}).items()})
print('words', sum(words.values()), 'bytes', os.path.getsize(OUT), 'links', {s: sum(1 for o in up[s] if o) for s in S}, 'neighbors', len(wk), len(sk), 'parents', [ids[at[i][0]][at[i][1] - up[at[i][0]][at[i][1]]] if up[at[i][0]][at[i][1]] else None for i in (WORLDS, SPARSE)])
