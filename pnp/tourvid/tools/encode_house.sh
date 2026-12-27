#!/usr/bin/env bash
# Mix and encode one tour video as the current house video kit says (style/video/20261225d, tools/encode.sh in
# joelisjoel/Saga): voice brought to -26.8 LUFS, the score ducked under it (keyed 0.18 s ahead), two-pass loudness to
# -14 LUFS with the mix under -2.5 dBTP so the AAC file stays under -2.0, and the series' stings at their own level over
# the silent title card and the end card. Differences from the kit: the end card is rendered here (timing.json "hold"),
# and the score is the series' own, "Seven Eighths" (cue pnp_tug), made 21 s longer at a bar line (see below).
# Run from pnp/tourvid: V=v0 SCORE=score_78.flac STINGS=<dir with sting_pnp.flac, sting_pnp_open.flac> bash tools/encode_house.sh
# Gentler music from the cuts of Dec 27 on (chapters 1 to 5): 1.3 dB lower between sentences and about 0.5 dB under the
# voice, so it swells less in the quiet holds, and 2.5 dB softer around 3.2 kHz, where it can sound sharp. Chapters 0, 6 and
# the review were mixed with MVOL=0.7 RATIO=6 MEQ=0.
set -euo pipefail
cd "$(dirname "$0")/../${V:?V=vN}"
FF=${FFMPEG:-$(command -v ffmpeg || python3 -c 'import imageio_ffmpeg as f; print(f.get_ffmpeg_exe())')}
OUT=${1:-out/pnp-tour-${V#v}.mp4}; mkdir -p out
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
PRE="[1:a]asplit=2[s1][s2];[s1]atrim=0:25.5,asetpts=PTS-STARTPTS[a1];[s2]atrim=start=4.48,asetpts=PTS-STARTPTS[a2];
[a1][a2]acrossfade=d=0.02:c1=tri:c2=tri,atrim=0:${END},aformat=channel_layouts=stereo,volume=${MG}dB,volume=${MVOL:-0.6},equalizer=f=3200:t=q:w=0.8:g=${MEQ:--2.5}[m];
[0:a]aformat=channel_layouts=stereo,volume=${VG}dB,apad=whole_dur=${END},asplit=2[vo][sc];[sc]atrim=start=0.18,asetpts=PTS-STARTPTS,apad[sck];
[m][sck]sidechaincompress=threshold=0.017:ratio=${RATIO:-4.5}:attack=25:release=700:knee=4:makeup=1[md];
[vo][md]amix=inputs=2:normalize=0:duration=shortest"
LN="I=-14:TP=${TP:--2.5}:LRA=9"   # TP=-3 where the AAC file still peaks over -2.0 (chapter 3, Dec 27)
MEAS=$("$FF" -hide_banner -nostats -i audio/vo_track.wav -i "$SCORE" -filter_complex "$PRE,loudnorm=$LN:print_format=json[o]" -map "[o]" -f null - 2>&1 | python3 -c '
import json,re,sys
j=json.loads(re.findall(r"\{[^{}]*\}",sys.stdin.read())[-1])
print(":measured_I={}:measured_TP={}:measured_LRA={}:measured_thresh={}:offset={}:linear=true".format(*(j[k] for k in ("input_i","input_tp","input_lra","input_thresh","target_offset"))))')
FADE=$(python3 -c "print(round(min(max($LAST+0.05,$TOTAL-1.0),$TOTAL-0.05),3))")
"$FF" -hide_banner -loglevel error -y -i audio/vo_track.wav -i "$SCORE" -i "$STINGS/sting_pnp_open.flac" -i "$STINGS/sting_pnp.flac" -filter_complex "
$PRE,loudnorm=$LN$MEAS,aresample=48000,afade=t=in:st=4.5:d=0.5,afade=t=out:st=$FADE:d=$(python3 -c "print(round($TOTAL-$FADE,3))")[n];
[2:a]aformat=sample_rates=48000:channel_layouts=stereo[so];
[3:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay=delays=$(python3 -c "print(round(($END-6)*48000))")S:all=1[sc2];
[n][so][sc2]amix=inputs=3:normalize=0:duration=longest,atrim=0:${END}[out]" -map "[out]" -ar 48000 audio/mix.wav
[ "${MIX_ONLY:-0}" = 1 ] && { echo "mixed audio/mix.wav"; exit 0; }
"$FF" -hide_banner -loglevel error -y -framerate 30 -i frames/%05d.jpg -i audio/mix.wav \
  -vf "scale=1920:1080:flags=lanczos:in_range=pc:out_range=tv,format=yuv420p" -c:v libx264 -profile:v high -preset slow -crf 22 -tune animation \
  -c:a aac -b:a 256k -ar 48000 -ac 2 -movflags +faststart -map_metadata -1 -shortest "$OUT"
echo "wrote $V/$OUT"
