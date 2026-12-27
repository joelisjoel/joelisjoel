# The guided tour's data: OpenGoat v2's two attacks (Equal, Not equal) read as LINES OF ARGUMENT, so the tour can show
# how each side argues, how its attempts die, and which lines carry the most checked work.
#   line      a unit nothing else rests on (a root of its side's tree) with at least MIN_LINE units beneath it. The
#             fleet writes these as directions: "LINE-E09 PERMANENT-AS-DETERMINANT (direction): ..." on Equal,
#             "Direction: matrix rigidity. ..." or a route map on Not equal. A line's WORK is every unit it rests on,
#             at any depth (a unit can serve several lines, so lines overlap).
#   counts    per line and per side, by OpenGoat's status: proved (c), open (j conjecture, w in work), parked (b),
#             refuted (r: shown false), withdrawn (x: dropped). A refutation is a counterexample found; a withdrawal is
#             an attempt given up. How each side's attempts end is one difference between the two styles of argument.
#   family    each line's family of technique, from words in its statement (FAMILIES below, first match wins), so the
#             fleet's lines can sit beside the outside world's programs (circuit lower bounds, proof complexity, ...).
#   momentum  units under the line changed in the last MOMENTUM_H hours before the record's newest change.
#   rungs     Not equal only: each line placed on the circuit ladder (RUNGS below, matched on the first 220 characters
#             of its statement before its Known:/Barrier: notes, first match wins), or beside it (monotone, algebraic, proof complexity, meta-complexity,
#             the barriers as theorems, other models). A rung's work is the union of the units under its lines, so a
#             unit is counted once per rung (it may still sit on two rungs).
#   champions The lines experts take most seriously (tour chapter 5, CHAMPS below), each matched to the fleet's lines:
#             Williams' method by name (algorithmic method, NEXP); meta-complexity, algebraic circuits and proof complexity by their
#             rung; direct circuit and formula bounds = the ladder's rungs and monotone circuits, less Williams' lines;
#             GCT by name; Equal's faster algorithms = the lines that aim at all of NP (reach 'all'); Equal's "exists but
#             unknown" = Levin's search, nonconstructive proofs, graph minors. Units counted once per champion.
#   breakthrough, status, latest_news   the export's breakthrough flag, its latest status headline (with the seat,
#             a role) and its three latest P vs NP news items, for the tour's watch list (chapter 6).
#   news      OpenGoat's own news items the tour quotes, picked by id per chapter (NEWS_PICKS), title and dek as published.
#   reach     Equal lines only, written for the tour in tour/lines.json: how far success would go. 'all' aims at every
#             input of an NP-complete problem (would settle it), 'short' would fall short of P = NP, 'special' covers
#             special cases only, 'walls' maps a barrier or builds a tool. With 'why' (one line) and 'src' (its source).
#   history   with the data dir's tug_hist.json (build_tug_history.py, same record): each side's pull every hour since the
#             split, replayed from the record's timestamps (the replay's last pull can differ from tug_v2's by under 1%), and
#             the three phases chapter 0 replays: EVEN, the days the lead kept changing hands (from when both sides first
#             pull 10 or more until either first pulls three times the other's); BLOOM, from then until the ratio settles (Not equal's peak multiple, and how many
#             open steps it gained in the hour-block before its peak); STILL, from the first hour after which the ratio
#             stays within 1% of today's.
#   strands   with tug_v2.json: what each side's pull is made of. Each line's pull is the strength of the field and parked
#             units in its work (the root included), from tug_v2's rows; LEAD is the line with the most. Its share is of
#             the side's summed rows. CUTS: the lead line's "certified cut" pieces (titles "piece k of n of a certified
#             cut (depth d)": a task cut into narrower statements, each checked on its own; the task rests on its pieces,
#             and a piece can be cut again, one level deeper), counted by level and status, and how many tasks were cut
#             (distinct units in the line that rest on a piece).
# Nothing here is a probability or evidence for either answer: a count of checked steps measures work, not nearness.
# Usage: build_tour_data.py <og data dir: map.json, prog/og-*.json, contributors.json, open/og-*.json> <out.json> [tug_v2.json]
# With tug_v2.json (build_tug_v2.py on the same data dir), each side also gets its pull and its tug zones.
import glob, json, os, re, sys
from collections import Counter
from datetime import datetime, timezone
D, OUT = sys.argv[1:3]
TUG = sys.argv[3] if len(sys.argv) > 3 else None
J = lambda *p: json.load(open(os.path.join(D, *p)))
MIN_LINE, MOMENTUM_H, TOP = 20, 48, 14
FAMILIES = [  # (key, label, pattern)
    ('alg', 'Algebraic: permanent, determinant, rank, rigidity',
     r'permanent|determinant|\bVNP\b|\bVP\b|\bGCT\b|geometric complexity|rigidit|matrix rank|tensor|matchgate|Pfaffian|polynomial identit'),
    ('pcx', 'Proof complexity: how long proofs must be',
     r'proof complexity|proof system|Frege|resolution|refutation|sum-of-squares|sum of squares|Sherali|Nullstellensatz|Positivstellensatz|coNP'),
    ('cir', 'Circuit lower bounds: AC0, ACC0, TC0, formulas, depth',
     r'circuit|\bACC|\bAC0|AC\^0|\bTC0|TC\^0|\bNC1|formula|depth|Karchmer|Williams|P/?poly|PPoly|gate'),
    ('com', 'Communication and rectangles',
     r'communicat|rectangle|cover|log-?rank|partition|fooling'),
    ('met', 'Meta-complexity: MCSP, Kolmogorov, magnification',
     r'MCSP|Kolmogorov|meta-?complex|magnif|minimum circuit size'),
    ('bar', 'Barriers: relativization, natural proofs, algebrization',
     r'relativi|natural proof|algebriz|barrier|Baker-Gill'),
    ('sat', 'Fast methods: SAT, colouring, search, linear programs',
     r'\bSAT\b|3-?SAT|colou?ring|search|linear program|integer program|LP\b|hierarchy|sum-check|learn|algorithm|solver|typical|polynomial[- ]time'),
    ('str', 'Structure: reductions, sparse sets, hypotheses',
     r'reduc|sparse|Mahaney|Ladner|ETH|exponential time|one-way|OWF|crypt|complete'),
]
RUNGS = [  # (key, pattern); order matters
    ('other', r'numbers on foreheads'),  # multiparty communication: a model of its own
    ('bar', r'[Rr]elativi|[Nn]atural proof|[Aa]lgebriz|[Dd]iagonaliz|barrier|Baker'),
    ('mono', r'monotone (depth|circuit|clique|line)|MONO-|clique floor|sunflower|SUNFLOWER|Tardos'),
    ('pcx', r'proof complexity|proof system|Frege|resolution|cutting planes|Nullstellensatz|polynomial calculus|bounded arithmetic|weak arithmetic'),
    ('meta', r'MCSP|minimum circuit size|magnif|Kolmogorov|OWF|one-way'),
    ('alg', r'permanent|VNP|\bVP\b|arithmetic circuit|rigid|RIGID|tensor|TENSOR|determinant'),
    ('ac0p', r'MOD ?3|Smolensky|SMOLENSKY|AC0\['),
    ('acc', r'\bACC|Williams algorithmic|algorithmic method'),
    ('ac0', r'\bAC0|constant depth|depth three|switching lemma|Sipser|depth hierarchy'),
    ('tc0', r'threshold circuit|\bTC0|majority gate'),
    ('nc1', r'formula|Karchmer|KRW|\bKW\b|-KW\b|Khrapchenko|shrinkage|\bNC1'),
    ('ppoly', r'P/?poly|PPoly|PPOLY|gate elimination|B2 circuit|two-input gates|Kannan|KANNAN|Karp-?Lipton|KARP-LIPTON|every fixed polynomial|GATE-FLOOR|NEXP'),
]
NEWS_PICKS = {'neq': ['A-423', 'A-425', 'A-407'],  # the ladder: formula size (Dec 21, two), the 2004 permanent argument (Dec 18)
              'eq': ['A-440', 'A-433', 'A-415', 'A-404'],  # Equal: permanent as determinants, matchgates, the hunt, a counterexample
              'styles': ['A-404', 'A-423']}  # the styles, in this order: an Equal shortcut killed by one graph; a ceiling on a Not equal method

