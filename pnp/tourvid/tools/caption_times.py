"""When each caption starts being said -> v<n>/captions.json, so a caption changes with the voice, not by counting letters.
Run from pnp/tourvid after voicing (and after any change of text): V=v2 node tools/caption_chunks.mjs; V=v2 python3 tools/caption_times.py
Each piece's share of the line is its share of the phonemes; every change then moves to the pause in the finished voice
that fits best. Prints how far the old letter-count timing was off. `--check` also saves the voice cut at every change
($TMPDIR/cap_<v>.npz, 24 kHz, keys "line|piece"), to run speech recognition on: each piece should start and end with its caption."""
import json, os, sys, itertools
import numpy as np
import soundfile as sf

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); V = os.environ.get("V", "v0"); LEAD = 0.08
src = open(os.path.join(ROOT, "_gen", "scripts.py"), encoding="utf-8").read(); ns = {"__file__": os.path.join(ROOT, "_gen", "scripts.py")}
exec(src[:src.index("def L(")], ns)   # say(): the spoken form of a caption
from kokoro_onnx.tokenizer import Tokenizer
import re
tok = Tokenizer()
def weight(text):
    parts = re.split(r"\[[^\]]*\]\(/([^/]*)/\)", ns["say"](text))
    ph = "".join(p if i % 2 else tok.phonemize(p, "en-us") if p.strip() else "" for i, p in enumerate(parts))
    return len(re.sub(r"[ˈˌː\s]", "", ph)) + 4 * len(re.findall(r"[,;:.!?]", text))   # a stop is worth about four sounds

# Changes that fall between two similar pauses, set to the one --check confirms (seconds into the line)
FIX = {("v2", "d3", 1): 4.04}   # "...strong encryption exists, | a proof that spots..."

chunks = json.load(open(os.path.join(ROOT, V, "captions_chunks.json"), encoding="utf-8"))
lines = {l["id"]: l for c in json.load(open(os.path.join(ROOT, V, "timing.json")))["chapters"] for l in c["lines"]}
out, moved, check = {}, [], []
for lid, cs in chunks.items():
    x, sr = sf.read(os.path.join(ROOT, V, "audio", "vo_medi", lid + ".wav"))
    if x.ndim > 1: x = x.mean(1)
    f = int(sr * .01); e = np.sqrt(np.convolve(x ** 2, np.ones(3 * f) / (3 * f), "same"))[::f]
    q = e < 0.1 * np.percentile(e, 98); on = np.flatnonzero(~q); a, b = on[0] * .01, on[-1] * .01
    gaps, s = [], None
    for i in range(on[0], on[-1] + 1):
        if q[i] and s is None: s = i
        if not q[i] and s is not None:
            if (i - s) * .01 >= .05: gaps.append((s * .01, i * .01))
            s = None
    w = np.array([weight(c) for c in cs], float); pred = a + (b - a) * np.cumsum(w)[:-1] / w.sum()
    n = len(pred); at = [0.0]
    if n:
        # the best increasing choice of pauses: near where the phonemes put the change, and long rather than short
        cost = lambda g, p: abs((g[0] + g[1]) / 2 - p) - 1.5 * min(g[1] - g[0], .5)
        cand = [sorted(gaps, key=lambda g: cost(g, p))[:5] for p in pred]
        best = min((c for c in itertools.product(*cand) if all(c[i][0] < c[i + 1][0] for i in range(n - 1))), key=lambda c: sum(cost(g, p) for g, p in zip(c, pred)))
        at += [round(LEAD + g[1] - .06, 2) for g in best]   # just before the first word is said
    at = [FIX.get((V, lid, k), t) for k, t in enumerate(at)]
    out[lid] = [{"at": t, "text": c} for t, c in zip(at, cs)]
    tot, acc = sum(map(len, cs)), 0
    for k in range(1, len(cs)):
        acc += len(cs[k - 1]); old = lines[lid]["speech"] * acc / tot; moved.append((old - at[k], lid, k, at[k]))
    if "--check" in sys.argv:
        cut = [0] + [t - LEAD for t in at[1:]] + [len(x) / sr]
        check += [(lid, k, x[int(cut[k] * sr):int(cut[k + 1] * sr)], sr, cs[k]) for k in range(len(cs)) if len(cs) > 1]
json.dump(out, open(os.path.join(ROOT, V, "captions.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
d = [abs(m[0]) for m in moved]
print(f"{V}: {len(moved)} changes; the letter count was off by {np.mean(d):.2f} s on average, {max(d):.2f} at most; over half a second: "
      + ", ".join(f"{l}.{k} {o:+.1f}" for o, l, k, _ in moved if abs(o) > .5))
if check:
    np.savez(os.path.join(os.environ.get("TMPDIR", "/tmp"), f"cap_{V}.npz"), **{f"{l}|{k}": a for l, k, a, _, _ in check}); print("pieces saved")
