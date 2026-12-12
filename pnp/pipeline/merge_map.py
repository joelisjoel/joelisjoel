# OpenGoat v2 (from Dec 7, 2026): the live map lists only v2's programs. The six programs before it (the library, GCT,
# circuit lower bounds, proof complexity, meta-complexity and the P = NP search) are frozen in the map's base, with their
# aims. Merge them into one map so the pages draw the whole record: the six as before, plus v2's two attacks and Truth,
# each given an aim and a short key. v2's "The machine" (the fleet's own tooling) is left out.
#   Equal, "the attack on P = NP"      -> key eq2, aims at P = NP: its checked units are steps toward P = NP
#   Not equal, "the attack on P != NP" -> key ne2, aims at P != NP
#   Truth, the in-house library        -> key tru, neutral: known results re-proved in Lean, and the old record re-checked
# A v2 unit's own id (og-<hash>) is kept in the program's `ids` (ids[n - 1] is node n), for titles and links.
# Usage: merge_map.py <live map.json> <base map.json> <out map.json>
import json, sys
live, base, out = sys.argv[1:4]
L, B = json.load(open(live)), json.load(open(base))
V2 = {'Equal': ('eq2', 'p_eq_np'), 'Not equal': ('ne2', 'p_neq_np'), 'Truth': ('tru', 'neutral')}
progs = [dict(p) for p in B['programs']]
for p in L['programs']:
    name = p['title'].split(':')[0].strip()
    if name not in V2: continue
    q = dict(p); q['og_key'] = p['key']; q['key'], q['aims_at'] = V2[name]; q['goal'] = p['title']; q['v2'] = 1
    progs.append(q)
assert len({p['key'] for p in progs}) == len(progs), 'two programs share a key'
json.dump({'base': L.get('base'), 'programs': progs}, open(out, 'w'))
print('map:', ', '.join(f"{p['key']} {len(p.get('status', ''))}" for p in progs))
