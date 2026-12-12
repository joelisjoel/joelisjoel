# P vs NP: the tug of war (explainer, about 3 minutes)

A narrated 1920x1080 explainer of the v2 tug-of-war view (`../pages/tug_v2.html`, live at joelisjoel.org/projects/pnp/tug/):
OpenGoat's two attack programs, Equal (P = NP) and Not equal (P ≠ NP), pulling on the question; open lemmas on
the field, proved lemmas still in service in the end zones, retired ones in the stands, and Truth's re-checked
library below. Record as of December 12, 2026.

Style: video 20261128a, voice 20261202a (Medi 2026-12-02a, pinned in `tools/voice/`). Known differences, on purpose:
the view's own palette and type rather than the TRON default (as a viz clip does), and no score yet: the first cut
is narration only (`MUSIC=0`), waiting on the new music options.

## How it's made

The framework is the `video/pi` explainer's (dendroslabs/dendroslabs.github.io): `narration.json` → `tools/tts.py`
(Kokoro, slots rounded up to 120 bpm beats) → `tools/voice/apply.mjs` (Medi) → `scenes/ch0.js … ch6.js` and
`scenes/end.js` (pure functions of time) → `tools/render.mjs` → `tools/encode_vo.sh`.

- `src/field.js` draws the field from `data/tug_v2.json` (`../pipeline/build_tug_v2.py`, not committed) with the
  page's placement rules, so every dot, count, pull and statement on screen comes from the record; scenes only move
  the camera, fade layers and add labels.
- `src/tokens.js` holds the palette and fonts (Big Shoulders, IBM Plex Mono, Work Sans; OFL, vendored in
  `src/fonts/`). The neon cores of the pi kit are off (`src/g.js`).
- Statements on cards are the record's own titles, word for word, cut with … when long.

```bash
python3 tools/tts.py
rm -rf audio/vo_medi && node tools/voice/apply.mjs tools/voice/medi.json audio/vo_medi audio/vo/[a-z]*.wav
python3 tools/music.py          # also assembles audio/vo_track.wav (the score itself is unused while MUSIC=0)
node tools/preview.mjs --chapter ch3 --n 12
node tools/render.mjs --workers 3
MUSIC=0 bash tools/encode_vo.sh out/pnp-tug-explainer-2026-12-12.mp4
```

## Sources

- The record: OpenGoat's public data (data.pequalnp.com), head of December 12, 2026: 244,311 lemmas; Equal
  13,224 units, Not equal 12,332, Truth 22,567.
- P vs NP open since Cook (1971); a Clay Mathematics Institute Millennium Prize Problem (2000), $1,000,000.
- Hope, pull and service are this project's own scores (`../pipeline/build_tug_v2.py`), not probabilities.
