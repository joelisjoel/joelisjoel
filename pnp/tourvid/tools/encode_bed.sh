#!/usr/bin/env bash
# Mix and encode one video by the house rule for the music under the voice (audio style 20261227a, the mix of video kit
# 20261230a's tools/encode.sh; Joel's OK, Dec 29): the score quieter (x0.36) and evened out, a gentle 2:1 duck that lets go
# over 1 s, one fixed gain to -14 LUFS between the stings and a true-peak limiter, so the music doesn't swell when the voice
# pauses. tools/bedcheck.py prints the four measures. As in encode_house.sh, the end card is rendered here (timing.json
# "hold") and the score is the series' own, "Seven Eighths" (cue pnp_tug), made 21 s longer at a bar line.
# If a measure misses: MEQ=-3.5 lifts the line starts, DUCK_RATIO=1.85 lowers the swell (d0111, d0112).
# Run from pnp/tourvid: V=v0 SCORE=score_78.flac STINGS=<dir with sting_pnp.flac, sting_pnp_open.flac> bash tools/encode_bed.sh
set -euo pipefail
cd "$(dirname "$0")/../${V:?V=vN}"
FF=${FFMPEG:-$(command -v ffmpeg || python3 -c 'import imageio_ffmpeg as f; print(f.get_ffmpeg_exe())')}
OUT=${1:-out/pnp-tour-${V#v}.mp4}; mkdir -p out
# Size: the site has a hard limit, so since Dec 31 a video is encoded slower and a little tighter: about 40% smaller at the same
# 1080p, and frames that look the same (VMAF 94.7 on the Jan 2 daily). Before that: PRESET=slow CRF=22 AB=256k.
PRESET=${PRESET:-veryslow} CRF=${CRF:-25} AB=${AB:-128k}
: "${SCORE:?SCORE=score_78.flac}" "${STINGS:?STINGS=dir}"
read -r END TOTAL LAST < <(python3 -c '
import json; T=json.load(open("timing.json")); L=[l for c in T["chapters"] for l in c["lines"] if l["text"]]
assert L[0]["start"]>=4.99 and T["hold"]>=5.99, "the stings need a 5 s silent open and a 6 s end card"
print(T["total"]+T["hold"], T["total"], round(L[-1]["start"]+0.08+L[-1]["speech"],3))')
lufs() { "$FF" -hide_banner -nostats -i "$1" -af aformat=channel_layouts=stereo,ebur128 -f null - 2>&1 | awk '/Integrated loudness:/{f=1} f && /I:/{print $2; exit}' || true; }
VG=$(python3 -c "print(round(-26.8-($(lufs audio/vo_track.wav)),2))"); MG=$(python3 -c "print(round(-24-($(lufs "$SCORE")),2))")
echo "$V: ${END} s, voice ${VG} dB, score ${MG} dB"
# The score: its first section is a 12-bar cycle from 4.5 s (7/8 bars of 1.75 s), so bars 1-12 play twice: 0-25.5 s, then
# again from 4.5 s. The join is 20 ms before the bar line, under the figure's last note.
DUCK="[1:a]asplit=2[s1][s2];[s1]atrim=0:25.5,asetpts=PTS-STARTPTS[a1];[s2]atrim=start=4.48,asetpts=PTS-STARTPTS[a2];
[a1][a2]acrossfade=d=0.02:c1=tri:c2=tri,atrim=0:${END},aformat=channel_layouts=stereo,volume=${MG}dB,volume=0.36,equalizer=f=3200:t=q:w=0.8:g=${MEQ:--2.5},acompressor=threshold=0.025:ratio=4:attack=300:release=1500:knee=6[m];
[0:a]aformat=channel_layouts=stereo,volume=${VG}dB,apad=whole_dur=${END},asplit=2[vo][sc];[sc]atrim=start=0.18,asetpts=PTS-STARTPTS,apad[sck];
[m][sck]sidechaincompress=threshold=0.017:ratio=${DUCK_RATIO:-2}:attack=25:release=1000:knee=4:makeup=1[md]"
PRE="$DUCK;[vo][md]amix=inputs=2:normalize=0:duration=shortest"
CLOSE=$(python3 -c "print(round($END-6,3))"); FADE=$(python3 -c "print(round(min(max($LAST+0.05,$TOTAL-1.0),$TOTAL-0.05),3))")
TPL() { echo "aresample=192000,alimiter=limit=$(python3 -c "print(round(10 ** ($1 / 20), 5))"):attack=5:release=50:level=disabled:latency=1,aresample=48000"; }
level() { "$FF" -hide_banner -nostats -i audio/vo_track.wav -i "$SCORE" -filter_complex "$PRE,volume=${1}dB,$(TPL "$2"),atrim=start=5:end=$CLOSE,asetpts=PTS-STARTPTS,ebur128[o]" -map "[o]" -f null - 2>&1 | awk '/Integrated loudness:/{f=1} f && /I:/{print $2; exit}'; }
CEIL=-2.5
for TRY in 1 2 3; do
  G=0; for PASS in 1 2 3; do I=$(level "$G" "$CEIL"); G=$(python3 -c "print(round($G-14-($I),2))"); done
  "$FF" -hide_banner -loglevel error -y -i audio/vo_track.wav -i "$SCORE" -i "$STINGS/sting_pnp_open.flac" -i "$STINGS/sting_pnp.flac" -filter_complex "
$PRE,volume=${G}dB,$(TPL "$CEIL"),afade=t=in:st=4.5:d=0.5,afade=t=out:st=$FADE:d=$(python3 -c "print(round($TOTAL-$FADE,3))")[n];
[2:a]aformat=sample_rates=48000:channel_layouts=stereo[so];
[3:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay=delays=$(python3 -c "print(round(($END-6)*48000))")S:all=1[sc2];
[n][so][sc2]amix=inputs=3:normalize=0:duration=longest,atrim=0:${END}[out]" -map "[out]" -ar 48000 audio/mix.wav
  "$FF" -hide_banner -loglevel error -y -i audio/mix.wav -c:a aac -b:a "$AB" -aac_pns 0 -ar 48000 out/.peak.m4a
  PEAK=$("$FF" -hide_banner -nostats -i out/.peak.m4a -af ebur128=peak=true -f null - 2>&1 | awk '/True peak:/{f=1} f && /Peak:/{print $2; exit}'); rm -f out/.peak.m4a
  echo "gain $G dB, ceiling $CEIL, AAC peak $PEAK dBTP"
  python3 -c "import sys; sys.exit(0 if $PEAK+0.05<=-2.0 else 1)" && break
  CEIL=$(python3 -c "print(round($CEIL-max($PEAK+0.05+2.0,0)-0.2,2))")
done
"$FF" -hide_banner -loglevel error -y -i audio/vo_track.wav -i "$SCORE" -filter_complex "$DUCK" -map "[vo]" -ar 48000 out/.bed_voice.wav -map "[md]" -ar 48000 out/.bed_score.wav
FFMPEG="$FF" python3 ../tools/bedcheck.py timing.json audio/mix.wav --voice out/.bed_voice.wav --bed out/.bed_score.wav || echo "bed: a measure is outside the rule"
rm -f out/.bed_voice.wav out/.bed_score.wav
[ "${MIX_ONLY:-0}" = 1 ] && { echo "mixed audio/mix.wav"; exit 0; }
"$FF" -hide_banner -loglevel error -y -framerate 30 -i frames/%05d.jpg -i audio/mix.wav \
  -vf "scale=1920:1080:flags=lanczos:in_range=pc:out_range=tv,format=yuv420p" -c:v libx264 -profile:v high -preset "$PRESET" -crf "$CRF" -tune animation -g 300 \
  -c:a aac -b:a "$AB" -aac_pns 0 -ar 48000 -ac 2 -movflags +faststart -map_metadata -1 -shortest "$OUT"
echo "wrote $V/$OUT"