HEAD = lambda t: re.split(r'\b(?:Barrier|Known|Best known|Different now):', t)[0][:260]
WILL = lambda L: bool(re.search(r'Williams algorithmic|[Aa]lgorithmic method|NEXP', HEAD(L['title'])))
CHAMPS = [  # (key, side, test on a line); order = the tour's order
    ('williams', 'ne', WILL),
    ('meta', 'ne', lambda L: L['rung'] == 'meta' and not WILL(L)),
    ('gct', 'ne', lambda L: bool(re.search(r'GCT|[Gg]eometric complexity|orbit closure|[Oo]ccurrence obstruction|plethysm', HEAD(L['title'])))),
    ('alg', 'ne', lambda L: L['rung'] == 'alg' and not WILL(L)),
    ('pcx', 'ne', lambda L: L['rung'] == 'pcx'),
    ('direct', 'ne', lambda L: L['rung'] in ('ppoly', 'nc1', 'tc0', 'acc', 'ac0p', 'ac0', 'mono') and not WILL(L)),
    ('fastalg', 'eq', lambda L: L.get('reach') == 'all'),
    ('exist', 'eq', lambda L: bool(re.search(r'Levin|universal search|[Nn]onconstructive|[Gg]raph minor', HEAD(L['title'])))),
]

