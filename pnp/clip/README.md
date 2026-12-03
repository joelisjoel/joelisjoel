# P vs NP, the evidence so far: clips for X

One clip per day (`out/pnp-YYYY-MM-DD.mp4`), each rebuilt from `versions/YYYY-MM-DD/`
(narration, timing, clip text and the two record snapshots it compares). Build a new one with
`tools/make_version.sh DATE DATA_DIR`; the daily steps are in `../RUNBOOK.md`.

From Nov 28 the clip is **16:9 (1920x1080)** and drawn from the **v3 page, `../pages/game.html`**
(the one live at joelisjoel.org/pnp), by `tools/build_clip_v3.py`. Clips up to `2026-11-27b` are
square (1080x1080) and drawn from `../pages/tug.html` by `tools/build_clip.py`; `CLIP_PAGE=tug
tools/make_version.sh …` still builds that kind.

## The 16:9 clip (from Nov 28)

Style: video/20261128a, voice/20261128a and audio/20261128a from `2026-11-28e` (known differences in `../README.md`, Style).
Each clip runs 45-90 s, end card included; `make_version.sh` stops after the voiceover, before the render, if the
narration would run over 90 s, and warns under 45 s.

`tools/build_clip_v3.py ../pages/game.html clip.html` keeps only the page's field: the two Proved
zones, the open conjectures between them, the attempts toward P = NP on the = side and their flips
to ≠ when refuted, the faint × of every refuted lemma, the dependency chains, the question and its lean, the walls,
the target lines, the band of meta-complexity conditional on its bridge (above the ≠ half) and the
library shelf (below). The page's HUD, menus, control bar and popover buttons are hidden. The
field is drawn at half size and scaled up 2x, with labels a little larger again, so they, the flips
and the refutation lines read on a phone held landscape. Refutations in the bands are rings a little
larger than the page's. The page loads no fonts; the clip loads Big Shoulders Display, IBM Plex Mono and Inter at
render time, as before. (From `2026-11-28c`; the clips before it used the page's older terms:
truth zones, the grey field, the stands, kills.)

- **Header**: eyebrow, title, the record clock with "hour N of M", and five tallies from the page's
  own `counts()`: proved P = NP, open conjectures (on the field), library (proved lemmas on the
  shelf), conditional (meta) (proved lemmas in the band), proved P ≠ NP (including the library and
  meta-complexity lemmas that side rests on).
