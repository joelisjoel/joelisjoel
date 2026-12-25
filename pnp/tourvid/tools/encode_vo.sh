#!/usr/bin/env bash
# Encode frames/ (JPEGs at 2x, the end card already in them) + voiceover + music -> a clip for X: 1920x1080 by default (the v3 clip),
# SIZE=1080x1080 for the square tug-of-war clip.
# Sound follows style/audio/20261128a and voice/20261128b: the voice arrives already styled as Medi (make_version.sh runs
# tools/voice/apply.mjs on each line), so this adds no voice effects, only the stereo format; the music,
# which music.py dips under each line, set 19 dB under the voice while it speaks (tools/mixlevel.py measures it); the mix
# at -14 LUFS integrated with true peak under -1 dBTP (two-pass loudnorm, target -1.5); AAC 48 kHz stereo. Stems stay in audio/.
set -euo pipefail
cd "$(dirname "$0")/../${V:-v0}"   # the video folder: V=v3 bash tools/encode_vo.sh out/x.mp4
FF=${FFMPEG:-$(python3 -c 'import imageio_ffmpeg as f; print(f.get_ffmpeg_exe())' 2>/dev/null || echo ffmpeg)}
OUT=${1:-out/pnp-tug-explainer.mp4}; SIZE=${SIZE:-1920x1080}; UNDER=${MUSIC_UNDER_DB:-19}
mkdir -p out
# 1. the voice stem
"$FF" -hide_banner -loglevel error -y -i audio/vo_track.wav -af "aformat=channel_layouts=stereo" -ar 48000 -c:a pcm_f32le audio/vo_fx.wav
# 2. the music under it (MUSIC=0: the narration alone, for a cut that gets its score later)
#    MUSIC=house: a recorded-instrument score from video/score-lab (SCORE=, default the Seven Eighths stem) mixed as
#    style/audio/20261129a says: voice at -26.8 LUFS, music at -24 LUFS then x0.7, ducked by the voice
#    (sidechaincompress threshold=0.017:ratio=6:attack=25:release=700:knee=4), about 9 LU under her while she speaks.
#    DUCK_LEAD=0.18 lets the duck hear the voice 0.18 s early, so the music is already down as each line starts.
lufs() { "$FF" -hide_banner -nostats -i "$1" -af aformat=channel_layouts=stereo,ebur128 -f null - 2>&1 | grep -A1 'Integrated loudness' | tail -1 | awk '{print $2}'; }
if [ "${MUSIC:-1}" = 0 ]; then
  "$FF" -hide_banner -loglevel error -y -i audio/vo_fx.wav -af "apad=whole_dur=$(python3 -c "import json;t=json.load(open('timing.json'));print(t['total']+t['hold'])")" -c:a pcm_f32le audio/premix.wav
elif [ "${MUSIC}" = house ]; then
  SCORE=${SCORE:-audio/score_78.flac}
  # the score is longer than most of these videos: fade it over the end card's last 3 s
  # (or over the score's own last 3 s, when the video runs longer than the score)
  SDUR=$({ "$FF" -hide_banner -i "$SCORE" 2>&1 || true; } | sed -n 's/.*Duration: \([0-9:.]*\).*/\1/p' | awk -F: '{print $1*3600+$2*60+$3}')
  FADE_AT=$(python3 -c "import json;t=json.load(open('timing.json'));print(max(0,min(t['total']+t['hold'],$SDUR)-3))")
  VG=$(python3 -c "print(f'{-26.8 - ($(lufs audio/vo_fx.wav)):.2f}')"); MG=$(python3 -c "print(f'{-24 - ($(lufs "$SCORE")):.2f}')")
  echo "voice ${VG} dB, music ${MG} dB then x0.7 ($SCORE)"
  "$FF" -hide_banner -loglevel error -y -i audio/vo_fx.wav -i "$SCORE" -filter_complex \
    "[0:a]aformat=channel_layouts=stereo,volume=${VG}dB,asplit=2[vo][sc];[1:a]aformat=channel_layouts=stereo,volume=${MG}dB,volume=0.7,afade=t=out:st=${FADE_AT}:d=3[m];
     [sc]atrim=start=${DUCK_LEAD:-0},asetpts=PTS-STARTPTS,apad[sck];[m][sck]sidechaincompress=threshold=0.017:ratio=6:attack=25:release=700:knee=4:makeup=1[md];
     [vo][md]amix=inputs=2:normalize=0:duration=longest" -ar 48000 -c:a pcm_f32le audio/premix.wav
else
  G=$(python3 tools/mixlevel.py "$FF" "$UNDER")
  "$FF" -hide_banner -loglevel error -y -i audio/vo_fx.wav -i audio/music.wav -filter_complex \
    "[1:a]aformat=channel_layouts=stereo,volume=${G}dB[m];[0:a][m]amix=inputs=2:normalize=0:duration=longest" -ar 48000 -c:a pcm_f32le audio/premix.wav
fi
# 3. loudness: measure, then normalize in one linear step (loudnorm falls back to its limiter only if the peak needs it)
J=$("$FF" -hide_banner -nostats -i audio/premix.wav -af loudnorm=I=${LUFS:--14}:TP=${TP:--1.5}:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
q() { python3 -c "import json,sys; print(json.loads(sys.argv[1])['$1'])" "$J"; }
"$FF" -hide_banner -loglevel error -y -i audio/premix.wav -af \
  "loudnorm=I=${LUFS:--14}:TP=${TP:--1.5}:LRA=11:measured_I=$(q input_i):measured_TP=$(q input_tp):measured_LRA=$(q input_lra):measured_thresh=$(q input_thresh):offset=$(q target_offset):linear=true" \
  -ar 48000 -c:a pcm_f32le audio/mix.wav
# 4. picture and sound: H.264 30 fps yuv420p, AAC 48 kHz stereo, faststart
"$FF" -hide_banner -loglevel error -y -framerate 30 -i frames/%05d.jpg -i audio/mix.wav \
  -vf "scale=${SIZE/x/:}:flags=lanczos:in_range=pc:out_range=tv,format=yuv420p" \
  -c:v libx264 -profile:v high -preset slow -crf 20 -pix_fmt yuv420p -tune animation \
  -c:a aac -b:a ${ABR:-160k} -ar 48000 -ac 2 -movflags +faststart -shortest "$OUT"
[ "${MUSIC:-1}" = 0 ] || [ "${MUSIC:-1}" = house ] || python3 tools/mixlevel.py "$FF" --check "$G" >/dev/null
echo "wrote $OUT"
