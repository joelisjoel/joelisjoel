"""Data for the recast of the Dec 29 daily, "Where did the new work go?": every task added from Dec 13 to 28, on the claim it serves on the tug of war field.

    python3 -I pipeline/daily_where.py <side_map.py's folder> <OpenGoat's last map.json> <the page's tug_v2.json> <parents looked up since, par.json> <tourvid/data/d1229.json, the first cut's data> <out.json>

Each task names its parent. Climb until a claim that is on the field (the task counts there, at the first one met) or one of the three main questions. A question
filed straight under a main question after Dec 12 isn't on the field: it is its own group. Counts and task ids only. It stops, writing nothing, if a task ends
nowhere, if the totals differ from the first cut's, or if what the script says stops being true.
"""
import collections, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import side_map as M
W, LAST, PAGE, PAR, OLD, OUT = sys.argv[1:7]; D, X, d0 = json.load(open(PAGE)), json.load(open(PAR)), json.load(open(OLD)); A, B = d0['from'], d0['to']; STEP = 21600
R, SIDE, _, _, _ = M.sides(W, LAST, ask=0); P = json.load(open(os.path.join(W, 'parents.json'))); F = {i[3:]: (s, k) for s in ('-1', '1') for k, i in enumerate(D['sides'][s]['ids'])}
up, add = {}, {}
for n, at, k, t, u, w, sh in R:
    if k in ('added', 'linked', 'corrected') and u: up[t] = u
    if k == 'added' and A <= at < B: add.setdefault(t, at)
for src in (P, X):
    for t, u in src.items():
        if isinstance(u, str) and u: up.setdefault(t, u)
KEY = {'eq': '-1', 'ne': '1'}; steps = (B - A + STEP - 1) // STEP; on, new, odd, tot = {}, {}, collections.Counter(), collections.Counter()
for t, at in add.items():
    s = SIDE.get(t, 'other'); tot[s] += 1
    if s not in KEY: continue
    x, seen = t, {t}
    while (y := up.get(x)) and y not in M.ROOT and y not in F and y not in seen: x = y; seen.add(x)
    if y in F and F[y][0] == KEY[s]: on.setdefault(y, [0] * steps)[(at - A) // STEP] += 1
    elif y in M.ROOT and M.ROOT[y] == s: new.setdefault((s, x), [0] * steps)[(at - A) // STEP] += 1
    else: odd[s, 'field' if y in F else y] += 1     # the last map and the climb disagree, or it ends nowhere
assert {k: tot[k] for k in ('eq', 'ne', 'truth', 'other')} == d0['total'], (tot, d0['total']); print('left out, no place on either:', dict(odd)); assert sum(odd.values()) <= 30, odd
T = {i[3:]: t for i, t in D['titles'].items()}; PUZZLE = [x for x in on if 'AG25-COVER-AREA54' in T.get(x, '')]; TOP = 'eee0c8bd0944'; out = {}
for s in ('eq', 'ne'):
    g = [(sum(v), x, 'field') for x, v in on.items() if F[x][0] == KEY[s]] + [(sum(v), x, 'new') for (q, x), v in new.items() if q == s]; g.sort(reverse=True); n = sum(v for v, *_ in g); half = next(i + 1 for i in range(len(g)) if 2 * sum(v for v, *_ in g[:i + 1]) >= n)
    one = sorted([v for v, x, w in g if x not in PUZZLE] + ([sum(v for v, x, w in g if x in PUZZLE)] if s == 'ne' else []), reverse=True); merged = next(i + 1 for i in range(len(one)) if 2 * sum(one[:i + 1]) >= n)   # the puzzle's pieces counted as the one question they are
    Q = collections.defaultdict(list); [Q['puzzle' if x in PUZZLE else x].append((v, x, w)) for v, x, w in g]; ten = sorted(Q.values(), key=lambda q: (-sum(v for v, *_ in q), q[0][1]))[:merged]
    hf = [F[x][1] for q in ten for v, x, w in q if w == 'field']; hn = sum(w == 'new' for q in ten for v, x, w in q); assert sorted((v for q in ten for v, x, w in q if w == 'new'), reverse=True) == [v for v, _, w in g if w == 'new'][:hn]
    out[s] = {'all': tot[s], 'n': n, 'groups': len(g), 'groups_merged': len(one), 'half_merged': merged, 'half_field': hf, 'half_new': hn, 'half': half, 'half_n': sum(v for v, *_ in g[:half]), 'half_on': [[*F[x], v] if w == 'field' else [None, x, v] for v, x, w in g[:half]], 'on_field': sum(v for v, _, w in g if w == 'field'), 'field_claims': sum(w == 'field' for *_, w in g), 'new': [v for v, _, w in g if w == 'new']}
assert out['eq']['half'] == 2 and g[0][0] < 6000 and sum(on[TOP]) > 0.33 * tot['eq'] and all(F[x][0] == '1' for x in PUZZLE)
json.dump({'day': '2026-12-29', 'from': A, 'to': B, 'step': STEP, 'total': d0['total'], 'rope': d0['rope'], 'sides': out, 'top': [*F[TOP], sum(on[TOP])], 'puzzle': {'claims': [F[x][1] for x in PUZZLE], 'n': sum(sum(on[x]) for x in PUZZLE)},
           'on': [[*F[x], v] for x, v in sorted(on.items(), key=lambda z: -sum(z[1]))], 'new': {s: [sum(v[i] for (q, _), v in new.items() if q == s) for i in range(steps)] for s in ('eq', 'ne')}}, open(OUT, 'w'), separators=(',', ':'))
for s in out: print(s, {k: v for k, v in out[s].items() if k not in ('new', 'half_on')}, 'new questions', len(out[s]['new']), sum(out[s]['new']))
print('top', sum(on[TOP]), 'puzzle', len(PUZZLE), sum(sum(on[x]) for x in PUZZLE), 'bytes', os.path.getsize(OUT))
