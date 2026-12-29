"""What the claims shown false on the tug of war field (Dec 12) are.

    python3 -I pipeline/tug_refuted.py <page's tug_v2.json> <folder of saved Equal tasks> <folder of saved Not equal tasks> <out.json>

The page's file has no statement for a refuted claim, so each one's public page (opengoat.com/c/pnp/t/<id>.json) is read and saved
outside the repository first (those pages name contributors). Only counts are written here. A claim belongs to the sweep when its
statement is one of the automatic checks "Relation <number> on <k> classes equals (or differs from) the set of 0/1 points of its hull
modulo <m>": a small yes-or-no question about one table, asked for many tables in turn.
"""
import json, os, re, sys
A, OUT = json.load(open(sys.argv[1])), sys.argv[4]
SWEEP = re.compile(r'Relation \d+ on \d+ class')
out = {'source': 'opengoat.com/c/pnp/t/<id>.json, each refuted claim of the Dec 12 field', 'generated_at': A['generated_at'], 'sides': {}}
for s, folder in (('-1', sys.argv[2]), ('1', sys.argv[3])):
    ids = [i[3:] for i, r in zip(A['sides'][s]['ids'], A['sides'][s]['rows']) if A['cats'][r[0]] == 'refuted']; sweep = other = 0
    for i in ids:
        d = json.load(open(os.path.join(folder, i + '.json'))); t = d['ask'].get('plain') or ''
        assert d['id'].startswith(i) and t, i
        if SWEEP.match(t): sweep += 1
        else: other += 1
    out['sides'][s] = {'claims': len(ids), 'of': len(A['sides'][s]['ids']), 'sweep': sweep, 'other': other}
json.dump(out, open(OUT, 'w'), indent=1); print(out['sides'])
