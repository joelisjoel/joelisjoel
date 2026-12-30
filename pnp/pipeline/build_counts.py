# Chapter 0's four counts, and the 759 claims that ask one question about 380 cases (RESEARCH.md F10.10).
# Usage: build_counts.py <tug_v2.json, the page's data> <folder of those claims' saved public pages, or -> <tourvid/data/d1230.json> <out.json>
# Writes claim positions, counts and the statements' own numbers only: no accounts, no notes.
import datetime, json, os, re, sys, zoneinfo
from collections import Counter, defaultdict
D, PAGES, LOG, OUT = json.load(open(sys.argv[1])), sys.argv[2], json.load(open(sys.argv[3])), sys.argv[4]
def day(t):   # a page gives its times as text, or as milliseconds
    if t is None: return None
    d = datetime.datetime.fromtimestamp(t / 1000, datetime.timezone.utc) if isinstance(t, (int, float)) else datetime.datetime.fromisoformat(t.replace('Z', '+00:00'))
    return d.astimezone(zoneinfo.ZoneInfo('America/Los_Angeles')).date().isoformat()
cat = {s: Counter(D['cats'][r[0]] for r in D['sides'][s]['rows']) for s in ('-1', '1')}
filed = {s: sum(cat[s].values()) for s in cat}; result = {s: cat[s]['endzone'] + cat[s]['stands'] for s in cat}; kept = {s: filed[s] - cat[s]['withdrawn'] for s in cat}
RE = re.compile(r'^Relation (\d+) on (\d+) classes: the 0/1 points of its hull modulo (\d+) are( not)? exactly the relation$')
at = {i: (s, k) for s in cat for k, i in enumerate(D['sides'][s]['ids'])}; case = defaultdict(dict)
for i, t in D['titles'].items():
    m = RE.match(t)
    if m: s, k = at[i]; assert s == '-1' and D['cats'][D['sides'][s]['rows'][k][0]] == 'withdrawn', (i, s); case[tuple(map(int, m.group(1, 2, 3)))]['no' if m[4] else 'yes'] = k
n = sum(map(len, case.values())); both = sum(len(c) == 2 for c in case.values()); ids = {D['sides']['-1']['ids'][k] for c in case.values() for k in c.values()}
if PAGES != '-':
    lines, days = Counter(), Counter()
    for i in ids:
        p = json.load(open(os.path.join(PAGES, i.replace('og-', '') + '.json'))); assert p['ask']['plain'].strip() == D['titles'][i]
        lines[(p['state'], bool(p.get('opened_at')), bool(p.get('result')), (p.get('concluded') or {}).get('line'))] += 1; days[day((p.get('concluded') or {}).get('at'))] += 1
    print('pages read', sum(lines.values()), dict(days)); [print('  ', c, l) for l, c in lines.most_common()]
print('filed', filed, '| with a result', result, '| filed, less withdrawn', kept, '| one question:', n, 'claims,', len(case), 'cases,', both, 'filed both ways')
bigger = [max(('-1', '1'), key=lambda s, c=c: c[s]) for c in (filed, result, {'-1': LOG['rope']['eq'], '1': LOG['rope']['ne']}, {s: D['sides'][s]['pull'] for s in cat})]
assert bigger == ['-1', '1', '-1', '1'], bigger   # the video says the bigger number changes sides every time
json.dump({'filed': filed, 'result': result, 'kept': kept, 'settled': {'-1': LOG['rope']['eq'], '1': LOG['rope']['ne']}, 'pull': {s: D['sides'][s]['pull'] for s in cat}, 'hours': LOG['hours'], 'from': LOG['from'], 'stop': LOG['stop'],
  'same': {'claims': n, 'cases': [[str(k[0]), *k[1:], c.get('yes', -1), c.get('no', -1)] for k, c in sorted(case.items(), key=lambda x: min(x[1].values()))]}}, open(OUT, 'w'), separators=(',', ':'))
print('wrote', OUT, os.path.getsize(OUT))
