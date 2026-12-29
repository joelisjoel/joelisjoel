"""The field of Dec 12 as the tug of war page shows it, slimmed for the video, and the people its claims cite.

    python3 -I pipeline/build_tug_people.py <page's tug_v2.json> <page's tug_hist.json> <champion lines json> <out.json>

- sides: each claim's zone, status, strength and place, exactly as the page has them (tug_v2.json), without the statements.
- people: the researchers whose published work the claims cite. A claim cites a person when the surname stands in a run of
  names right before a year in its statement ("Karchmer-Wigderson 1988", "Lund, Fortnow, Karloff and Nisan 1990"). Only
  statements the page holds are read (18,295 of 25,556, each cut at 180 characters), so every count is "at least".
  Shown: everyone cited by MIN or more claims. No contributor's name is read or written: the page's file has none.
- cite: each citing claim with the earliest year it cites.
- ideas: the claims under the lines of attack that follow one idea (pipeline/build_tour_data.py, CHAMPS), by their place.
"""
import json, re, sys, unicodedata
from collections import Counter, defaultdict
A, HI, IDEAS, OUT = json.load(open(sys.argv[1])), json.load(open(sys.argv[2])), json.load(open(sys.argv[3])), sys.argv[4]
MIN = int(sys.argv[5]) if len(sys.argv) > 5 else 35
NAME = r"(?:Ben-)?[A-Z][a-zà-ž]{2,}"
RUN = re.compile(rf"((?:{NAME})(?:(?:-|, | and | / |/|, and |–)(?:{NAME}))*)(?: et al\.?)?,? \(?((?:18|19|20)\d\d)\b")
NOT_PEOPLE = {'Lemma', 'Theorem', 'Thm', 'Section', 'Combinatorica', 'Prove', 'Mathlib', 'After', 'Algorithms', 'Accidental', 'Route', 'Classical', 'Known', 'See',
              'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'}
SPELL = {'Hastad': 'Håstad', 'Pudlak': 'Pudlák', 'Nechiporuk': 'Nečiporuk', 'Lovasz': 'Lovász', 'Hrubes': 'Hrubeš', 'Krajicek': 'Krajíček', 'Turan': 'Turán', 'Erdos': 'Erdős'}
plain = lambda n: unicodedata.normalize('NFKD', n).encode('ascii', 'ignore').decode().replace('_', '-')
who, cites, years = defaultdict(lambda: {'-1': set(), '1': set()}), {'-1': set(), '1': set()}, Counter()
read, first = Counter(), {'-1': {}, '1': {}}
for s in ('-1', '1'):
    for k, i in enumerate(A['sides'][s]['ids']):
        t = A['titles'].get(i)
        if not t: continue
        read[s] += 1; seen = set()
        for m in RUN.finditer(t):
            run = m.group(1).replace('Ben-Sasson', 'Ben_Sasson').replace('Ben-Or', 'Ben_Or')
            names = [plain(n) for n in re.split(r'-|, and |, | and | / |/|–', run) if n and n not in NOT_PEOPLE]
            if not names: continue
            cites[s].add(k); seen.add(int(m.group(2)))
            # Stephen Cook only: William Cook wrote with Coullard and Turán (1987) and with Chvátal and Hartmann (1989), James Cook
            # with Mertz (2024). Manuel Blum only: Norbert Blum's circuits (1984) and Avrim Blum's learning paper (1998) are others.
            for n in names:
                if n == 'Cook' and ({'Coullard', 'Mertz', 'Hartmann'} & set(names)): n = 'Cook (other)'
                if n == 'Blum' and m.group(2) in ('1984', '1998'): n = 'Blum (other)'
                who[n][s].add(k)
        years.update(seen)
        if seen: first[s][k] = min(seen)
people = [{'name': SPELL.get(n, n), 'eq': sorted(v['-1']), 'ne': sorted(v['1'])} for n, v in who.items() if len(v['-1']) + len(v['1']) >= MIN]
people.sort(key=lambda p: -(len(p['eq']) + len(p['ne'])))
out = {'source': "OpenGoat's record of Dec 12, 2026, as joelisjoel.org/projects/pnp/tug/ shows it", 'generated_at': A['generated_at'], 'cats': A['cats'],
       'sides': {s: {'ids': None, 'rows': A['sides'][s]['rows'], 'count': A['sides'][s]['count'], 'pull': A['sides'][s]['pull']} for s in A['sides']},
       'read': dict(read), 'cites': {s: len(cites[s]) for s in cites}, 'cite': {s: [[k, first[s][k]] for k in sorted(cites[s])] for s in cites}, 'years': [min(years), max(years)], 'min': MIN, 'people': people,
       'ideas': {k: IDEAS[k] for k in ('williams', 'exist', 'direct', 'pcx', 'alg', 'fastalg', 'meta', 'gct')}}
for s in out['sides']: del out['sides'][s]['ids']
lead = lambda s: max((r for r in enumerate(A['sides'][s]['rows']) if A['cats'][r[1][0]] == 'field'), key=lambda r: r[1][3])
out['lead'] = {s: {'k': lead(s)[0], 'id': A['sides'][s]['ids'][lead(s)[0]], 'title': A['titles'][A['sides'][s]['ids'][lead(s)[0]]],
                   'rests': len(lead(s)[1][4]), 'proved': sum(1 for d in lead(s)[1][4] if A['sides'][s]['rows'][d][1] == 0)} for s in ('-1', '1')}
# a run of the record as it stands, to show what reading it would mean: red's statements from the leading claim's place on
k0 = out['lead']['1']['k']; out['sample'] = [t for t in (A['titles'].get(i) for i in A['sides']['1']['ids'][k0 - 30:k0 + 30]) if t][:24]
json.dump(out, open(OUT, 'w'), separators=(',', ':'), ensure_ascii=False)
print('read', dict(read), 'cite someone', out['cites'], 'years', min(years), max(years))
for p in people: print(f"{p['name']:14} {len(p['eq']):4} {len(p['ne']):4}")
print({k: (v['id'], v['rests'], v['proved'], v['title'][:80]) for k, v in out['lead'].items()})
print(sorted(years.items())[:12]); print([n for n, v in sorted(who.items(), key=lambda x: -len(x[1]['-1'] | x[1]['1']))][:70])
