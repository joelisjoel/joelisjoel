"""Saturday's daily (Jan 2): which questions got the work. Every task settled since midnight, Dec 27 (Pacific), grouped by the question directly
under its side's main question (climbing parents in OpenGoat's public log).

    python3 -I pipeline/daily_branches.py <folder with settled_log.py's parents.json> <day, 2027-01-02> <out.json> [--draft]

Written: counts only, biggest first, plus the ids of the five busiest questions a side. A task filed straight under the main question is its own group.
It stops if one of the questions the script names changes place, so the words get read again.
"""
import collections, csv, datetime, json, os, sys
from zoneinfo import ZoneInfo
A = [a for a in sys.argv[1:] if not a.startswith('--')]; W, DAY, OUT = A
here = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); ROOT = {'df79a3421d3e': 'eq', '2e45c5225a30': 'ne', '14ec92de881b': 'truth'}
NAMED = {'eq': ['548564c7e7c6', '21630a9a78a9', 'b7fae0de6c8f', '41aeee6e6031', 'e59d16c978f5'], 'ne': ['01b07814fe61', '8810fa81e275', 'bf4f98d0297c', '8a962d70293f']}   # read Dec 29: _gen/daily.py, d0102
P = json.load(open(os.path.join(W, 'parents.json'))); FROM = 1798358400; TO = int(datetime.datetime.fromisoformat(DAY).replace(tzinfo=ZoneInfo('America/Los_Angeles')).timestamp())
rows = [r for r in csv.DictReader(open(os.path.join(here, 'snapshots', 'settled_log.csv'))) if FROM <= int(r['at']) < TO]; out = {}
for s in ('eq', 'ne'):
    B, direct = collections.Counter(), 0
    for r in rows:
        if r['side'] != s: continue
        c = [r['task']]
        while c[-1] not in ROOT: c.append(P[c[-1]])          # a missing parent stops here, on purpose
        assert ROOT[c[-1]] == s, r; B[c[-2]] += 1; direct += len(c) == 2
    top = B.most_common(5); v = [n for _, n in B.most_common()]; n = sum(v)
    assert [i for i, _ in top][:len(NAMED[s])] == NAMED[s], ('the busiest questions have changed: read them and rewrite the script', top)
    half = next(i + 1 for i in range(len(v)) if 2 * sum(v[:i + 1]) >= n)
    out[s] = {'n': n, 'groups': len(v), 'half': half, 'half_n': sum(v[:half]), 'ones': v.count(1), 'direct': direct, 'top': top, 'sizes': v}
json.dump({'day': DAY, 'from': FROM, 'to': TO, **({'draft': True} if '--draft' in sys.argv else {}), 'rope': {s: out[s]['n'] for s in out}, 'last': max(int(r['at']) for r in rows), 'sides': out}, open(OUT, 'w'), separators=(',', ':'))
print({s: {k: v for k, v in o.items() if k != 'sizes'} for s, o in out.items()})
