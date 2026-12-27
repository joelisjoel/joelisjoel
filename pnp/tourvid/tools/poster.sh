#!/bin/bash
# Each video's still picture: the end of one telling line, without its caption -> v<n>/out/pnp-tour-<n>-poster.jpg (1280x720).
# Run from pnp/tourvid: ./tools/poster.sh v0 v1 ...
set -euo pipefail
declare -A AT=([v0]=c5 [v1]=b6 [v2]=c2 [v3]=d3 [v4]=d1 [v5]=d2 [v6]=b6)
FF=$(command -v ffmpeg || python3 -c 'import imageio_ffmpeg as f; print(f.get_ffmpeg_exe())')
for v in "$@"; do
  n=$(python3 -c "
import json;l=[l for c in json.load(open('$v/timing.json'))['chapters'] for l in c['lines'] if l['id']=='${AT[$v]}'][0];print(round((l['start']+l['dur']-0.12)*30))")
  V=$v node tools/render.mjs --workers 1 --from "$n" --to $((n+1)) --captions 0 --force --out out/poster >/dev/null
  mkdir -p "$v/out"
  "$FF" -hide_banner -loglevel error -y -i "$v/out/poster/$(printf %05d "$n").jpg" -vf scale=1280:720:flags=lanczos -q:v 3 -map_metadata -1 "$v/out/pnp-tour-${v#v}-poster.jpg"
  rm -r "$v/out/poster"
done
