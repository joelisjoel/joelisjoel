# How many of the Dec 12 field's "open" claims were really open? The field takes every status from OpenGoat's map file, and the map ran behind
# the task pages. This reads each open or blocked claim's own page and counts again with what the pages say.
# Usage: recount_open.py <tug_v2.json (the page's field)> <field_1212.json> <folder with one saved task page per open claim> <og data dir with prog/ and map.json, for the links> [<out.json>]
# Read from a page: state, kind, result, when it closed. Never who.
import collections, datetime, glob, json, os, sys
FIELD, IDEAS, PAGES, OG = sys.argv[1:5]; D = json.load(open(FIELD)); C = D['cats']; IDEAS = json.load(open(IDEAS))['ideas']
snap = datetime.datetime.fromisoformat(D['generated_at'].replace('Z', '+00:00')).timestamp() * 1000
P = json.load(open(f'{OG}/map.json'))['programs']; links = {}
for p in P:
    nodes = json.load(open(f"{OG}/prog/{p['id']}.json"))['nodes']; ids = p['ids']
    for i, n in enumerate(nodes): links[ids[i]] = [ids[d - 1] for d in n[2] if isinstance(d, int) and 0 < d <= len(nodes)]
EQ = {'fastalg', 'exist'}   # Equal's lines of attack; the others are Not equal's
OPEN = {'field': 'open', 'parked': 'blocked', 'endzone': 'proved', 'stands': 'proved'}
def count(s, st):   # the three plain counts and what is on the field, for one side and one set of statuses
    ids = D['sides'][s]['ids']; at = {i: k for k, i in enumerate(ids)}; deps = [[at[d] for d in links.get(i, []) if d in at] for i in ids]
    for k, r in enumerate(D['sides'][s]['rows']):
        if len(r) > 4 and r[4]: deps[k] = sorted(set(deps[k]) | set(r[4]))   # the field's own links, where it keeps them
    below = lambda S: {d for k in S for d in deps[k]}
    def far(S):
        seen, fr = set(), list(S)
        while fr:
            for d in deps[fr.pop()]:
                if d not in seen: seen.add(d); fr.append(d)
        return seen
    op = [k for k in range(len(ids)) if st[k] == 'open']; bl = [k for k in range(len(ids)) if st[k] == 'blocked']; pr = {k for k in range(len(ids)) if st[k] == 'proved'}; an = {k for k in range(len(ids)) if st[k] == 'answered'}
    f, a = far(op), far(op + bl); live = set(op) | set(bl) | (a & (pr | an))
    return {'open': len(op), 'blocked': len(bl), 'proved': len(pr), 'answered': len(an), 'under open': len(below(op) & pr), 'under open or blocked': len(below(op + bl) & pr), 'above: open': len(f & pr), 'above: open or blocked': len(a & pr)}, live
out = {}
for s, name in (('-1', 'Equal'), ('1', 'Not equal')):
    ids, rows = D['sides'][s]['ids'], D['sides'][s]['rows']; was = [OPEN.get(C[r[0]], 'out') for r in rows]; now = was[:]; how = collections.Counter(); hours = []; missing = []
    for k, i in enumerate(ids):
        if was[k] not in ('open', 'blocked'): continue
        f = f'{PAGES}/{i[3:]}.json'
        if not os.path.exists(f): missing.append(i); continue
        d = json.load(open(f)); c = d.get('concluded') or {}; t = int(c.get('at') or 0); res = (d.get('result') or {}).get('result')
        if not t or t >= snap: how[was[k], 'still so' if not t else 'closed later'] += 1; continue
        now[k] = 'proved' if c.get('as') == 'accepted' and res == 'proved' else 'answered' if c.get('as') == 'accepted' and res is None else 'out'; how[was[k], f"closed before: {d['kind']}, {c.get('as')}, {res}"] += 1; hours.append((snap - t) / 3.6e6)
    a, live0 = count(s, was); b, live1 = count(s, now); lines = {}
    for key, v in IDEAS.items():
        q = v if (key in EQ) == (s == '-1') else []
        if q: lines[key] = [len(q), len(set(q) & live0), len(set(q) & live1)]
    out[name] = {'as on the map': a, 'by the task pages': b, 'pages missing': len(missing), 'closed before': len(hours), 'hours': [round(min(hours), 1), round(max(hours), 1)] if hours else None, 'how': {f'{x} / {y}': n for (x, y), n in sorted(how.items())}, 'lines [claims, in play on the map, by the pages]': lines}
print(json.dumps(out, indent=1))
if len(sys.argv) > 5: json.dump(out, open(sys.argv[5], 'w'), indent=1)
