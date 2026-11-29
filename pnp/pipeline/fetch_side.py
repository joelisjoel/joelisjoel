# Fetch full lemma records, gently (about 2 per second), keeping only what the pages need. Fetched: every lemma of the
# side programs; the library and meta-complexity lemmas a side rests on, through any chain; the plan's targets, rungs and
# hard links (all programs); and the lemmas the pages name (the bridge lemma and the library's equivalences).
# A cached record is fetched again when the program file points at a newer record (its `ref` changed).
import json, os, subprocess, sys, time
D = sys.argv[1]
KEYS = {'gct': 'gct', 'circuit_lower_bounds': 'clb', 'proof_complexity': 'pcx', 'p_eq_np_search': 'alg',
        'library': 'lib', 'meta_complexity': 'meta'}
SIDES = ('gct', 'circuit_lower_bounds', 'proof_complexity', 'p_eq_np_search')
NAMED = ['L-meta-16079', 'L-lib-043', 'L-lib-031', 'L-lib-018']   # pages/game.html BRIDGES; SAT ∈ P ⟺ P = NP (README)
out_path = os.path.join(D, 'side_lemmas.json')
out = json.load(open(out_path)) if os.path.exists(out_path) else {}
nodes = {}                                                          # lid -> (record ref, what it rests on, program)
for prog, key in KEYS.items():
    for n in json.load(open(os.path.join(D, 'prog', prog + '.json')))['nodes']:
        nodes[f'L-{key}-{n[0]:03d}'] = (n[3], [d if isinstance(d, str) else f'L-{key}-{d:03d}' for d in n[2]], prog)
want = {lid for lid, (_, _, prog) in nodes.items() if prog in SIDES}
stack = [d for lid in want for d in nodes[lid][1]]
while stack:
    x = stack.pop()
    if x in nodes and x not in want: want.add(x); stack.extend(nodes[x][1])
for pl in json.load(open(os.path.join(D, 'plan.json')))['programs'].values():
    want |= {r.get('lemma_id') for r in pl.get('chain', [])} | {(pl.get('hard_link') or {}).get('lemma_id'), (pl.get('target') or {}).get('lemma_id')}
want |= set(NAMED); want.discard(None)
todo = [(lid, nodes[lid][0]) for lid in sorted(want) if lid in nodes and (out.get(lid, {}).get('ref') != nodes[lid][0] or 'tries' not in out[lid])]
print('to fetch', len(todo), 'of', len(want), flush=True)
for i, (lid, ref) in enumerate(todo):
    url = f'https://data.pequalnp.com/data/lemma/{lid}.{ref}.json'
    for attempt in range(3):
        try:
            r = subprocess.run(['curl', '-sS', '-f', '-m', '30', url], capture_output=True, check=True)
            d = json.loads(r.stdout); break
        except Exception as e:
            d = None; time.sleep(3)
    if d:
        e = out[lid] = {k: d.get(k) for k in ('title', 'kind', 'status', 'layer', 'depends_on', 'used_by', 'proposed_at', 'status_at')}
        e['plain'] = (d.get('plain_statement') or '')[:400]
        e['outside'] = bool(d.get('contributor'))
        at = d.get('attempts') or []
        e['attempts'] = len(at)
        e['died'] = sum(1 for a in at if a.get('outcome') not in ('checked', 'refuted'))
        e['seats'] = len({a.get('by') for a in at})
        e['barrier'] = bool(d.get('barrier'))
        e['cited'] = bool((d.get('known') or {}).get('citation'))
        e['corrections'] = len(d.get('corrections') or [])
        # for the pages' lemma stories: who proposed it, each attempt, who settled it, and how it was refuted
        e['ref'] = ref
        e['seat'] = d.get('seat')
        c = d.get('contributor') or {}
        e['by_outside'] = (c.get('github') or c.get('display_name') or c.get('id')) if isinstance(c, dict) else (str(c) if c else None)
        e['tries'] = [[a.get('when'), a.get('ended_at'), a.get('by'), a.get('outcome')] for a in at][:12]
        rc = (d.get('result') or {}).get('contributor') or {}
        e['result_by'] = [rc.get('display_name') or rc.get('id'), rc.get('kind')] if rc else None
        e['cx'] = ((d.get('counterexample') or {}).get('description') or '')[:240]
        e['citation'] = ((d.get('known') or {}).get('citation') or '')[:200]
    if i % 50 == 0:
        json.dump(out, open(out_path, 'w')); print(i, lid, flush=True)
    time.sleep(0.45)
json.dump(out, open(out_path, 'w')); print('done', len(out), flush=True)
