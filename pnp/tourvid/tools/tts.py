"""Step 1: narration.json -> audio/vo/<lineId>.wav (raw Kokoro, cached) + timing.json.

Each line's slot is its speech length plus a gap, rounded UP to a whole beat
so every hard cut lands on the music grid. Re-run is cheap: existing wavs are
reused unless their text changed (hash stored alongside).
"""
import json, os, math, hashlib, sys, re
import soundfile as sf

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.join(ROOT, os.environ.get("V", "v0"))   # the video folder: V=v3 python3 tools/tts.py
cfg = json.load(open(os.path.join(ROOT, "narration.json")))
vo_dir = os.path.join(ROOT, "audio", "vo")
os.makedirs(vo_dir, exist_ok=True)
beat = 60.0 / cfg["bpm"]
kokoro = None

def voice():
    # a voice name ("af_heart"), or a style-vector blend such as {"af_alloy": 0.75, "af_heart": 0.25}
    # (Medi 2026-12-02a, style/voice/20261202a)
    v = cfg["voice"]
    if isinstance(v, dict):
        return sum(w * kokoro.get_voice_style(name) for name, w in v.items())
    return v

def synth(text, speed=None):
    global kokoro
    if kokoro is None:
        from kokoro_onnx import Kokoro
        m = os.path.expanduser(os.environ.get("KOKORO_DIR", "~/models"))
        kokoro = Kokoro(os.path.join(m, "kokoro-v1.0.onnx"), os.path.join(m, "voices-v1.0.bin"))
    # Inline phoneme overrides: "[SaaSpocalypse](/sˈæs pˈɑːkɐlˌɪps/)" — the
    # bracketed word is replaced by the given IPA; everything else is phonemized.
    parts = re.split(r"\[[^\]]*\]\(/([^/]*)/\)", text)
    if len(parts) == 1:
        return kokoro.create(text, voice=voice(), speed=speed or cfg["speed"], lang="en-us")
    ph = "".join(p if i % 2 or not p.strip() else p[:len(p) - len(p.lstrip())] + kokoro.tokenizer.phonemize(p, "en-us") + p[len(p.rstrip()):] for i, p in enumerate(parts))   # phonemize trims, so put the spaces back
    return kokoro.create(ph, voice=voice(), speed=speed or cfg["speed"], lang="en-us", is_phonemes=True)

# PIN_TIMING=<timing.json>: keep every slot as it was there (so a score laid to that timing still fits);
# a line whose new speech no longer fits its old slot is reported and the run fails.
pinned = {}
if os.environ.get("PIN_TIMING"):
    for c in json.load(open(os.environ["PIN_TIMING"]))["chapters"]:
        for l in c["lines"]: pinned[l["id"]] = l["dur"]
over = []
timing = {"fps": 30, "bpm": cfg["bpm"], "beat": beat, "chapters": []}
t = 0.0
for ch in cfg["chapters"]:
    cht = {"id": ch["id"], "title": ch["title"], "start": t, "lines": []}
    for ln in ch["lines"]:
        if "silent" in ln:  # music-only slot (e.g. a title card): no wav, no caption
            slot = pinned.get(ln["id"], math.ceil(ln["silent"] / beat) * beat)
            cht["lines"].append({"id": ln["id"], "text": "", "start": t, "speech": 0.0, "dur": slot})
            t += slot; continue
        wav = os.path.join(vo_dir, ln["id"] + ".wav")
        say = ln.get("say", ln["text"])  # optional phonetic override; captions still use "text"
        sp = ln.get("speed", cfg["speed"])  # optional per-line speed, e.g. to slow a key definition
        h = hashlib.sha1((json.dumps(cfg["voice"], sort_keys=True) + str(sp) + say).encode()).hexdigest()
        hf = wav + ".sha1"
        if not (os.path.exists(wav) and os.path.exists(hf) and open(hf).read() == h):
            samples, sr = synth(say, sp)
            sf.write(wav, samples, sr)
            open(hf, "w").write(h)
            print("tts", ln["id"], file=sys.stderr)
        speech = sf.info(wav).duration
        slot = math.ceil((speech + cfg["gapSeconds"] + ln.get("hold", 0)) / beat) * beat   # hold: room to look, after the words
        if ln["id"] in pinned:
            if slot > pinned[ln["id"]] + 1e-6: over.append(f'{ln["id"]}: speech {speech:.2f} s needs {slot} s, pinned {pinned[ln["id"]]} s')
            slot = pinned[ln["id"]]
        cht["lines"].append({"id": ln["id"], "text": ln["text"], "start": t, "speech": speech, "dur": slot, **({"keyed": ln["keyed"]} if "keyed" in ln else {})})   # keyed: the speech its reveals were timed to
        t += slot
    cht["dur"] = t - cht["start"]
    timing["chapters"].append(cht)
timing["total"] = t
timing["hold"] = float(cfg.get("endCardSeconds", 3.0))   # the end card after the last line, rendered (render_clip.mjs) with the music's closing chord
if over:
    sys.exit("these lines no longer fit their pinned slots:\n  " + "\n  ".join(over))
json.dump(timing, open(os.path.join(ROOT, "timing.json"), "w"), indent=1)
for c in timing["chapters"]:
    print(f'{c["id"]:4} {c["start"]:7.2f}s  {c["dur"]:6.2f}s  {c["title"]}')
print(f"total {t:.2f}s + end card {timing['hold']:.1f}s = {t + timing['hold']:.2f}s")