def rung(t):
    head = re.split(r'\b(?:Barrier|Known|Best known|Different now):', t)[0][:220]  # the line's own aim, not its notes
    for k, pat in RUNGS:
        if re.search(pat, head): return k
    return 'other'

titles = {}
for cb in J('contributors.json')['contributors']:  # titles only; contributors' names are never read or written here
    for l in cb['lemmas']:
        if l.get('title'): titles[l['id']] = l['title']
for f in glob.glob(os.path.join(D, 'open', 'og-*.json')) + glob.glob(os.path.join(D, 'roots', 'og-*.json')):
    try: r = json.load(open(f))
    except Exception: continue
    if r.get('title'): titles[r['id']] = r['title']
OPEN, ST = 'jw', {'c': 'proved', 'j': 'open', 'w': 'open', 'b': 'parked', 'r': 'refuted', 'x': 'withdrawn'}
SIDE = {'Equal': 'eq', 'Not equal': 'ne'}

def name_of(t):
    """A short name for a line, from the fleet's own words."""
    m = re.match(r'\s*LINE-E\d+\w*\s+([A-Z][A-Z0-9-]+)', t)
    if m: return m.group(1).replace('-', ' ').capitalize()
    m = re.match(r'\s*Direction:\s*([^.:(]+)', t)
    if m: return m.group(1).strip().rstrip(',').capitalize()
    m = re.match(r'\s*([A-Z][A-Z0-9]+(?:-[A-Z0-9]+)+)\b', t)
    if m: return m.group(1).replace('-', ' ').capitalize()
    m = re.match(r'\s*ROUTE MAP to ([^,:]+)', t)
    if m: return 'Route map to ' + m.group(1).strip()
    return re.split(r'[:;.(]', t.strip())[0][:60].strip()

def clause(t, word):
    """The fleet's own 'Known: ...', 'Barrier: ...' or 'Different now: ...' sentence in a line's statement, if any."""
    m = re.search(r'\b' + word + r'\s*:\s*(.+?)(?:\.\s|\.$|$)', t)
    return m.group(1).strip()[:300] if m else ''

# plain names written for the tour (tour/lines.json, keyed by unit id); the fleet's own tag is kept beside them
PLAIN = {k: v for k, v in json.load(open(os.path.join(os.path.dirname(__file__), '..', 'tour', 'lines.json'))).items()
         if not k.startswith('_')}

def family(t):
    for k, _, pat in FAMILIES:
        if re.search(pat, t, re.I): return k
    return 'oth'

m = J('map.json'); res = {'sides': {}, 'families': [{'key': k, 'label': lab} for k, lab, _ in FAMILIES] +
                          [{'key': 'oth', 'label': 'Other'}]}
