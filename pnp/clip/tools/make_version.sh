#!/usr/bin/env bash
# Build one dated version of the clip from a day's data run.
#   tools/make_version.sh DATE DATA_DIR
# DATA_DIR is a pipeline/update.sh data dir (head.json, head_prev.json, markets.json, out/<page>/data.json).
# Needs versions/DATE/narration.json (lines o1 r1 n1 n3 n2 e1; see the README).
# CLIP_PAGE picks the page the clip is drawn from:
#   game (default, from Nov 28) pages/game.html (v3, live at joelisjoel.org/pnp): 1920x1080 for posting, 1280x720 for the site
#   tug                         pages/tug.html (v2), the square clips up to 2026-11-27b: 1080x1080, 720x720 for the site
# Style: video, voice and audio 20261128a (see ../README.md). The clip runs 45-90 s, end card included: the build stops after the
# voiceover if the narration would run over 90 s, before the long render.
# Writes out/pnp-DATE.mp4 (for posting) and out/site/pnp-DATE.mp4 (for joelisjoel.org), each with a poster beside it
# (<name>-poster.jpg, frame 0, the same size), and keeps timing.json, clip.json and both head files in versions/DATE/ so the
# version can be rebuilt.
set -euo pipefail
cd "$(dirname "$0")/.."
DATE=${1:?date YYYY-MM-DD}; DATA=${2:?data dir}; V=versions/$DATE
[ -f "$V/narration.json" ] || { echo "write $V/narration.json first" >&2; exit 1; }
FF=${FFMPEG:-$(python3 -c 'import imageio_ffmpeg as f; print(f.get_ffmpeg_exe())' 2>/dev/null || echo ffmpeg)}
PAGE=${CLIP_PAGE:-game}
case "$PAGE" in
  game) BUILD=tools/build_clip_v3.py; SIZE=1920x1080; SITE=1280:720 ;;
  tug)  BUILD=tools/build_clip.py;    SIZE=1080x1080; SITE=720:720 ;;
  *) echo "CLIP_PAGE is game or tug" >&2; exit 1 ;;
esac
cp "$DATA/out/$PAGE/data.json" data.json
python3 "$BUILD" "../pages/$PAGE.html" clip.html
cp "$V/narration.json" narration.json
python3 tools/tts.py
# the narrator Medi (style/voice/20261128b, pinned in tools/voice/): style each raw Kokoro line, no other voice effects later
rm -rf audio/vo_medi
node tools/voice/apply.mjs tools/voice/medi.json audio/vo_medi $(python3 -c "import json; print(' '.join('audio/vo/%s.wav' % l['id'] for c in json.load(open('timing.json'))['chapters'] for l in c['lines'] if l.get('speech', 1)))")
# the length: 45-90 s with the end card (style/video/20261128a, viz clip)
python3 - <<'EOF'
import json, sys
t = json.load(open("timing.json")); total = t["total"] + t.get("hold", 0)
lines = ", ".join(f'{l["id"]} {l["dur"]:.1f}' for c in t["chapters"] for l in c["lines"])
if total > 90:
    sys.exit(f"STOP: the clip would run {total:.1f} s (lines {lines}, end card {t.get('hold', 0):.0f}); the cap is 90 s. "
             "Use one spotlight, drop the markets or X line, or tighten the longest lines (about 25 words is 9 s), then run again.")
if total < 45: print(f"WARNING: the clip runs {total:.1f} s, under the style's 45 s", file=sys.stderr)
print(f"length {total:.1f} s (lines {lines}, end card {t.get('hold', 0):.0f})")
EOF
python3 tools/music.py
rm -f posts.json markets_prev.json; [ -f "$V/posts.json" ] && cp "$V/posts.json" posts.json
# market prices at the last post: the newest earlier version's markets.json (PREV_MARKETS overrides)
if [ -n "${PREV_MARKETS:-}" ]; then cp "$PREV_MARKETS" markets_prev.json
else for pv in $(ls -d versions/*/ | sort -r); do pv=${pv%/}
  # only daily versions (YYYY-MM-DD); test cuts such as 2026-12-01b are skipped
  [[ "$(basename "$pv")" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}$ ]] || continue
  if [[ "$pv" < "$V" && -f "$pv/markets.json" ]]; then cp "$pv/markets.json" markets_prev.json; break; fi; done; fi
python3 tools/clip_text.py "$DATA/head.json" "$DATA/head_prev.json" data.json "$DATA/markets.json" "$DATA/news.json"
rm -rf frames && node tools/render_clip.mjs --size=$SIZE
mkdir -p out/site
SIZE=$SIZE bash tools/encode_vo.sh "out/pnp-$DATE.mp4"
"$FF" -hide_banner -loglevel error -y -i "out/pnp-$DATE.mp4" -vf "scale=$SITE:flags=lanczos" \
  -c:v libx264 -profile:v high -preset slow -crf 30 -pix_fmt yuv420p -c:a copy -movflags +faststart "out/site/pnp-$DATE.mp4"
# posters: frame 0 (the thumbnail, with its caption up) at each video's size
"$FF" -hide_banner -loglevel error -y -i frames/00000.jpg -vf "scale=${SIZE/x/:}:flags=lanczos" -q:v 2 "out/pnp-$DATE-poster.jpg"
"$FF" -hide_banner -loglevel error -y -i frames/00000.jpg -vf "scale=$SITE:flags=lanczos" -q:v 3 "out/site/pnp-$DATE-poster.jpg"
cp timing.json clip.json "$V/"; cp "$DATA/markets.json" "$V/markets.json" 2>/dev/null || true; cp "$DATA/gut_votes.json" "$V/gut_votes.json" 2>/dev/null || true; python3 ../pipeline/strip_handles.py "$DATA/head.json" "$V/head.json"; python3 ../pipeline/strip_handles.py "$DATA/head_prev.json" "$V/head_prev.json"   # kept without usernames
# checks: black frames, length, loudness (-14 LUFS integrated, true peak under -1 dBTP), 48 kHz stereo AAC
"$FF" -hide_banner -nostats -i "out/pnp-$DATE.mp4" -vf blackdetect=d=0.2:pix_th=0.02 -af ebur128=peak=true -f null - 2>&1 | grep -E "blackdetect|^ +(I|Peak):" || true
"$FF" -hide_banner -i "out/pnp-$DATE.mp4" 2>&1 | grep -E "Duration|Audio:" || true
ls -la "out/pnp-$DATE.mp4" "out/pnp-$DATE-poster.jpg" "out/site/pnp-$DATE.mp4" "out/site/pnp-$DATE-poster.jpg"
