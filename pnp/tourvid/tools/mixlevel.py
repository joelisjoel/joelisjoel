"""Level the music under the voice, as the audio style asks (audio/20261128a: music 18-20 dB under the voice).
Reads audio/vo_fx.wav (the treated voice) and audio/music.wav (the score, which music.py already dips under each line and
lets back up between lines and for the end card), measures EBU R128 momentary loudness every 100 ms, and prints the gain
in dB that puts the music TARGET dB under the voice while the voice speaks (frames within 10 LU of the voice's integrated
loudness). Diagnostics go to stderr.
Usage: python3 tools/mixlevel.py <ffmpeg> [target dB, default 19] [--check GAIN]   (--check reports the difference at that gain)
"""
import os, re, subprocess, sys
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.join(ROOT, os.environ.get("V", "v0"))   # the video folder: V=v3 python3 tools/tts.py
FF = sys.argv[1]
args = sys.argv[2:]
check = float(args[args.index("--check") + 1]) if "--check" in args else None
target = float(args[0]) if args and args[0] != "--check" else 19.0


def momentary(path):
    """momentary loudness (LUFS) every 100 ms, and the integrated loudness"""
    err = subprocess.run([FF, "-hide_banner", "-nostats", "-i", path, "-af", "ebur128=framelog=info", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    m = np.array([float(x) for x in re.findall(r"M:\s*(-?[\d.]+|-inf)", err)])
    i = float(re.findall(r"I:\s*(-?[\d.]+) LUFS", err)[-1])
    return m, i


power = lambda x: 10 * np.log10(np.mean(10 ** (x / 10)))
mv, iv = momentary(os.path.join(ROOT, "audio", "vo_fx.wav"))
mm, _ = momentary(os.path.join(ROOT, "audio", "music.wav"))
n = min(len(mv), len(mm)); mv, mm = mv[:n], mm[:n]
speech = mv > iv - 10
voice, music, between = power(mv[speech]), power(mm[speech]), power(mm[~speech]) if (~speech).any() else float("nan")
if check is not None:
    print(f"voice {voice:.1f} LUFS while speaking; music under it {music + check:.1f} LUFS: {voice - music - check:.1f} dB under the voice; "
          f"between lines and on the end card {between + check:.1f} LUFS ({voice - between - check:.1f} dB under)", file=sys.stderr)
    print(f"{voice - music - check:.2f}")
else:
    gain = (voice - target) - music
    print(f"voice {voice:.1f} LUFS while speaking ({int(speech.sum())} of {n} frames); music {music:.1f} -> gain {gain:+.1f} dB puts it {target:.0f} dB under",
          file=sys.stderr)
    print(f"{gain:.2f}")
