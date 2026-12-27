"""The voice track alone: each line placed at its slot -> audio/vo_track.wav (the score is mixed in by encode_house.sh).
Run from pnp/tourvid: V=v0 python3 tools/vo_track.py. A line's speech starts 0.08 s into its slot, as in music.py."""
import json, os, sys
import numpy as np
import soundfile as sf

ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), os.environ.get("V", "v0"))
SR, LEAD = 48000, 0.08
T = json.load(open(os.path.join(ROOT, "timing.json")))
vo = np.zeros(int((T["total"] + T["hold"]) * SR)); raw = []
for ch in T["chapters"]:
    for ln in ch["lines"]:
        if not ln.get("speech"): continue
        f = os.path.join(ROOT, "audio", "vo_medi", ln["id"] + ".wav")
        if not os.path.exists(f): raw.append(ln["id"]); f = os.path.join(ROOT, "audio", "vo", ln["id"] + ".wav")
        x, sr = sf.read(f)
        if x.ndim > 1: x = x.mean(1)
        if sr != SR: x = np.interp(np.arange(int(len(x) * SR / sr)) * sr / SR, np.arange(len(x)), x)
        i = int((ln["start"] + LEAD) * SR); vo[i:i + len(x)] += x[:len(vo) - i]
if raw: sys.exit(f"these lines have no Medi voice yet: {raw}")
sf.write(os.path.join(ROOT, "audio", "vo_track.wav"), vo.astype(np.float32), SR)
print(f"vo_track: {len(vo) / SR:.1f} s")
