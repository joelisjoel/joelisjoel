#!/usr/bin/env bash
# Make a finished video about 40% smaller at the same size on screen, and check that nothing else changed.
#   bash tools/shrink.sh in.mp4 out.mp4 [seconds between keyframes, 10; use 4 for a video that page links jump into]
# x264 veryslow crf 25, sound 128k. The colour tags stay the source's own: our frames are JPEGs, so the matrix is bt470bg, and a
# forced "bt709" shifts every colour while VMAF, which only reads brightness, says all is well. So the check reads colour too.
# FFMPEG must have libvmaf. Prints one line; exit 1 if a check fails (then out.mp4 is not to be used).
set -euo pipefail
IN=$1 OUT=$2 GOP=$(( ${3:-10} * 30 )); FF=${FFMPEG:?FFMPEG=an ffmpeg with libvmaf}
info() { "$FF" -hide_banner -i "$1" 2>&1 || true; }
tags() { info "$1" | grep -o 'yuv420p([^)]*)' | head -1; }; size() { info "$1" | grep 'Video:' | grep -oE '[0-9]{3,4}x[0-9]{3,4}' | head -1; }
count() { "$FF" -hide_banner -nostats -i "$1" -map 0:v -c copy -f null - 2>&1 | grep -oE 'frame= *[0-9]+' | tail -1 | tr -dc 0-9; }
loud() { "$FF" -hide_banner -nostats -i "$1" -vn -af ebur128=peak=true -f null - 2>&1 | awk '/Integrated loudness:/{f=1} f && /I:/{i=$2} /True peak:/{p=1} p && /Peak:/{print i, $2; exit}'; }
for AB in 128k 160k 192k; do   # a lower rate can push the true peak up; take the first that keeps it under -2.0
  "$FF" -y -v error -i "$IN" -c:v copy -c:a aac -b:a $AB -aac_pns 0 "$OUT.m4a.mp4"; read -r I P < <(loud "$OUT.m4a.mp4"); python3 -c "import sys; sys.exit(0 if $P <= -2.0 else 1)" && break
done
"$FF" -y -v error -i "$IN" -i "$OUT.m4a.mp4" -map 0:v -map 1:a -c:v libx264 -profile:v high -preset veryslow -crf 25 -tune animation -g $GOP -pix_fmt yuv420p -c:a copy -movflags +faststart -map_metadata -1 "$OUT"; rm -f "$OUT.m4a.mp4"
read -r I0 P0 < <(loud "$IN"); read -r I P < <(loud "$OUT")
V=$("$FF" -hide_banner -nostats -i "$OUT" -i "$IN" -lavfi "[0:v]setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];[a][b]libvmaf=n_threads=4:n_subsample=5" -f null - 2>&1 | grep -oE 'VMAF score: [0-9.]+' | grep -oE '[0-9.]+$')
# colour as a player shows it: both turned into RGB by their own tags, then compared once a second. A forced wrong tag scored 41 dB, right ones 49 and up
D=$("$FF" -hide_banner -nostats -i "$OUT" -i "$IN" -lavfi "[0:v]fps=1,scale=480:-2,format=gbrp[a];[1:v]fps=1,scale=480:-2,format=gbrp[b];[a][b]psnr" -f null - 2>&1 | grep -oE 'PSNR .*' | grep -oE '(r|g|b):[0-9.]+' | tr '\n' ' ')
python3 - "$(stat -c %s "$IN")" "$(stat -c %s "$OUT")" "$(tags "$IN")" "$(tags "$OUT")" "$(size "$IN")" "$(size "$OUT")" "$(count "$IN")" "$(count "$OUT")" "$I0" "$I" "$P" "$V" "$D" "$AB" "$(basename "$IN")" <<'PY'
import sys
a, b, t0, t1, s0, s1, n0, n1, i0, i, p, v, d, ab, name = sys.argv[1:]; a, b = int(a), int(b); d = {k: float(x) for k, x in (y.split(':') for y in d.split())}
bad = [w for w, ok in [('tags', t0 == t1), ('size', s0 == s1), ('frames', n0 == n1), ('loudness', abs(float(i) - float(i0)) <= 0.3), ('peak', float(p) <= -2.0), ('VMAF', float(v) >= 92), ('colour', min(d.values()) >= 46), ('not smaller', b < 0.9 * a)] if not ok]
print(f"{name}\t{a}\t{b}\t{100 * (b - a) / a:.0f}%\tVMAF {float(v):.1f}\tcolour {min(d.values()):.1f} dB\t{i} LUFS, peak {p}\t{ab}\t{'FAILS: ' + ', '.join(bad) if bad else 'ok'}"); sys.exit(bool(bad))
PY
