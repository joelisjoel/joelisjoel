# Chapter 0's four counts, and the one question that 1,679 of Equal's claims ask (RESEARCH.md F10.10).
# Usage: build_counts.py <tug_v2.json, the page's data> <folders of saved public pages, joined by ":"> <tourvid/data/d1230.json> <out.json>
# Writes claim positions, counts and the statements' own numbers only: no accounts, no notes. The saved pages stay out of the repository.
import datetime, json, os, re, sys, zoneinfo
from collections import Counter, defaultdict
D, FOLDERS, LOG, OUT = json.load(open(sys.argv[1])), sys.argv[2].split(':'), json.load(open(sys.argv[3])), sys.argv[4]
def day(t):   # a page gives its times as text, or as milliseconds
    if t is None: return None
    d = datetime.datetime.fromtimestamp(t / 1000, datetime.timezone.utc) if isinstance(t, (int, float)) else datetime.datetime.fromisoformat(t.replace('Z', '+00:00'))
    return d.astimezone(zoneinfo.ZoneInfo('America/Los_Angeles')).date().isoformat()
cat = {s: Counter(D['cats'][r[0]] for r in D['sides'][s]['rows']) for s in ('-1', '1')}
filed = {s: sum(cat[s].values()) for s in cat}; result = {s: cat[s]['endzone'] + cat[s]['stands'] for s in cat}; kept = {s: filed[s] - cat[s]['withdrawn'] for s in cat}
FIRST = re.compile(r'^Relation (\d+) on (\d+) class(?:es)?: the 0/1 points of its hull modulo (\d+) are( not)? exactly the relation$')
AGAIN = re.compile(r'^Relation (\d+) on (\d+) class(?:es)? (equals|differs from) the set of 0/1 points of its hull modulo (\d+)$')
E = D['sides']['-1']; at = {i[3:]: k for k, i in enumerate(E['ids'])}; case = defaultdict(lambda: ([], [])); n = Counter(); why = Counter(); days = Counter(); seen = set()
for folder in FOLDERS:
    for f in sorted(os.listdir(folder)):
        i = f[:-5]
        if i not in at or i in seen: continue
        p = json.load(open(os.path.join(folder, f))); t = (p['ask'].get('plain') or '').strip(); a, b = FIRST.match(t), AGAIN.match(t)
        if not (a or b): continue
        seen.add(i); k = at[i]; c = D['cats'][E['rows'][k][0]]; key, no = ((a[1], a[2], a[3]), bool(a[4])) if a else ((b[1], b[2], b[4]), b[3] != 'equals')
        r = (p.get('result') or {}).get('result'); assert (c, r) in {('withdrawn', None), ('stands', 'proved'), ('refuted', 'refuted')}, (i, c, r)
        case[key][no].append(k); n[c] += 1
        if c == 'withdrawn': why[(p.get('concluded') or {}).get('line')] += 1; days[day((p.get('concluded') or {}).get('at'))] += 1; assert not p.get('opened_at')
missing = [i for i, t in D['titles'].items() if FIRST.match(t) and i[3:] not in seen]; assert not missing, missing[:3]
C = lambda ks, c: sum(D['cats'][E['rows'][k][0]] == c for k in ks)
for key, (yes, no) in case.items():   # every case went in both ways, and every time a pair was worked through, one was proved and the other shown false
    assert yes and no and C(yes, 'stands') == C(no, 'refuted') and C(no, 'stands') == C(yes, 'refuted') and (C(yes, 'stands') == 0 or C(no, 'stands') == 0), key
print('filed', filed, '| with a result', result, '| filed, less withdrawn', kept); print('one question:', len(seen), 'claims,', dict(n), '|', len(case), 'cases'); print('never opened, closed', dict(days)); [print('  ', c, l) for l, c in why.most_common()]
bigger = [max(('-1', '1'), key=lambda s, c=c: c[s]) for c in (filed, result, {'-1': LOG['rope']['eq'], '1': LOG['rope']['ne']}, {s: D['sides'][s]['pull'] for s in cat})]
assert bigger == ['-1', '1', '-1', '1'], bigger   # the video says the bigger number changes sides every time
json.dump({'filed': filed, 'result': result, 'kept': kept, 'settled': {'-1': LOG['rope']['eq'], '1': LOG['rope']['ne']}, 'pull': {s: D['sides'][s]['pull'] for s in cat}, 'hours': LOG['hours'], 'from': LOG['from'], 'stop': LOG['stop'],
  'same': {'claims': len(seen), 'withdrawn': n['withdrawn'], 'proved': n['stands'], 'refuted': n['refuted'], 'cases': [[*k, sorted(c[0]), sorted(c[1])] for k, c in sorted(case.items(), key=lambda x: min(x[1][0]))]}}, open(OUT, 'w'), separators=(',', ':'))   # a relation's code can be 39 digits long, so it stays text
print('wrote', OUT, os.path.getsize(OUT))