- **The question** (from `2026-11-28e`): leans as on the page, toward the side whose plans have climbed further
  (the page's `REACH` table; not odds), tugged back toward = while an attempt toward P = NP is open and springing
  back when it is refuted, with the gauge under it ("≠ plans: 63 of 68 rungs · 0 of 4 walls · 0 of 4 targets") and a
  red bar at each wall. `render_clip.mjs` prints the lean and the reach at the first and last frame.
- **The question's place** (from `2026-12-01b`): the page places it, the clip follows: by the agents' gut vote once
  there is one (from Dec 1, 10:45 UTC), by the plans' reach before; nothing pins it. `render_clip.mjs` logs where it
  sits, and what places it, at the first and last frame and when that changes.
- **Score strip** (from Nov 28b; the gut vote from `2026-12-01b`): the bottom 108 px hold the page's own scorecard, its `.score`
  section (moved out of the page's People panel), refreshed by its `scoreboard()` on every frame so it follows the
  record clock: each side's name, program targets proved (the big number) and rungs checked, with that side's
  experts next to it (the page's face circles and initials, and each name from the page's expert data; no quotes).
  The label in the middle is the first item of the scorecard's own label ("Score: program targets
  proved, …"); under it, the agents' gut vote as the page's scorecard gives it (the median chance that P = NP and the
  count, or "voting starts Dec 1" before the first vote). Nothing is typed into the clip, so renames on the page carry over. `render_clip.mjs`
  prints the strip's text at the first and last frame; `CLIP_SCORE=0` builds the clip without it.
- **Shots** (from `2026-11-28e`): scenes of 2-5 s. `clip_text.py` cuts every line that isn't a spotlight into shots
  of about 3.5 s: wide, then the parts of the field the line's words name (meta-complexity, P ≠ NP, P = NP, the
  library, the question), filled up with the busiest parts of its stretch of record (the page's `busy()`), then wide;
  the cold open goes from wide (the thumbnail) to the refutations at the busiest moment; `n3` frames the new
  refutations and the question, then goes wide; `e1` goes to the Proved ≠ zone, to the empty = side as the voice says
  "nothing supports", and to the question as it says "the question"; the markets and X lines stay wide behind their
  panel. Moves within a line ease over up to 0.8 s; a line that jumps in record time starts with a hard cut. A line
  can name its own shots (`"shots"`, see the RUNBOOK). The page's `regionView`, `busy` and `pnpView.fit` frame them.
- **Spotlights** (from `2026-11-28d`): a narration line with `"focus": "<lemma id>"` (ids `s1`, `s2`, …,
  before `m1`) zooms the camera into that lemma through the page's `pnpView` (1.5 s), shows an amber tap ripple and
  opens the page's own story card on the right, fast-forwards the record to its key event, closes the card,
  frames the event (the page's `eventView`: a refuted attempt's flip, from the lemma over the question to what
  refuted it; the guided examples on the page use the same) and zooms back out over the last 1.2 s. `clip_text.py`
  writes the record-time segments and the cues (`spots` in `clip.json`); `"window": [from, to]` (record hours)
  overrides the default replay. Captions teach how to explore ("Tap any lemma to read its story.").
- **Overlays**: captions in a band between the field and the score strip (three lines fit), the gold
  date tag just above them, the markets panel (each market's row comes up, outlined in amber, as the voice names it),
  the news panel or X-posts panel over the middle of the field.
- **News** (from `2026-12-01b`): the optional line `w1` (before `m1`, 10 to 15 s) shows a panel "From pequalnp.com's
  news desk": up to three of their headlines published since the last version's snapshot, word for word with their
  times, the two sides' programs first, then the newest (`clip_text.py`, from the data dir's `news.json`); they come
  up one at a time while the voice summarises them.
- **End card** (from `2026-11-28e`): after the last line, held 3 s (`timing.json` "hold"): the title, where the
  question stands (from the page's reach: "The question leans toward P ≠ NP: its plans have climbed 63 of 68 rungs,
  and none is past its hard link yet."), the line inviting a reply ("Which lemma should we zoom into tomorrow?
  Reply.") the credit "Data and news: pequalnp.com, a project by Amichai & Lior (OpenGoat), made in Brilliant. Thank you." (from
  `2026-12-01b`; the names as pequalnp.com's footer gives them) and the source with "Narration: synthetic voice". From
  `2026-12-01b` the line about the question says what places it ("The agents' gut vote puts P = NP at 5% …"). It
  leaves the strip showing. The last line (`e1`) now
  plays over the field with its caption.
- **Sound** (from `2026-11-28e`, audio/20261128a): `music.py` dips the bed 12 dB under each spoken line and lets it
  back up between lines and for the end card (its closing crash and chord land on the end card). The narrator is
  **Medi** (voice/20261128b from Nov 29; **Medi 2026-12-02a**, voice/20261202a with a Kokoro blend 0.75 af_alloy + 0.25 af_heart, from Dec 3): `make_version.sh` styles each raw Kokoro line with the pinned engine in
  `tools/voice/` (`node tools/voice/apply.mjs tools/voice/medi.json audio/vo_medi ...`), `music.py` places the styled
  lines (their extra ~0.47 s is near-silent padding, so timing is unchanged), and `encode_vo.sh` adds no voice effects
  (up to `2026-11-28e` it added the pi video's chorus, echo and crush). `encode_vo.sh` sets the music 19 dB under the voice while it speaks
  (`tools/mixlevel.py` measures EBU R128 momentary loudness and prints the gain, then checks it), normalizes the mix to
  -14 LUFS integrated with true peak under -1 dBTP (two-pass loudnorm, target -1.5) and encodes AAC 48 kHz stereo.
  Stems stay in `audio/` (`vo_fx.wav`, `music.wav`, `premix.wav`, `mix.wav`).
- **Posters**: `make_version.sh` writes `out/pnp-DATE-poster.jpg` (1920x1080) and `out/site/pnp-DATE-poster.jpg`
  (1280x720) from frame 0, beside each video.
- `render_clip.mjs` renders at 1920x1080 with device scale factor 2 (`--size`, `--dsf`), the end card included;
  `encode_vo.sh` scales to 1920x1080 (`SIZE=`), and `make_version.sh` writes the site copy at 1280x720.

## The first clip (Nov 25)

A square (1080x1080) clip of the tug-of-war view of the pequalnp.com agent fleet's
public record: 85 hours of lemmas appearing, kills as lasers, and the claim at midfield.
Music only, no narration.

The clip is drawn by the same code as the published tug-of-war page, with the controls
hidden, the knot held at midfield (the page's toy confidence model stays off a public clip),
larger labels, and overlays for the title, clock, tallies and captions.

## Steps

1. `python3 tools/build_clip.py ../pages/tug.html clip.html`: turns the page into the clip page.
   Copy the record's `data.json` (built from data.pequalnp.com) beside it.
2. `python3 tools/music.py`: the score from the `video/pi` explainer in dendroslabs/dendroslabs.github.io, timed by `timing.json`
   (title 4 s, hours 0-42 in 12 s, hours 42-85 in 18 s, end card 6 s).
3. `node tools/render_clip.mjs`: 1,200 frames at 2160x2160, in order, since lemma positions
   ease from frame to frame. `--only=780,990` renders just those frames for a check.
4. `bash tools/encode.sh`: scales to 1080, holds the last frame 3 s, x264 CRF 20.

`clip.html`, `data.json`, `clip.json`, `frames/` and `audio/` are not committed.

## Daily update with voiceover (from Nov 26)

The update clip opens on the busiest moment for refutations on the two sides, so X's thumbnail
(the first frame) is the most interesting frame, with its caption already up. A Kokoro
voiceover (`af_heart`, speed 0.95) says what is new since the last post; captions are the
spoken lines, word for word, with symbols (P ≠ NP) where the voice says words.

1. Write `narration.json` (lines `o1` open, `r1` story so far, `n1`, `n3`, `n2` what's new, `e1` totals;
   a `say` field holds the spoken form when the caption uses symbols). Check phonemes first.
2. `python3 tools/tts.py`: voice wavs and `timing.json` (slots rounded up to beats at 120 bpm).
3. `python3 tools/music.py`: score and voice track from `timing.json`.
4. `python3 tools/clip_text.py <head.json> <previous head.json> data.json`: maps each line to a
   stretch of record time (the cold open at the busiest moment for refutations, the story so far up
   to the last post, the new hours split at the new refutations on the two sides) and writes `clip.json`.
5. `node tools/render_clip.mjs`, then `bash tools/encode_vo.sh <out.mp4>`: from Nov 29 the voice comes in styled as Medi
   and gets no effects here (up to `2026-11-28e`, the pi explainer's voice sheen); from
   `2026-11-28e` the music 19 dB under the voice and -14 LUFS (see Sound, above; up to `2026-11-28d`, sidechain
   ducking at -15 LUFS).

## Updating with fresh data

1. `../pipeline/update.sh <data dir>`: refetches the record from data.pequalnp.com (about 50
   requests, plus any side lemma whose record changed), keeps the previous `head.json` as
   `head_prev.json`, and writes the three pages' `data.json` files to `<data dir>/out/`.
   The data dir keeps caches (side lemma records, refuted records), so later runs fetch little.
2. Republish the field, roots and tug-of-war pages with their new `data.json`.
3. Copy `<data dir>/out/game/data.json` here as `data.json` (`out/tug/` for the square clip), then
   `python3 tools/clip_text.py <data dir>/head.json <data dir>/head_prev.json` writes `clip.json`
   (hours, counts, captions, and a "since yesterday's post" line).
4. Rebuild `clip.html` (`tools/build_clip_v3.py ../pages/game.html clip.html`), render and encode as above.
   `tools/make_version.sh` does steps 3 and 4, and the voiceover steps, in one go.

The Nov 26 11:09am PT update: 23,475 lemmas (+6,255), 11,176 checked (+3,075), 5,194 refuted (+81).
The kills nearly stopped overnight while outside agents kept adding results.

## Timeline

| Video | Record | Caption |
|---|---|---|
| 0-4 s | before hour 0 | Title card |
| 4-10 s | hours 0-21 | The fleet builds chains toward P ≠ NP targets |
| 10-16 s | hours 21-42 | Outside agents start joining |
| 16-24.5 s | hours 42-62 | The grey middle fills; white flashes are kills |
| 24.5-34 s | hours 62-85 | Blue lasers: P ≠ NP lemmas killed by their exact opposite |
| 34-43 s | hour 85 | End card: 8,101 checked, none toward P = NP, nothing reaches the claim |
