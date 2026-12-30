# One refuted claim, and why: tourvid/data/<day>.json for the daily of Dec 31.
# Usage: daily_slip.py <folder with the saved task pages> <site's projects/pnp/tug folder> <the video's date, YYYY-MM-DD> <out.json>
# Kept: ids, each task's own one-line description, the formal statement, what happened when, places on the field. Never who: names in the
# pages are not read. Everything is on the map of Dec 12, so nothing waits for the day to close.
import datetime, itertools, json, os, sys
from zoneinfo import ZoneInfo
W, TUG, DAY, OUT = sys.argv[1:]
HERE = os.path.dirname(os.path.abspath(__file__)); PT = ZoneInfo('America/Los_Angeles')
CLAIM, SISTER, QUESTION, HALL = '036e8472afd6', '37865ddd8e0d', '8c4575600fe8', '67f28b324449'
R = json.load(open(f'{TUG}/tug_v2.json')); cats = R['cats']
def at(i):
    s = next(s for s in ('-1', '1') if f'og-{i}' in R['sides'][s]['ids']); k = R['sides'][s]['ids'].index(f'og-{i}'); return s, k, cats[R['sides'][s]['rows'][k][0]]
def page(i):
    d = json.load(open(f'{W}/{i}.json')); ev = d['timeline']['events']; assert d['id'].startswith(i) and len(ev) == d['timeline']['total']; s, k, cat = at(i); first = lambda kind: next((e['at'] / 1000 for e in ev if e['kind'] == kind), None)
    return {'id': i, 'side': s, 'k': k, 'cat': cat, 'plain': d['ask']['plain'], 'lean': ' '.join(((d['ask'].get('payload') or {}).get('text') or '').split()), 'result': (d.get('result') or {}).get('result'),
            'filed': first('added'), 'settled': first('recorded'), 'closed': int(d['concluded']['at']) / 1000, 'line': d['concluded'].get('line', '')}
C, B, Q, H = page(CLAIM), page(SISTER), page(QUESTION), page(HALL); parent = json.load(open(f'{W}/{CLAIM}.json'))['parent'], json.load(open(f'{W}/{SISTER}.json'))['parent']
assert C['result'] == H['result'] == 'refuted' and B['result'] == 'proved' and all(p.startswith(QUESTION) for p in parent) and C['cat'] == H['cat'] == 'refuted'
assert C['filed'] < C['settled'] < B['settled'] < Q['closed']

# The ring, tried in full. Colors 0, 1, 2; ban[i] is the color dot i may not take; neighbors differ. As meant: for bans 0 or 1 only, it can be
# colored exactly when the bans are mixed. As typed, Lean groups it: (bans 0 or 1 only -> can be colored) exactly when the bans are mixed.
def color(ban):
    n = len(ban); return next((u for u in itertools.product(range(3), repeat=n) if all(a != b for a, b in zip(u, ban)) and all(u[i] != u[(i + 1) % n] for i in range(n))), None)
rings, meant, typed, cases = [], [], [], 0
for n in (3, 5, 7):
    for ban in itertools.product(range(3), repeat=n):
        u, mixed, two = color(ban), len(set(ban)) > 1, 2 not in ban; cases += 1
        if two: rings.append([''.join(map(str, ban)), ''.join(map(str, u)) if u else None])
        if two and bool(u) != mixed: meant.append(ban)
        if ((not two) or bool(u)) != mixed: typed.append(''.join(map(str, ban)))
assert not meant and typed == ['222', '22222', '2222222'] and len(rings) == 168 and sum(u is None for _, u in rings) == 6

# Hall's marriage theorem as typed, tried for up to three people and two partners: it wants a partner named for everyone on the list, even
# those nobody is asked to match. It fails only when there are people and no partners at all.
bad = set()
for m, n in itertools.product(range(4), range(3)):
    subs = [frozenset(c) for r in range(n + 1) for c in itertools.combinations(range(n), r)]
    for G in itertools.product(subs, repeat=m):
        for r in range(m + 1):
            for S in itertools.combinations(range(m), r):
                if all(len(T) <= len(frozenset().union(*[G[i] for i in T])) for q in range(r + 1) for T in itertools.combinations(S, q)) and not any(all(f[i] in G[i] for i in S) and len({f[i] for i in S}) == len(S) for f in itertools.product(range(n), repeat=m)): bad.add((m, n, S))
assert bad == {(1, 0, ()), (2, 0, ()), (3, 0, ())}

# Refuted claims of the Dec 12 field whose own description says they restate a published result (read one by one on Dec 29; folklore, partial
# pieces and mere mentions of a paper are left out, so this is "at least").
KNOWN = ['2f9d6c5340a1', '67f28b324449', '40dea0ac756d', 'a392a67baa0e', 'f41f90883c46', '592869832f28',
         'ff8d70742d05', '2279c7768a7f', 'aef732d8c1ea', 'b65ccd9a4298', '15105666610f', '01c0625b58bc', '9361a541f527']
known = [at(i) for i in KNOWN]; assert all(c == 'refuted' for _, _, c in known)

# The map's white marks: every refuted claim on the field, and the ones that come from a single question filed both ways, case by case (RESEARCH.md F10.10;
# build_counts.py read every page of it, and stops unless each pair that was worked through gave one proved and one refuted).
SAME = json.load(open(f'{HERE}/../tourvid/data/counts_1212.json'))['same']; E = R['sides']['-1']['rows']; cat = lambda k: cats[E[k][0]]; pairs = []
for case in SAME['cases']:
    done = [[k for k in ks if cat(k) != 'withdrawn'] for ks in case[3:]]; assert case[3] and case[4] and len(done[0]) == len(done[1]) and all({cat(a), cat(b)} == {'stands', 'refuted'} for a, b in zip(*done)); pairs += [[*case[:3], a, b] for a, b in zip(*done)]
white = sum(cats[r[0]] == 'refuted' for s in ('-1', '1') for r in R['sides'][s]['rows']); assert len(pairs) == SAME['proved'] == SAME['refuted'] and not {k for p in pairs for k in p[3:]} & {k for s, k, _ in known + [at(CLAIM)] if s == '-1'}
json.dump({'day': DAY, 'record': R['generated_at'], 'claim': C, 'sister': B, 'question': Q, 'hall': H, 'rings': rings, 'cases': cases, 'typed_fails': typed, 'known': [[i, s, k] for i, (s, k, _) in zip(KNOWN, known)],
           'white': white, 'same': {'cases': len(SAME['cases']), 'pairs': pairs}}, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))   # a pair: the case's three numbers, then the claim that says yes and the one that says no
t = lambda x: datetime.datetime.fromtimestamp(x, PT).strftime('%b %d %H:%M:%S')
print(white, 'refuted on the map,', len(pairs), 'of them from one question,', len(SAME['cases']), 'cases | filed', t(C['filed']), 'refuted', t(C['settled']), 'sister', t(B['settled']), 'question closed', t(Q['closed']), '| rows', C['k'], B['k'], Q['k'], Q['cat'])
