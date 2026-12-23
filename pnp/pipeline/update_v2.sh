#!/usr/bin/env bash
# Refresh OpenGoat's v2 record (from Dec 7: Equal, Not equal and Truth) into a data dir that build_tug_v2.py and
# build_tug_history.py read: head.json, map.json (the live overview), prog/og-*.json, contributors.json and
# open/og-*.json (the full record of every open or blocked unit of Equal and Not equal, for failed attempts).
# Usage: pipeline/update_v2.sh <data dir>   (keeps the previous head.json as head_prev.json; open/ is a cache:
# a unit's record is fetched again only when its reference changes). One request at a time, with a pause.
# contributors.json holds usernames: it stays in the data dir and is never committed (see strip_handles.py).
set -euo pipefail
D=${1:?data dir}; BASE=https://data.pequalnp.com
mkdir -p "$D"/{prog,open}; cd "$D"
get() { curl -sS -f -m 60 -o "$1" "$BASE/$2"; sleep 0.35; }
[ -f head.json ] && cp head.json head_prev.json
get head.json head.json
file() { python3 -I -c "import json,sys;print(json.load(open('head.json'))['files'].get(sys.argv[1],''))" "$1"; }
for k in map contributors plan_v2 strategy_notes gut_votes news letters; do
  f=$(file $k); [ -n "$f" ] && { get $k.json "$f" || echo "$k: fetch failed, continuing"; }; done
python3 -I -c "import json;[print(p['id'],p['file']) for p in json.load(open('map.json'))['programs'] if p['id'].startswith('og-')]" > prog/list.txt
while read -r id f || [ -n "$id" ]; do get prog/$id.json "$f"; done < prog/list.txt
# open (j, w) and blocked (b) units of Equal and Not equal whose record we don't hold at its current reference
python3 -I - <<'PY'
import json, os
m = json.load(open('map.json')); have = {}
if os.path.exists('open/refs.txt'):
    for line in open('open/refs.txt'):
        k, r = line.split(); have[k] = r
todo = []
for p in m['programs']:
    if p['title'].split(':')[0].strip() not in ('Equal', 'Not equal'): continue
    nodes = json.load(open(f"prog/{p['id']}.json"))['nodes']
    for uid, n in zip(p['ids'], nodes):
        if n[1] in 'jwb' and not (have.get(uid) == n[3] and os.path.exists(f'open/{uid}.json')): todo.append(f'{uid} {n[3]}')
open('open/todo.txt', 'w').write('\n'.join(todo) + ('\n' if todo else ''))
print('open records to fetch:', len(todo))
PY
while read -r id ref || [ -n "$id" ]; do
  [ -n "$id" ] || continue
  if curl -sS -f -m 30 -o "open/$id.json" "$BASE/data/lemma/$id.$ref.json"; then
    grep -v "^$id " open/refs.txt 2>/dev/null > open/refs.tmp || true; echo "$id $ref" >> open/refs.tmp; mv open/refs.tmp open/refs.txt
  else rm -f "open/$id.json"; echo "fail $id"; fi
  sleep 0.35
done < open/todo.txt
echo "record of $(python3 -I -c "import json;print(json.load(open('head.json'))['generated_at'])"); open records held: $(ls open/og-*.json 2>/dev/null | wc -l)"
