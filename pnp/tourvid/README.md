# P vs NP: a guided tour, as seven videos

One narrated explainer of about three minutes for each chapter of the guided tour (`../pages/tour.html`), asked for by
Joel on Dec 24, 2026: "put each chapter into a 3-minute video explainer and go deep." The tour's chapters, research
(`../tour/RESEARCH.md`) and data (`../tour/data/tour.json`) are the source; the videos explain more than the page can.

| Video | Chapter | Narration |
|---|---|---|
| v0 | Where it stands | `v0/narration.json` |
| v1 | Two kinds of proof | `v1/narration.json` |
| v2 | The case for not equal | `v2/narration.json` |
| v3 | The case for equal | `v3/narration.json` |
| v4 | How the styles differ | `v4/narration.json` |
| v5 | The champion lines | `v5/narration.json` |
| v6 | What would answer it? | `v6/narration.json` |
| v7 | Three colors, a million dollars (the tour's front door until v9: P vs NP in two minutes, published by date: `pnp-2026-12-28.mp4`) | `v7/narration.json`; its maps `_gen/map_data.mjs`, checked by `_gen/map_check.py`; its record `_gen/two_data.py` |
| v9 | The tug of war (the tour's front door from Dec 29: P vs NP in two minutes, with the tug of war page's own field in every shot, published by date) | `v9/narration.json`; the field `src/tugfield.js`, which needs `data/field_1212.json` (in git; rebuilt by `pipeline/tug_ideas.py`, then `pipeline/build_tug_people.py`) and `data/tug_hist_1212.json` (not in git: a copy of `projects/pnp/tug/tug_hist.json` in the site repo); mixed with `tools/encode_bed.sh` |
| v8 | Is OpenGoat getting closer? (a review, published by date: `pnp-2026-12-27.mp4`) | `v8/narration.json`; its numbers `_gen/review_data.py` |

The scripts are written in `_gen/scripts.py`, with the research fact behind each line in a comment; it writes the
seven `narration.json` files. `_gen/sources.py` turns those comments into each video's `sources.md` (every line
with its start time, what it says and its facts with their links; lines with no source note listed at the end), so a
reviewer can check a cut line by line. `BRIEF.md` is the brief for the scene builders.

## How it's made

One kit for all seven: `src/` (the player, drawing kit and `series.js`, the shared title card, end card and helpers)
and `tools/`, copied from `../explainer` (the tug-of-war explainer) and pointed at a video folder with `V=`:

**Daily videos** (`d1229` on, about a minute each): `_gen/daily.py` holds each day's script, with every number worked out from
`data/<day>.json`; `src/daily.js` has the title card, the rope since Sunday and the end card; `tools/daily.sh d1229` voices, renders and
encodes to `d1229/out/pnp-2026-12-29.mp4`.

```bash
python3 _gen/scripts.py                       # narration.json for every video
python3 _gen/sources.py                       # sources.md for every video (after voicing: it reads timing.json)
VIDEOS="v0 v1" ./_gen/voice_all.sh            # Kokoro + the Medi voice + the voice track (needs ~/models, see below)
V=v2 node tools/preview.mjs --chapter c1 --n 12
V=v2 node tools/render.mjs --workers 3
V=v2 SCORE=<path>/score_78.flac STINGS=<dir> bash tools/encode_house.sh   # -> v2/out/pnp-tour-2.mp4
```

- **Setup:** `pip install kokoro-onnx soundfile numpy imageio-ffmpeg`, and the Kokoro v1.0 model files
  (`kokoro-v1.0.onnx`, `voices-v1.0.bin`, from the kokoro-onnx GitHub release `model-files-v1.0`) in `~/models`.
- **Sound:** `tools/encode_house.sh` follows the house video kit 20261225d: −14 LUFS, true peak under −2.0 dBTP, and the
  series' stings (`sting_pnp_open.flac`, `sting_pnp.flac`) over the 5 s title card and the 6 s end card. The score's
  first 12 bars play twice, joined at the bar line, so it lasts the whole video. `tools/encode_vo.sh` is the older mix.
- **Text and credit:** the player draws `@joelisjoel` lower right on every frame and keeps the captions clear of it, two rows
  at most where a sentence allows. After any layout change run `V=v2 node tools/safe_text.mjs`: it measures every word
  drawn and lists what falls outside title-safe, on the credit or under a caption. (Chapter 4's strip of bits runs off
  both sides on purpose.)
- **Caption timing:** a caption changes when the voice reaches it. `tools/caption_times.py` measures that in the finished
  voice and writes `v<n>/captions.json` (`_gen/voice_all.sh` runs it; run it again after any change of text, or the player
  falls back to counting letters, which ran up to 1.8 s late). Checked Dec 26 with speech recognition: 213 of 213 pieces
  start and end with their own words.
- **Empty pictures:** `tools/empty_picture.sh v4` lists moments with nothing drawn above the captions.
- **Small fixes:** `node tools/render.mjs --list frames.json` renders just those frame numbers again.
- **Room to look:** `HOLD` in `_gen/scripts.py` adds two quiet seconds after three lines in each video. Only hold a line
  drawn as one shot, and tie any closing fade to `s.dur`, or the shot goes dark early.
- **When a line's words change,** its reveals in `scenes/` are keyed to the old speech: re-measure its pauses
  in `audio/vo_medi/` (Medi speaks about 5% faster than the raw line) and move them.

`data/` (not committed, except `record_series.json`, `side_live.json` and `answer.json`) holds `tour.json`, `tug_v2.json` and `tug_hist.json` from the pipeline, plus `record_series.json` (the record's
totals since Dec 9, from `../snapshots/`; for a growth chart), and `side_live.json` (OpenGoat's live totals per side, from `../pipeline/side_live.py`; chapter 0) and `answer.json` (chapter 6: the record's
breakthrough field in our 20 saved copies, and tasks settled per side, from `_gen/answer_data.py`; the voice says
"twenty", so don't rebuild it without voicing that line again). Every number on screen
is computed from them. Voice: Medi 2026-12-02a (`tools/voice/`). Music: the series score, "Seven Eighths", faded over
each end card.

**Where cuts go:** `projects/pnp/videos/pnp-tour-<n>.mp4` in the website repo, with a 1280x720 `-poster.jpg` (`tools/poster.sh`), after
Quality passes that exact file; `../pipeline/site_tour.py` then shows each one under its chapter's heading. They go up as
drafts for Joel to watch there (Joel, Dec 26). Each re-render adds about 100 MB to the website's history, so re-render
for a fix or a real change in the story, not for each day's record: every number spoken or shown is dated. The review goes up
by its date, `pnp-2026-12-27.mp4`, and so does the two-minute start, `pnp-2026-12-28.mp4`.

**Title cards (house rule, Dec 27):** frame one is a finished cover over a hero shot of the chapter's picture, and it is the poster
too. `src/covers.js` draws chapters 1 to 5 with one idea: a blue key is a fast method, a red wall is a proof that none exists.
`src/hero.js` draws chapters 0 and 6 over the whole field.
