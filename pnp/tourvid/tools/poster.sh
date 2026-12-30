#!/bin/bash
# Each video's still picture, without a caption -> v<n>/out/pnp-tour-<n>-poster.jpg (1280x720): frame one where the video
# opens on a finished title card (house rule, Dec 27: `first`), else the end of one telling line.
# Run from pnp/tourvid: ./tools/poster.sh v0 v1 ...
set -euo pipefail
declare -A AT=([v0]=first [v0b]=first [v1]=first [v2]=first [v3]=first [v4]=first [v5]=first [v6]=first [v7]=first [v8]=first [v9]=first)
FF=$(command -v ffmpeg || python3 -c 'import imageio_ffmpeg as f; print(f.get_ffmpeg_exe())')
for v in "$@"; do
  n=$(python3 -c "
import json;a='${AT[$v]}'
if a=='first': print(0); raise SystemExit
l=[l for c in json.load(open('$v/timing.json'))['chapters'] for l in c['lines'] if l['id']==a][0];print(round((l['start']+l['dur']-0.12)*30))")
  V=$v node tools/render.mjs --workers 1 --from "$n" --to $((n+1)) --captions 0 --force --out out/poster >/dev/null
  mkdir -p "$v/out"
  "$FF" -hide_banner -loglevel error -y -i "$v/out/poster/$(printf %05d "$n").jpg" -vf scale=1280:720:flags=lanczos -q:v 3 -map_metadata -1 "$v/out/$(case $v in v7) echo pnp-2026-12-28;; v8) echo pnp-2026-12-27;; v9) echo pnp-2026-12-29-tug;; *) echo pnp-tour-${v#v};; esac)-poster.jpg"
  rm -r "$v/out/poster"
done
