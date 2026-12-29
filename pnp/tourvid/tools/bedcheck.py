# copy of style/video/20261230a/kit/tools/bedcheck.py in the house style (not edited)
"""The bed under the voice, measured as audio/20261227a's rule reads it.

    python3 tools/bedcheck.py timing.json MIX [--voice VO --bed BED] [--offset S] [--json]

MIX is the finished mix or the delivered video (any file ffmpeg reads). VO and BED are
the voice and the ducked score as encode.sh mixes them (encode.sh writes both and runs
this after every mix). Needs ffmpeg and numpy.

Speech windows: each spoken line of timing.json, from start + 0.08 s (where
tools/vo_track.py places it) for its "speech" seconds. --offset S moves them all by S
seconds, for a file whose sound is shifted against timing.json.

Loudness is ffmpeg's ebur128 (ITU-R BS.1770): momentary loudness, 400 ms blocks every
100 ms. A stretch's loudness is BS.1770's integrated loudness over the blocks that lie
wholly inside it (gated at -70 LUFS, then 10 LU under the ungated mean).

1. Medi over the bed (stems): the voice's loudness over the speech windows minus the
   ducked score's over the same windows. Rule: at least 12 LU.
2. The music between lines (MIX): every block from the first line to the last that stays
   at least 0.25 s clear of every speech window; its 95th percentile and median against
   MIX's loudness over the speech windows. Rule: the 95th percentile at least 2 LU under.
3. The swell (stems): the ducked score's blocks between lines (chosen as in 2), their
   95th percentile against the ducked score's own loudness over the speech windows: how
   far the music rises when Medi pauses. Rule: at most 8.5 LU.
4. Line starts (stems): the first 250 ms of each speech window in the 1-4 kHz band
   (two 2-pole high-passes at 1 kHz, two 2-pole low-passes at 4 kHz), voice energy over
   score energy. Rule: at least +5 dB.
"""
import argparse, json, os, re, subprocess, sys
import numpy as np

FF = os.environ.get("FFMPEG", "ffmpeg")
SR, LEAD, CLEAR, BLOCK = 48000, 0.08, 0.25, 0.4
BAND = "highpass=f=1000:poles=2,highpass=f=1000:poles=2,lowpass=f=4000:poles=2,lowpass=f=4000:poles=2"


def momentary(path):
    """[(t, LUFS)]: the 400 ms block ending at t, every 100 ms."""
    err = subprocess.run([FF, "-hide_banner", "-nostats", "-i", path, "-vn", "-af",
                          "aformat=channel_layouts=stereo,ebur128=framelog=info", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    return [(float(t), float(m)) for t, m in re.findall(r"t:\s*([\d.]+)\s+TARGET:.*?M:\s*(-?[\d.]+|-inf)", err)
            if m != "-inf"]


def integrated(blocks):
    """BS.1770 integrated loudness of a list of block loudnesses (LUFS)."""
    e = np.array([10 ** (l / 10) for l in blocks if l > -70])
    if not len(e):
        return float("-inf")
    rel = 10 * np.log10(e.mean()) - 10
    e = e[10 * np.log10(e) > rel]
    return float(10 * np.log10(e.mean()))


def inside(t, windows):
    return any(a <= t - BLOCK and t <= b for a, b in windows)


def clear(t, windows):
    return all(t <= a - CLEAR or t - BLOCK >= b + CLEAR for a, b in windows)


def samples(path, af="anull"):
    raw = subprocess.run([FF, "-v", "error", "-i", path, "-vn", "-af", f"aformat=channel_layouts=mono,{af}",
                          "-f", "f32le", "-ar", str(SR), "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).astype(float)


def main():
    p = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    p.add_argument("timing"); p.add_argument("mix")
    p.add_argument("--voice"); p.add_argument("--bed")
    p.add_argument("--offset", type=float, default=0.0)
    p.add_argument("--json", action="store_true")
    a = p.parse_args()
    T = json.load(open(a.timing))
    lines = [(l["id"], l["start"] + LEAD + a.offset, l["start"] + LEAD + a.offset + l["speech"])
             for c in T["chapters"] for l in c["lines"] if l.get("text")]
    if not lines:
        print("bed: no spoken lines, nothing to measure"); return
    S = [(s, e) for _, s, e in lines]
    out = {}
    mm = momentary(a.mix)
    speech = integrated([l for t, l in mm if inside(t, S)])
    between = lambda m: np.array([l for t, l in m if S[0][0] + BLOCK <= t <= S[-1][1] and clear(t, S)])
    gaps = between(mm)
    if len(gaps) >= 5 and np.isfinite(speech):
        out["gap_p95_lu"] = round(float(np.percentile(gaps, 95)) - speech, 2)
        out["gap_median_lu"] = round(float(np.median(gaps)) - speech, 2)
        out["gap_blocks"] = int(len(gaps))
    if a.voice and a.bed:
        vm, bm = momentary(a.voice), momentary(a.bed)
        under = integrated([l for t, l in bm if inside(t, S)])
        out["voice_over_bed_lu"] = round(integrated([l for t, l in vm if inside(t, S)]) - under, 2)
        rise = between(bm)
        if len(rise) >= 5 and np.isfinite(under):
            out["rise_lu"] = round(float(np.percentile(rise, 95)) - under, 2)
            out["rise_median_lu"] = round(float(np.median(rise)) - under, 2)
        vb, bb = samples(a.voice, BAND), samples(a.bed, BAND)
        on = []
        for i, s, e in lines:
            k0, k1 = int(s * SR), int(min(s + 0.25, e) * SR)
            if k1 - k0 < SR // 20 or k1 > min(len(vb), len(bb)):
                continue
            on.append((10 * np.log10(np.mean(vb[k0:k1] ** 2) / (np.mean(bb[k0:k1] ** 2) + 1e-20) + 1e-20), i, s))
        if on:
            w = min(on)
            out["onset_worst_db"], out["onset_worst_line"], out["onset_worst_at"] = round(w[0], 1), w[1], round(w[2], 2)
            out["onset_mean_db"] = round(float(np.mean([o for o, _, _ in on])), 1)
            out["onsets_under_5db"] = sum(o < 5 for o, _, _ in on)
    if a.json:
        print(json.dumps(out)); return
    ok = lambda good: "meets the rule" if good else "MISSES THE RULE"
    if "voice_over_bed_lu" in out:
        v = out["voice_over_bed_lu"]
        print(f"bed: Medi over the ducked music {v:.1f} LU (at least 12: {ok(v >= 12)})")
    if "gap_p95_lu" in out:
        g = out["gap_p95_lu"]
        print(f"bed: the music between lines {g:+.1f} LU against the voice (95th percentile; median "
              f"{out['gap_median_lu']:+.1f}; {out['gap_blocks']} blocks) (at most -2: {ok(g <= -2)})")
    else:
        print("bed: too little music between lines to measure")
    if "rise_lu" in out:
        r = out["rise_lu"]
        print(f"bed: the swell, the music between lines over the music under the voice {r:+.1f} LU (95th "
              f"percentile; median {out['rise_median_lu']:+.1f}) (at most 8.5: {ok(r <= 8.5)})")
    if "onset_worst_db" in out:
        o = out["onset_worst_db"]
        print(f"bed: line starts, 1-4 kHz over the music: worst {o:+.1f} dB ({out['onset_worst_line']} at "
              f"{out['onset_worst_at']:.1f} s), mean {out['onset_mean_db']:+.1f}, {out['onsets_under_5db']} under +5 "
              f"(at least +5: {ok(o >= 5)})")


if __name__ == "__main__":
    main()