newest = 0; KEEP = {}
for p in m['programs']:
    side = SIDE.get(p['title'].split(':')[0].strip())
    if not side: continue
    nodes = J('prog', p['id'] + '.json')['nodes']; ids = p['ids']; N = len(nodes)
    deps = [[d - 1 for d in n[2] if isinstance(d, int) and 0 < d <= N] for n in nodes]
    users = [0] * N
    for ds in deps:
        for d in ds: users[d] += 1
    st = [n[1] for n in nodes]; t = [n[4] for n in nodes]; last = max(t); newest = max(newest, last)
    def below(i):
        seen, stack = set(), [i]
        while stack:
            for d in deps[stack.pop()]:
                if d not in seen: seen.add(d); stack.append(d)
        return seen
    lines, under = [], {}
    for i in range(N):
        if users[i]: continue
        b = below(i)
        if len(b) < MIN_LINE: continue
        tt = titles.get(ids[i]) or ''
        c = Counter(ST.get(st[j], 'other') for j in b)
        plain = PLAIN.get(ids[i], {})
        under[ids[i]] = b
        lines.append({'id': ids[i], 'name': plain.get('name') or (name_of(tt) if tt else 'Untitled line'),
                      'tag': name_of(tt) if tt else '', 'try': plain.get('try', ''), 'title': tt[:900],
                      'reach': plain.get('reach', ''), 'why': plain.get('why', ''), 'src': plain.get('src', []),
                      'known': clause(tt, 'Known'), 'barrier': clause(tt, 'Barrier'), 'new': clause(tt, 'Different now'),
                      'status': ST.get(st[i], st[i]), 'family': family(tt), 'rung': rung(tt), 'units': len(b), 'counts': dict(c),
                      'recent': sum(1 for j in b if t[j] > last - MOMENTUM_H * 3600),
                      'last': datetime.fromtimestamp(max(t[j] for j in b | {i}), timezone.utc).isoformat()[:16] + 'Z',
                      'refuted_examples': [titles[ids[j]][:220] for j in sorted(b, key=lambda j: -t[j])
                                           if st[j] == 'r' and titles.get(ids[j])][:3]})
    lines.sort(key=lambda L: -L['counts'].get('proved', 0))
    KEEP[side] = {'ids': ids, 'st': st, 'deps': deps, 'under': under, 'lines': lines}
    cnt = Counter(ST.get(s, 'other') for s in st)
    fam = Counter(); fam_proved = Counter()
    for L in lines: fam[L['family']] += 1; fam_proved[L['family']] += L['counts'].get('proved', 0)
    res['sides'][side] = {'program': p['title'], 'units': N, 'counts': dict(cnt), 'lines_total': len(lines),
                          'lines': lines[:TOP], 'families': {k: {'lines': fam[k], 'proved': fam_proved[k]} for k in fam},
                          'last_change': datetime.fromtimestamp(last, timezone.utc).isoformat()[:16] + 'Z'}
    for key, cs, test in CHAMPS:
        if cs != side: continue
        g = [L for L in lines if test(L)]; u = set().union(*(under[L['id']] for L in g)) if g else set()
        KEEP[side].setdefault('champ', {})[key] = u | {ids.index(L['id']) for L in g}
        ch = {'side': side, 'lines': len(g), 'units': len(u), 'counts': dict(Counter(ST.get(st[j], 'other') for j in u)),
              'top': [{'name': L['name'], 'units': L['units'], 'proved': L['counts'].get('proved', 0), 'open': L['counts'].get('open', 0)}
                      for L in sorted(g, key=lambda L: -L['units'])[:3]]}
        res.setdefault('champions', {})[key] = ch
    # the side's work outside the champion lines, each step once (a step can sit under two lines)
    allc = set().union(*KEEP[side].get('champ', {}).values())
    res['sides'][side]['beyond_champions'] = {'lines': len(lines) - sum(1 for L in lines if any(cs == side and test(L) for _, cs, test in CHAMPS)),
                                              'proved': cnt['proved'] - sum(1 for j in allc if st[j] in ST and ST[st[j]] == 'proved')}
    if side == 'eq':  # the permanent as a determinant: the Equal side's answer to the algebraic line, in the other direction
        g = [L for L in lines if re.search(r'[Pp]ermanent|PERMANENT', HEAD(L['title']))]
        res['permanent_eq'] = [{'name': L['name'], 'proved': L['counts'].get('proved', 0), 'refuted': L['counts'].get('refuted', 0)} for L in g]
    if side == 'ne':
        rg = {}
        for L in lines:
            r = rg.setdefault(L['rung'], {'lines': [], 'u': set()}); r['lines'].append(L); r['u'] |= under[L['id']]
        res['sides'][side]['rungs'] = {k: {'lines': len(r['lines']), 'units': len(r['u']),
            'counts': dict(Counter(ST.get(st[j], 'other') for j in r['u'])),
            'top': [{'id': L['id'], 'name': L['name'], 'units': L['units'], 'proved': L['counts'].get('proved', 0),
                     'open': L['counts'].get('open', 0)} for L in sorted(r['lines'], key=lambda L: -L['units'])[:3]]}
            for k, r in rg.items()}
