#!/usr/bin/env bash
# Encode frames/ (JPEGs at 2x, the end card already in them) + voiceover + music -> a clip for X: 1920x1080 by default (the v3 clip),
# SIZE=1080x1080 for the square tug-of-war clip.
# Sound follows style/audio/20261128a: the Kokoro voice with a light digital sheen (from video/pi/tools/encode.sh); the music,
# which music.py dips under each line, set 19 dB under the voice while it speaks (tools/mixlevel.py measures it); the mix
# at -14 LUFS integrated with true peak under -1 dBTP (two-pass loudnorm, target -1.5); AAC 48 kHz stereo. Stems stay in audio/.
set -euo pipefail
cd "$(dirname "$0")/.."
FF=${FFMPEG:-$(python3 -c 'import imageio_ffmpeg as f; print(f.get_ffmpeg_exe())' 2>/dev/null || echo ffmpeg)}
OUT=${1:-out/pnp-tug-of-war.mp4}; SIZE=${SIZE:-1920x1080}; UNDER=${MUSIC_UNDER_DB:-19}
mkdir -p out
# 1. the voice stem
"$FF" -hide_banner -loglevel error -y -i audio/vo_track.wav -af "highpass=f=80,equalizer=f=3500:t=q:w=1.2:g=3,
     chorus=0.7:0.85:21|33:0.20|0.16:0.30|0.40:1.1|0.8,
     aecho=0.85:0.6:19|41:0.16|0.08,
     acrusher=bits=11:mode=log:aa=1:mix=0.10,
     aformat=channel_layouts=stereo" -ar 48000 -c:a pcm_f32le audio/vo_fx.wav
# 2. the music under it
G=$(python3 tools/mixlevel.py "$FF" "$UNDER")
"$FF" -hide_banner -loglevel error -y -i audio/vo_fx.wav -i audio/music.wav -filter_complex \
  "[1:a]aformat=channel_layouts=stereo,volume=${G}dB[m];[0:a][m]amix=inputs=2:normalize=0:duration=longest" -ar 48000 -c:a pcm_f32le audio/premix.wav
# 3. loudness: measure, then normalize in one linear step (loudnorm falls back to its limiter only if the peak needs it)
J=$("$FF" -hide_banner -nostats -i audio/premix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
q() { python3 -c "import json,sys; print(json.loads(sys.argv[1])['$1'])" "$J"; }
"$FF" -hide_banner -loglevel error -y -i audio/premix.wav -af \
  "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(q input_i):measured_TP=$(q input_tp):measured_LRA=$(q input_lra):measured_thresh=$(q input_thresh):offset=$(q target_offset):linear=true" \
  -ar 48000 -c:a pcm_f32le audio/mix.wav
# 4. picture and sound: H.264 30 fps yuv420p, AAC 48 kHz stereo, faststart
"$FF" -hide_banner -loglevel error -y -framerate 30 -i frames/%05d.jpg -i audio/mix.wav \
  -vf "scale=${SIZE/x/:}:flags=lanczos:in_range=pc:out_range=tv,format=yuv420p" \
  -c:v libx264 -profile:v high -preset slow -crf 20 -pix_fmt yuv420p -tune animation \
  -c:a aac -b:a 160k -ar 48000 -ac 2 -movflags +faststart -shortest "$OUT"
python3 tools/mixlevel.py "$FF" --check "$G" >/dev/null
echo "wrote $OUT"
