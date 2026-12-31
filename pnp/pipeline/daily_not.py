"""Jan 10's daily: what circuits can't do without NOT, and the one way a limit there could reach real circuits (Razborov 1985; Berkowitz 1982).

    python3 -I pipeline/daily_not.py <tug_v2.json> <walk.json> <folder of saved task pages> 2027-01-10 <out.json>

The puzzle: six people at a party, a line joins two friends. Can everyone pair up with a friend? Adding a friendship never turns a yes into a no.
"""
import json, os, sys
from itertools import combinations
FIELD, WALK, PAGES, DAY, OUT = sys.argv[1:6]; F = json.load(open(FIELD)); W = json.load(open(WALK)); CAT = F['cats']
ids = {s: F['sides'][s]['ids'] for s in ('-1', '1')}; at = {i[3:]: (s, k) for s in ids for k, i in enumerate(ids[s])}; cat = lambda s, k: CAT[F['sides'][s]['rows'][k][0]]
page = lambda i: json.load(open(os.path.join(PAGES, i + '.json')))
# Equal's claims on circuits without NOT gates, on how many NOT gates a circuit needs, and on the bridge between the two. Read by eye, Dec 30, out of 135 that match the words
EQ = '''d1eaa1a5a018 aa8b2b0b107a d6a15ac6d061 0dcdf7adf279 6b31a4179aac c5023d465a68 625f36c09672 c9af08947eca 6e37249bc4a7 6ee5071c615d c8cc2fe9da2a 9149ea722666 58c62c4fbef8 eb06b03d9144 cf3bf07921e1
96f4c3ebd87a 3fdd2c998474 9c000fe07236 78d01186208c 98ffeb05edce 7488bed1eee3 2887f39c2530 5c745883106f 3a9244241536 b2cf974905d5 2d661e8cda02 f5abda28d440 f2abcf40179e 9f2cd51e3d38 dce7c441c63c
232f43768e96 6c65aa619ecb 5b80c2e8d74e 412533bd0993 aaae09084a7c 6c1c557a0364 7d767d82f2c9 298b19cfcc1a e2e0230dbed6 d957b7ffb0d5 fcffdbe7f8b4 d4fb3342c956 12efaddcc7de fa5e80978a21 b83f6cfa24cf
50fd917bfe1d 55b1c235bfde ebe3a2d5a7a9 604b23a1aca3 d2fa3159e5db 13e21c70c885 48fae0b4b265 a8cc84443125 c98636ba82e1 7c3ef8081d85 77e3908a5a28 59548dce7b79 098c03f68100 f96e70390e90 92feab257809
0fe1eb4d8122 0bc2b8412059 bc59dacf715a f7826fdae488 f92b0647c5cf d3778ebfb075 8692688e6f3f d1d36d046e41'''.split()
stop = next(s for s in W['stops'] if s['key'] == 'razborov-1985')['lit']['1']   # Not equal's, as the tug of war page's tour lights them (each read by eye, RESEARCH.md F10.16) ...
FEW = [k for i, (s, k) in at.items() if s == '1' and i.startswith(('1c6f6a', '7fe3df', '1adf57', 'fe303a'))]   # ... plus the four it leaves out: few NOT gates, and the fixed count by itself
lit = {'-1': sorted(at[i][1] for i in EQ), '1': sorted({*stop, *FEW, at['14058a43bf43'][1], at['e5fc6d54807a'][1], at['1c232e68fd92'][1]})}
assert len(EQ) == len(set(EQ)) == 68 and all(at[i][0] == '-1' for i in EQ) and len(FEW) == 4, (len(EQ), len(FEW))
# the party
def pairs(E, left=frozenset(range(6))):
    if not left: return []
    a = min(left)
    for b in sorted(left - {a}):
        if (a, b) in E:
            r = pairs(E, left - {a, b})
            if r is not None: return [(a, b)] + r
    return None
E0 = [(0, 1), (0, 2), (0, 3), (4, 5)]; E1 = E0 + [(1, 2)]; E2 = E1 + [(2, 4)]
swap = sorted(set(E2) - {(1, 2)} | {(3, 5)}); assert pairs(set(E0)) is None and pairs(set(E1)) and pairs(set(E2)) and len(E2) == len(swap) == 6
ALL = list(combinations(range(6), 2)); n = 0
for m in range(1 << 15):                              # every party of six: a yes never turns into a no when a friendship is added
    E = {ALL[i] for i in range(15) if m >> i & 1}
    if pairs(E) is not None: n += 1; assert all(pairs(E | {e}) is not None for e in ALL if e not in E)
C = {}
for n_, i in (('eqstep', 'fcffdbe7f8b4'), ('nestep', '14058a43bf43'), ('eqask', 'fa5e80978a21'), ('neask', '1c232e68fd92'), ('gap', 'd76421f4af74')):
    d = page(i); C[n_] = {'id': 'og-' + i, 'side': at[i][0], 'k': at[i][1], 'cat': cat(*at[i]), 'state': d['state'], 'plain': ' '.join(d['ask']['plain'].split())[:420], 'proved': (d.get('result') or {}).get('result') == 'proved'}
assert C['eqstep']['proved'] and C['nestep']['proved'] and C['eqask']['cat'] == C['neask']['cat'] == 'field'
json.dump({'day': DAY, 'record': F['generated_at'], 'lit': lit, 'party': {'no': E0, 'yes': E1, 'more': E2, 'swap': swap, 'pairs': pairs(set(E1)), 'pairs2': pairs(set(E2)), 'pairs3': pairs(set(swap))}, 'claims': C}, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
print({k: len(v) for k, v in lit.items()}, n, 'of', 1 << 15, 'parties say yes;', pairs(set(E1)), pairs(set(E2)), pairs(set(swap)), {k: (v['side'], v['k'], v['cat'], v['state']) for k, v in C.items()})
