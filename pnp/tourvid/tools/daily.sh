#!/usr/bin/env bash
# One daily video from its script to the finished file: ./tools/daily.sh d1229 [voice|render|all]. Run from pnp/tourvid with
# SCORE=<score_78.flac> STINGS=<folder with the P vs NP stings>. Needs data/<day>.json first (each day's script says what makes it).
# TRIAL=1 renders a draft early, to look at and check; the site step still refuses it, and the data is built again once the day has closed.
# -> <day>/out/pnp-2026-12-29.mp4 and -poster.jpg (frame one, which is the title card)
set -euo pipefail
v=$1; what=${2:-all}; day=$(python3 -c "import json;print(json.load(open('$v/overlays.json'))['date'])" 2>/dev/null || true)
FF=$(command -v ffmpeg || python3 -c 'import imageio_ffmpeg as f; print(f.get_ffmpeg_exe())')
if [ "$what" != render ]; then python3 _gen/daily.py "$v"; VIDEOS=$v ./_gen/voice_all.sh; day=$(python3 -c "import json;print(json.load(open('$v/overlays.json'))['date'])"); python3 _gen/daily.py "$v" sources; fi
[ "$what" = voice ] && exit 0
[ "${TRIAL:-}" = 1 ] || python3 -c "import json,sys;sys.exit('STOP: data/$v.json is a draft, the day is not closed' if json.load(open('data/$v.json')).get('draft') else 0)"
N=$(python3 -c "import json;t=json.load(open('$v/timing.json'));print(round((t['total']+t['hold'])*30))")
rm -rf "$v/frames"; V=$v node tools/render.mjs --workers "${WORKERS:-4}" --force | tail -1
[ "$(ls "$v/frames" | wc -l)" = "$N" ] || { echo "STOP: $(ls "$v/frames" | wc -l) frames, not $N"; exit 1; }
V=$v python3 tools/vo_track.py; V=$v bash tools/encode_bed.sh "out/pnp-$day.mp4"
V=$v node tools/render.mjs --workers 1 --from 0 --to 1 --captions 0 --force --out out/poster >/dev/null
"$FF" -hide_banner -loglevel error -y -i "$v/out/poster/00000.jpg" -vf scale=1280:720:flags=lanczos -q:v 3 -map_metadata -1 "$v/out/pnp-$day-poster.jpg"; rm -r "$v/out/poster"
echo "DONE $v/out/pnp-$day.mp4"
