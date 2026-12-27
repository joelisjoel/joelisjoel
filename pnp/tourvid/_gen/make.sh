#!/bin/bash
# Render, encode and check one video, then make the phone copy. Run from pnp/tourvid: V=v1 PHONE=<dir> ./_gen/make.sh
set -euo pipefail
: "${V:?V=vN}"; N=${V#v}; W=${WORKERS:-2}
FF=$(python3 -c 'import imageio_ffmpeg as f; print(f.get_ffmpeg_exe())')
node tools/render.mjs --workers "$W" > "$V/out/render.log" 2>&1
SCORE="${SCORE:?SCORE=score_78.flac}" STINGS="${STINGS:?STINGS=dir with the P vs NP stings}" bash tools/encode_house.sh "out/pnp-tour-$N.mp4"
OUT="$V/out/pnp-tour-$N.mp4"
echo "== $V checks"
"$FF" -hide_banner -nostats -i "$OUT" -vf blackdetect=d=0.2:pix_th=0.02 -an -f null - 2>&1 | grep -o 'black_start.*' || echo "no black stretches"
"$FF" -hide_banner -nostats -i "$OUT" -af ebur128 -vn -f null - 2>&1 | grep -A1 'Integrated loudness' | tail -1
{ "$FF" -hide_banner -i "$OUT" 2>&1 || true; } | grep -o 'Duration: [0-9:.]*'
if [ -n "${PHONE:-}" ]; then
  "$FF" -hide_banner -loglevel error -y -i "$OUT" -vf scale=1280:720 -c:v libx264 -preset slow -crf 23 -c:a aac -b:a 160k -movflags +faststart -map_metadata -1 "$PHONE/pnp-tour-$N-phone.mp4"
  ls -la "$PHONE/pnp-tour-$N-phone.mp4"
fi
echo "== $V made"
