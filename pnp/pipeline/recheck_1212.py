"""What the 21 wrong marks (RESEARCH.md F9.14) do to every count our videos and pages give for the field of Dec 12. The field itself is redrawn at its next rebuild.

    python3 -I pipeline/recheck_1212.py <the page's tug_v2.json> <og data dir of the later map: map.json, prog/> tour/results_odd_1212.csv tourvid/data/recheck_1212.json

Each claim in the list is put where its own page says it was at the moment the map shows: still open, or shown false. Then the counts are made again by the page's
rules (fix_tug_status.py). Which parts are known: the share of a claim's steps that were proved, and how much rides on it. Not known for the newly open ones: how
recently they had been worked on and how many tries had failed. Those take the middle value of the open claims we do know, and the low and high quarter give the range.
"""
import csv, json, math, os, statistics, sys
FIELD, OG, ODD, OUT = sys.argv[1:5]; T = json.load(open(FIELD)); CAT = T['cats']; MIN, DECAY = T['service_min'], 2 / 3
odd = {'og-' + r['id']: r for r in csv.DictReader(open(ODD)) if not r['by_its_page'].startswith('no date')}; assert len(odd) == 21
link = {}
for p in json.load(open(os.path.join(OG, 'map.json')))['programs']:
    f = os.path.join(OG, 'prog', p['id'] + '.json')
    if 'ids' in p and os.path.exists(f):
        N = json.load(open(f))['nodes']
        for i, x in zip(p['ids'], N): link[i] = [p['ids'][d - 1] for d in x[2] if isinstance(d, int) and 0 < d <= len(N)]
res = {'record': T['generated_at'], 'marks': len(odd), 'sides': {}}
for s, name in (('-1', 'Equal'), ('1', 'Not equal')):
    ids, rows = T['sides'][s]['ids'], T['sides'][s]['rows']; n = len(ids); at = {i: k for k, i in enumerate(ids)}
    deps = [r[4] if r[4] else [at[d] for d in link.get(i, []) if d in at] for i, r in zip(ids, rows)]; users = [[] for _ in ids]
    for k, ds in enumerate(deps):
        for d in ds: users[d].append(k)
    was = [CAT[r[0]] for r in rows]; now = list(was)
    for i, r in odd.items():
        if r['side'] == name: assert was[at[i]] == r['drawn']; now[at[i]] = 'field' if r['by_its_page'].endswith(', later') else 'refuted'
    done = ('endzone', 'stands')

    def above(k, z):
        seen, fr = set(), list(users[k])
        while fr:
            x = fr.pop()
            if x not in seen: seen.add(x); fr.extend(users[x])
        return sum(z[x] == 'field' for x in seen)

    def base(k, z):                                       # the two parts we know, as fix_tug_status.py scores them
        ds = deps[k]; share = sum(z[d] in done for d in ds) / len(ds) if ds else 0.5; note = T['notes'].get(ids[k])
        reach = 1.0 if note and note[6] else 0.7 * min(1.0, math.log2(1 + above(k, z)) / 5); return (0.15 + 0.85 * share) ** 0.7 * (0.2 + 0.8 * reach)
    rest = {k: rows[k][2] / 1000 / base(k, was) for k in range(n) if was[k] == 'field'}   # everything else in the score of a claim that was open all along
    low, mid, high = (statistics.quantiles(rest.values(), n=4)[q] for q in range(3)); new = [k for k in range(n) if now[k] == 'field' and was[k] != 'field']

    def count(guess):
        v = {k: base(k, now) * rest.get(k, guess) for k in range(n) if now[k] == 'field'}; serve = [0.0] * n
        for k, x in v.items():
            dist, fr = {}, [(d, 1) for d in deps[k]]
            while fr:
                d, h = fr.pop()
                if dist.get(d, 99) <= h: continue
                dist[d] = h; fr.extend((e, h + 1) for e in deps[d])
            for d, h in dist.items(): serve[d] = max(serve[d], x * DECAY ** (h - 1)) if now[d] in done else 0
        return round(sum(v.values()), 1), sum(x >= MIN for x in serve)
    under = lambda z: sum(z[d] in done for d in {d for k in range(n) if z[k] == 'field' for d in deps[k]})
    def over(z):                                          # results with any open claim above them, near or far
        seen, fr = set(), [d for k in range(n) if z[k] == 'field' for d in deps[k]]
        while fr:
            x = fr.pop()
            if x not in seen: seen.add(x); fr.extend(deps[x])
        return sum(z[x] in done for x in seen)
    (pl, el), (pm, em), (ph, eh) = count(low), count(mid), count(high)
    res['sides'][s] = {'open': [was.count('field'), now.count('field')], 'result': [sum(z in done for z in was), sum(z in done for z in now)], 'under': [under(was), under(now)], 'over': [over(was), over(now)],
                       'endzone': [was.count('endzone'), em, min(el, eh), max(el, eh)], 'pull': [T['sides'][s]['pull'], pm, min(pl, ph), max(pl, ph)], 'newly_open': len(new)}
    print(name, res['sides'][s])
E, N = res['sides']['-1']['pull'], res['sides']['1']['pull']; res['knot'] = [round((b - a) / (a + b), 3) for a, b in ((E[0], N[0]), (E[1], N[1]))]; print('knot', res['knot'])
json.dump(res, open(OUT, 'w'), separators=(',', ':'))
