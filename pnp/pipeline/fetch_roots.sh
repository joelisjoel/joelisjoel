#!/usr/bin/env bash
# The tour's lines need a title for each line's root (build_tour_data.py: a unit nothing else rests on, with at least
# MIN_LINE units beneath it). Open and blocked roots come with update_v2.sh's open/ records; a root that is proved,
# refuted or withdrawn may have no title in contributors.json, so its record is fetched into roots/ here.
# Usage: pipeline/fetch_roots.sh <data dir>   (after update_v2.sh; a cache like open/: a record is fetched again only
# when its reference changes). One request at a time, with a pause.
set -euo pipefail
D=${1:?data dir}; BASE=https://data.pequalnp.com
mkdir -p "$D/roots"; cd "$D"
python3 -I - <<'PY'
import glob, json, os
MIN_LINE = 20  # as in build_tour_data.py
titled = set()
for cb in json.load(open('contributors.json'))['contributors']:  # titles only; names are never read
    for l in cb['lemmas']:
        if l.get('title'): titled.add(l['id'])
for f in glob.glob('open/og-*.json'):
    try: r = json.load(open(f))
    except Exception: continue
    if r.get('title'): titled.add(r['id'])
have = {}
if os.path.exists('roots/refs.txt'):
    for line in open('roots/refs.txt'):
        k, ref = line.split(); have[k] = ref
todo = []
for p in json.load(open('map.json'))['programs']:
    if p['title'].split(':')[0].strip() not in ('Equal', 'Not equal'): continue
    nodes = json.load(open(f"prog/{p['id']}.json"))['nodes']; ids = p['ids']; N = len(nodes)
    deps = [[d - 1 for d in n[2] if isinstance(d, int) and 0 < d <= N] for n in nodes]
    users = [0] * N
    for ds in deps:
        for d in ds: users[d] += 1
    for i in range(N):
        if users[i] or ids[i] in titled: continue
        seen, stack = set(), [i]
        while stack:
            for d in deps[stack.pop()]:
                if d not in seen: seen.add(d); stack.append(d)
        if len(seen) < MIN_LINE: continue
        if not (have.get(ids[i]) == nodes[i][3] and os.path.exists(f'roots/{ids[i]}.json')): todo.append(f'{ids[i]} {nodes[i][3]}')
open('roots/todo.txt', 'w').write('\n'.join(todo) + ('\n' if todo else ''))
print('root records to fetch:', len(todo))
PY
while read -r id ref || [ -n "$id" ]; do
  [ -n "$id" ] || continue
  if curl -sS -f -m 30 -o "roots/$id.json" "$BASE/data/lemma/$id.$ref.json"; then
    grep -v "^$id " roots/refs.txt 2>/dev/null > roots/refs.tmp || true; echo "$id $ref" >> roots/refs.tmp; mv roots/refs.tmp roots/refs.txt
  else rm -f "roots/$id.json"; echo "fail $id"; fi
  sleep 0.35
done < roots/todo.txt
echo "root records held: $(ls roots/og-*.json 2>/dev/null | wc -l)"