try:
    arts = {a['id']: a for a in J('news.json')['articles']}
    res['news'] = {ch: [{k: arts[i].get(k) for k in ('id', 'title', 'dek', 'published_at')} for i in ids if i in arts]
                   for ch, ids in NEWS_PICKS.items()}
except FileNotFoundError: res['news'] = {}
res['record_last_change'] = datetime.fromtimestamp(newest, timezone.utc).isoformat()[:16] + 'Z'
head = J('head.json'); res['generated_at'] = head['generated_at']
res['breakthrough'] = head.get('breakthrough')  # the export's own flag; None until the fleet claims to settle it
st = head.get('status') or {}; res['status'] = {k: st.get(k) for k in ('at', 'seat', 'headline')}  # a seat is a role, not a person
try: res['latest_news'] = [{k: a.get(k) for k in ('id', 'title', 'published_at')} for a in
                          sorted((a for a in J('news.json')['articles'] if a.get('cause') == 'pnp'), key=lambda a: a['published_at'], reverse=True)[:3]]
except FileNotFoundError: res['latest_news'] = []
res['record'] = {k: head['counters'].get(k) for k in ('lemmas', 'checked', 'refuted')}
if TUG:
    tug = json.load(open(TUG)); assert tug['generated_at'] == res['generated_at'], 'tug_v2.json is from another record'
    res['map'] = tug['map']   # when the map file last changed, and whether it still keeps up with the record (map_state.py)
    for k, s in (('eq', '-1'), ('ne', '1')):
        res['sides'][k]['pull'] = tug['sides'][s]['pull']; res['sides'][k]['zones'] = tug['sides'][s]['count']
CUT = re.compile(r'^piece \d+ of \d+ of a certified cut \(depth (\d+)\)')
if TUG:
    for k, s in (('eq', '-1'), ('ne', '1')):
        ts, K = tug['sides'][s], KEEP[k]; ids, st, deps = K['ids'], K['st'], K['deps']
        FP = (tug['cats'].index('field'), tug['cats'].index('parked')); F0 = tug['cats'].index('field')
        row = dict(zip(ts['ids'], ts['rows']))
        hope = lambda u: row[u][2] / 1000 if u in row and row[u][0] in FP else 0
        total = sum(hope(u) for u in ts['ids'])
        root = {u: i for i, u in enumerate(ids)}
        work = lambda L: K['under'][L['id']] | {root[L['id']]}
        lead = max(K['lines'], key=lambda L: sum(hope(ids[j]) for j in work(L)))
        w = work(lead); lp = sum(hope(ids[j]) for j in w)
        users = {}
        for j in w:
            for d in deps[j]: users.setdefault(d, set()).add(j)
        lv, pieces, cut = Counter(), 0, set()
        for j in w:
            mm = CUT.match(titles.get(ids[j]) or '')
            if not mm: continue
            pieces += 1; lv[int(mm.group(1)), ST.get(st[j], 'other')] += 1; cut |= users.get(j, set())
        levels = [[d, lv[d, 'proved'], lv[d, 'open'], sum(v for (dd, x), v in lv.items() if dd == d and x not in ('proved', 'open'))]
                  for d in sorted({d for d, _ in lv})]
        res['sides'][k]['strands'] = {
            'lead': {'id': lead['id'], 'name': lead['name'], 'try': lead['try'], 'units': len(w), 'pull': round(lp, 1),
                     'share': round(lp / total, 3) if total else 0,
                     'field': sum(1 for j in w if ids[j] != lead['id'] and ids[j] in row and row[ids[j]][0] == F0),   # its steps, as chapters 2 and 3 count them: not the line itself
                     'field_total': ts['count']['field']},
            'cuts': {'pieces': pieces, 'cut': len(cut), 'levels': levels}}
        # how much of the side's pull sits in the lines chapter 5 follows (the champions), each and together
        ch = K.get('champ', {}); allu = set().union(*ch.values()) if ch else set()
        for key, u in ch.items(): res['champions'][key]['pull'] = round(sum(hope(ids[j]) for j in u), 1)
        res['sides'][k]['strands']['champ_share'] = round(sum(hope(ids[j]) for j in allu) / total, 3) if total else 0
        res['sides'][k]['strands']['lead_champ'] = bool(w & allu and sum(hope(ids[j]) for j in w & allu) > lp / 2)
