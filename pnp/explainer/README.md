# P vs NP: the tug of war (explainer, 3:12)

A narrated 1920x1080 explainer of the v2 tug-of-war view (`../pages/tug_v2.html`, live at joelisjoel.org/projects/pnp/tug/):
OpenGoat's two attack programs, Equal (P = NP) and Not equal (P ≠ NP), pulling on the question; open lemmas on
the field, proved lemmas still in service in the end zones, retired ones in the stands, and Truth's re-checked
library below; then what the prediction markets say. Record as of December 12, 2026.

"Strength" was called "hope" until Dec 12 (Joel's rename; a team's pull is the sum of its strength). The market
segment (lines m1 and m2, 2:52–3:04) and the end card's thanks to the OpenGoat team (Amichai & Lior, who began it as
pequalnp.com) were added the same day at Joel's request.

Style: video 20261128a, voice 20261202a (Medi 2026-12-02a, pinned in `tools/voice/`), audio 20261129a's mix.
Known differences, on purpose: the view's own palette and type rather than the TRON default (as a viz clip does),
and the score is **Seven Eighths**, not Lantern: Joel picked it for P vs NP on Dec 12 ("use 78 for the pnp scores
for now"). Credit on the end card.

## Music

- Stem: repo `dendroslabs.github.io`, `video/score-lab/out/pnp_tug.flac` (cue `video/score-lab/cues/pnp_tug.py`,
  laid onto this `timing.json` by the score-lab session; 48 kHz stereo, 180.0 s, -16 LUFS, unducked). Copy it to
  `audio/score_78.flac`.
- Mix (`MUSIC=house`): voice at -26.8 LUFS, music at -24 LUFS then x0.7, ducked by the voice
  (`sidechaincompress=threshold=0.017:ratio=6:attack=25:release=700:knee=4`); final -15 LUFS, true peak -1.5 dB.
  Measured: the voice sits 9.2 dB over the ducked music while she speaks; the music rises 7.8 dB between lines.
- AAC at 256 kb/s: at 160 or 192 the encoder lifts one voice transient (51.7 s) to -0.1 dBTP; at 256 it stays
  at -1.5.
- Credit: Music "Seven Eighths", written in code by Claude. Piano: Salamander Grand Piano by Alexander Holm
  (CC BY 3.0). Strings: VSCO 2 Community Edition by Versilian Studios (CC0). Double bass: D. Smolken (CC0).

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
python3 tools/music.py          # assembles audio/vo_track.wav (its synth score is unused)
node tools/preview.mjs --chapter ch3 --n 12
node tools/render.mjs --workers 3
MUSIC=house LUFS=-15 ABR=256k bash tools/encode_vo.sh out/pnp-tug-explainer-2026-12-12.mp4
# narration only: MUSIC=0 bash tools/encode_vo.sh
```

## Sources

- The record: OpenGoat's public data (data.pequalnp.com), head of December 12, 2026: 244,311 lemmas; Equal
  13,224 units, Not equal 12,332, Truth 22,567.
- P vs NP open since Cook (1971); a Clay Mathematics Institute Millennium Prize Problem (2000), $1,000,000.
- Strength, pull and service are this project's own scores (`../pipeline/build_tug_v2.py`), not probabilities.
- Markets (`src/markets.json`, fetched Dec 12 23:00 UTC with `../pipeline/fetch_markets.py`): Manifold "Does P = NP?"
  (play money) 14.5% on Nov 22, 13.8% on Dec 12; Polymarket "AI lab announces P vs NP solution in 2026?" ($996,047
  traded) 5.3% on Nov 22, peak 18.3% on Nov 25, 3.4% on Dec 12. Kalshi's "resolved before 2030?" history failed to
  fetch (rate limit) and is left out.
