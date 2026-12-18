# v3 (the game) data: the tug-of-war data plus players (the fleet's orchestrators and outside
# contributors, by side) for the scoreboard. Usage: build_game_data.py <data dir> <tug data.json> <out>
import collections, json, os, sys
D, IN, OUT = sys.argv[1:4]
d = json.load(open(IN)); rows, P = d['rows'], d['programs']
key = [p['key'] for p in P]; pid = [p['id'] for p in P]
idOf = lambda i: P[rows[i][0]]['ids'][rows[i][1] - 1] if P[rows[i][0]].get('v2') else f"L-{key[rows[i][0]]}-{rows[i][1]:03d}"   # v2 units keep their og id
byId = {idOf(i): i for i in range(len(rows))}
aim = {'p_eq_np': -1, 'p_neq_np': 1, 'neutral': 0}
alg = pid.index('p_eq_np_search'); algP = P[alg]
side = []
for i, r in enumerate(rows):
    s = aim[P[r[0]]['aims_at']]; lid = idOf(i)
    if r[0] == alg: s = -1 if lid == algP['target'] or d['titles'].get(lid, '').lower().startswith('candidate') else 1
    elif lid in algP['chain']: s = 1
    side.append(s)
twins = {a for v, a in d['attacks'] if a >= 0 and side[v] != 0 and side[a] == side[v]}
seats = json.load(open(os.path.join(D, 'seats.json')))
aimOfProg = {p['id']: aim[p['aims_at']] for p in P}
fleet = {-1: [], 1: []}
for s in seats:
    a = aimOfProg.get(s['program'])
    if a in (-1, 1) and s['counts']['checked'] > 0:
        fleet[a].append({'name': s['id'], 'kind': 'fleet', 'program': s['program'], 'checked': s['counts']['checked'], 'refuted': s['counts']['refuted']})
outside = {-1: collections.Counter(), 1: collections.Counter()}
cbs = [cb for f in ('contributors.json', 'contributors_base.json') if os.path.exists(os.path.join(D, f))
       for cb in json.load(open(os.path.join(D, f)))['contributors']]   # v2's live list, and its frozen base (before Dec 7)
for cb in cbs:
    for l in cb['lemmas']:
        i = byId.get(l['id'])
        if i is not None and i not in twins and side[i] in (-1, 1): outside[side[i]][cb.get('github') or cb.get('first_hub') or '?'] += 1
players = {}
for s in (-1, 1):
    f = sorted(fleet[s], key=lambda x: -x['checked'])[:3]
    # Outside contributors stay unnamed in anything we publish (studio privacy rule, Dec 18)
    o = [{'name': f'Outside prover {k}', 'kind': 'outside', 'checked': n} for k, (g, n) in enumerate(outside[s].most_common(2), 1)]
    players[str(s)] = f + o
d['players'] = players
d['poll'] = {'source': 'William Gasarch, "The Third P =? NP Poll", SIGACT News 50(1), March 2019',
             'url': 'https://www.cs.umd.edu/users/gasarch/papers/poll3.pdf', 'respondents': 124,
             'neq': 109, 'eq': 15, 'experts_neq_pct': 99, 'masses_neq_pct': 87}
# lemma stories: compact fields from the full records fetch_side.py keeps (side lemmas, the library and meta-complexity
# lemmas a side rests on, plan lemmas), in minutes from the record's start. The page writes each story from these and the row.
#   p: proposed (min) · o: 1 if an outside contributor proved it · by: proposing fleet seat · a: attempts [start, end, by, outcome]
#   r: who settled it [name, kind] · x: counterexample (when not its negation) · c: citation
from datetime import datetime
import re
sp = os.path.join(D, 'side_lemmas.json'); recs = json.load(open(sp)) if os.path.exists(sp) else {}
t0 = datetime.fromisoformat(d['source']['started_at'].replace('Z', '+00:00'))
mins = lambda s: None if not s else round((datetime.fromisoformat(s.replace('Z', '+00:00')) - t0).total_seconds() / 60, 1)
LABEL = re.compile(r'^\s*(?:(?:(?:OPEN|HARD|NEXT)\s+)?(?:TARGET|LINK|GAP|HARD LINK)(?:\s*\([^)]*\))?|NEW STEP[^:]*|OPEN)\s*:\s*')
story = {}
for lid, e in recs.items():
    if lid not in byId or 'tries' not in e: continue
    s = {}
    if e.get('proposed_at'): s['p'] = mins(e['proposed_at'])
    if e.get('by_outside'): s['o'] = 1   # proved by an outside contributor; the handle isn't published
    elif e.get('seat'): s['by'] = e['seat']
    if e.get('tries'): s['a'] = [[mins(a), mins(b), by, oc] for a, b, by, oc in e['tries']]
    if e.get('result_by') and e['result_by'][0]: s['r'] = e['result_by']
    if e.get('cx') and not e['cx'].startswith('Its literal negation'): s['x'] = e['cx']
    elif e.get('cx'): s['n'] = 1                                   # n: refuted by its literal negation
    if e.get('citation'): s['c'] = e['citation']
    story[lid] = s
    if e.get('plain') and lid not in d.setdefault('plain', {}): d['plain'][lid] = e['plain']
    if e.get('title') and lid not in d['titles']: d['titles'][lid] = (LABEL.sub('', e['title']).strip() or e['title'])[:200]
d['story'] = story
# a literal negation the record gives no title for (e.g. a meta-complexity lemma outside the fetched set): name it by what it negates
for v, a_ in d.get('attacks', []):
    lv = idOf(v)
    if a_ >= 0 and story.get(lv, {}).get('n') and idOf(a_) not in d['titles'] and lv in d['titles']:
        d['titles'][idOf(a_)] = f"It is false that: {d['titles'][lv]}"[:200]
print('stories', len(story))
mp = os.path.join(D, 'markets.json')
if os.path.exists(mp): d['markets'] = json.load(open(mp))   # from fetch_markets.py
# the fleet's gut votes (update.sh fetches them; from Dec 1): each vote as [minutes from the record's start, p (gut percent chance
# that P = NP), voter (an index into seats, or null when anonymous), 1 if withheld], oldest first. Reasons are dropped to keep the
# data lean. roles: the seats that hold a fixed advocate role (pnp-eq-strategy-oncall votes 90, pnp-neq-strategy-oncall 1).
gp = os.path.join(D, 'gut_history.json')                     # update.sh's history of every vote seen (the export's file is live)
if not os.path.exists(gp): gp = os.path.join(D, 'gut_votes.json')
if os.path.exists(gp):
    g = json.load(open(gp)); seats_g, roles = [], {}
    def key(v):
        s_ = v.get('seat')
        if not s_: return None
        if s_ not in seats_g: seats_g.append(s_)
        k = seats_g.index(s_)
        if v.get('role'): roles[str(k)] = v['role']
        return k
    votes = sorted(([mins(v['at']), v['p'], key(v), 1 if v.get('withheld') else 0] for v in g.get('votes', []) if v.get('at') and v.get('p') is not None), key=lambda x: x[0])
    d['gut'] = {'flip_at': mins(g.get('flip_at')), 'seats': seats_g, 'roles': roles, 'votes': votes}
    print('gut votes', len(votes), 'seats', len(seats_g), 'advocates', len(roles))
json.dump(d, open(OUT, 'w'), separators=(',', ':'), ensure_ascii=False)
print('players', json.dumps(players)[:600]); print('bytes', os.path.getsize(OUT))