res['champions'] = {k: res.get('champions', {}).get(k, {'side': cs, 'lines': 0, 'units': 0, 'counts': {}, 'top': []}) for k, cs, _ in CHAMPS}
if os.path.exists(os.path.join(D, 'tug_hist.json')):
    th = J('tug_hist.json'); assert abs(th['end'] - datetime.fromisoformat(tug['pull_at'].replace('Z', '+00:00')).timestamp()) < 1, 'tug_hist.json is from another record'
    E, N, K = th['sides']['-1']['pull'], th['sides']['1']['pull'], th['keys']
    FIELD = th['cats'].index('field'); EO, NO = [c[FIELD] for c in th['sides']['-1']['count']], [c[FIELD] for c in th['sides']['1']['count']]
    both = lambda i: min(E[i], N[i]) >= 10                     # both sides under way (the first hours are a few steps each)
    start = next(i for i in range(len(E)) if both(i))
    bloom = next(i for i in range(start, len(E)) if both(i) and max(E[i], N[i]) >= 3 * min(E[i], N[i]))
    led = [1 if N[i] > E[i] else -1 for i in range(start, bloom) if both(i)]; changes = sum(a != b for a, b in zip(led, led[1:]))
    peak = max(range(len(N)), key=lambda i: N[i] / max(E[i], 1))
    r = [N[i] / E[i] if E[i] else 0 for i in range(len(E))]
    still = max(i for i in range(len(r)) if abs(r[i] / r[-1] - 1) > 0.01) + 1
    res['history'] = {'keys': [round(k) for k in K], 'eq': E, 'ne': N,
                      'even': {'from': start, 'to': bloom, 'changes': changes},
                      'bloom': {'from': bloom, 'to': still, 'peak': peak, 'peak_x': round(N[peak] / E[peak], 1),
                                'ne_new_open': NO[peak] - NO[peak - 1] if peak else 0, 'eq_open_from': EO[peak], 'eq_open_to': EO[still]},
                      'still': {'from': still}}
json.dump(res, open(OUT, 'w'), ensure_ascii=False, indent=1)
for k, c in res['champions'].items(): print('  champion', k.ljust(9), c['lines'], 'lines', c['units'], 'units', c['counts'], '|', ', '.join(t['name'][:30] for t in c['top']))
for s, v in res['sides'].items():
    print(s, v['units'], v['counts'], 'lines', v['lines_total'], 'last', v['last_change'])
    if 'strands' in v: print('  strands', v['strands']['lead']['name'][:40], v['strands']['lead']['share'], v['strands']['lead']['field'], 'of', v['strands']['lead']['field_total'], 'field; cuts', v['strands']['cuts'])
    for L in v['lines'][:8]: print('   ', L['family'], L['name'][:40].ljust(40), L['units'], L['counts'], 'recent', L['recent'])
    for k, r in v.get('rungs', {}).items(): print('  rung', k.ljust(6), r['lines'], 'lines', r['units'], 'units', r['counts'], '|', ', '.join(t['name'][:30] for t in r['top']))
