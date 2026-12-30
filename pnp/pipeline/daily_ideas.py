"""Saturday's daily: whose ideas are on this map? The published work the claims name, by its year.

    python3 -I pipeline/daily_ideas.py <page's tug_v2.json> <walk.json> <dir of claim pages> <day> <out>

A claim names a work when surnames stand right before a year in its statement ("Lund-Fortnow-Karloff-Nisan 1990"), as in
pipeline/build_tug_people.py, with years from 1600 on. Only statements the page holds are read (18,295 of 25,556, each cut at
180 characters), so every count is "at least". A claim's year is the earliest it names. No contributor's name is read or written.
"""
import json, os, re, statistics, sys, unicodedata
from collections import Counter, defaultdict
A, UP, DIR, DAY, OUT = json.load(open(sys.argv[1])), json.load(open(sys.argv[2])), sys.argv[3], sys.argv[4], sys.argv[5]
assert UP['record'] == A['generated_at'], 'walk.json belongs to another record'
NAME = r"(?:Ben-)?[A-Z][a-zà-ž]{2,}"
RUN = re.compile(rf"((?:{NAME})(?:(?:-|, | and | / |/|, and |–)(?:{NAME}))*)(?: et al\.?)?,? \(?((?:1[6-9]|20)\d\d)\b")
NOT_PEOPLE = {'Lemma', 'Theorem', 'Thm', 'Section', 'Combinatorica', 'Prove', 'Mathlib', 'After', 'Algorithms', 'Accidental', 'Route', 'Classical', 'Known', 'See',
              'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'}
plain = lambda n: unicodedata.normalize('NFKD', n).encode('ascii', 'ignore').decode().replace('_', '-')
S = {'eq': '-1', 'ne': '1'}; ids = {s: A['sides'][q]['ids'] for s, q in S.items()}; rows = {s: A['sides'][q]['rows'] for s, q in S.items()}
cat = lambda s, k: A['cats'][rows[s][k][0]]
cites, read = {'eq': defaultdict(list), 'ne': defaultdict(list)}, {}
for s in S:
    read[s] = 0
    for k, i in enumerate(ids[s]):
        t = A['titles'].get(i)
        if not t: continue
        read[s] += 1
        for m in RUN.finditer(t):
            run = m.group(1).replace('Ben-Sasson', 'Ben_Sasson').replace('Ben-Or', 'Ben_Or')
            names = tuple(plain(n) for n in re.split(r'-|, and |, | and | / |/|–', run) if n and n not in NOT_PEOPLE)
            if names: cites[s][k].append((int(m.group(2)), names))
first = {s: {k: min(y for y, _ in v) for k, v in cites[s].items()} for s in S}
named = lambda s, year, names: sorted(k for k, v in cites[s].items() if (year, tuple(names)) in v)
kids = lambda s, k: [j for j, o in enumerate(UP['up'][S[s]]) if o and j - o == k]
place = lambda s, i: (lambda k: {'id': i, 'k': k, 'cat': cat(s, k)})(ids[s].index('og-' + i))

# Fermat, 1640, and the 1990 paper, under one open question of Equal's
SUM, FERMAT, CUT = 'cbab6e50ea30', '91e79140143a', 'c3838f0bf355'
q = place('eq', SUM); under = kids('eq', q['k']); LFKN = ('Lund', 'Fortnow', 'Karloff', 'Nisan')
F, L = [k for k in named('eq', 1640, ['Fermat']) if k in under], [k for k in named('eq', 1990, LFKN) if k in under]
page = json.load(open(os.path.join(DIR, FERMAT + '.json'))); assert page['result']['result'] == 'proved'
secs = round((page['result']['at'] - page['opened_at']) / 1000)
assert q['cat'] == 'field' and not set(F) & set(L) and min(min(f.values()) for f in first.values()) == 1640 == first['eq'][ids['eq'].index('og-' + FERMAT)]
# the work each side names most
top = {}
for s in S:
    C = Counter(w for v in cites[s].values() for w in set(v)); top[s] = C.most_common(3)
assert top['eq'][0][0] == (1990, LFKN) and top['ne'][0][0] == (1997, ('Pudlak',)), top
P = named('ne', 1997, ['Pudlak'])
# the person named most, over both sides. Checked by eye: every "Nisan" here is Noam Nisan (nine works, 1989 to 1997)
who = {s: defaultdict(set) for s in S}
for s in S:
    for k, v in cites[s].items():
        for _, names in v:
            for n in names: who[s][n].add(k)
rank = Counter({n: len(who['eq'][n]) + len(who['ne'][n]) for n in set(who['eq']) | set(who['ne'])}).most_common(3); assert rank[0][0] == 'Nisan', rank
works = sorted({(y, '-'.join(n)) for s in S for v in cites[s].values() for y, n in v if 'Nisan' in n})
out = {'day': DAY, 'record': A['generated_at'], 'read': read,
       'cite': {s: sorted([k, y] for k, y in first[s].items()) for s in S},
       'median': {s: statistics.median(first[s].values()) for s in S},
       'sum': {**q, 'n': len(under), 'deps': under}, 'fermat': {**place('eq', FERMAT), 'secs': secs, 'at': page['result']['at'], 'under': F}, 'lfkn': L, 'lfkn_all': top['eq'][0][1],
       'pudlak': {'at': P, 'q': place('ne', CUT), 'floor': place('ne', '2fecb8b163b5')},
       'nisan': {'eq': sorted(who['eq']['Nisan']), 'ne': sorted(who['ne']['Nisan']), 'works': works, 'next': [rank[1][0], rank[1][1]]},
       'newest': {s: [k for k, v in cites[s].items() if any(y == 2026 for y, _ in v)] for s in S}}
json.dump(out, open(OUT, 'w'), separators=(',', ':'), ensure_ascii=False)
print('read', read, 'name a work', {s: len(first[s]) for s in S}, 'median', out['median'], 'half', {s: sum(y <= out['median'][s] for y in first[s].values()) for s in S})
print('decades', {s: sorted(Counter(y // 10 * 10 for y in first[s].values()).items()) for s in S})
print('under the question', len(under), 'Fermat', len(F), '1990', len(L), 'of', top['eq'][0][1], '; Fermat checked after', secs, 's;', 'Pudlak', len(P), '; Nisan', len(out['nisan']['eq']), len(out['nisan']['ne']), 'next', rank[1:], '; 2026', {s: len(v) for s, v in out['newest'].items()})
print('Nisan works', works); print('top', {s: [('-'.join(w[1]), w[0], c) for w, c in top[s]] for s in S})
