# P vs NP: the tug of war (explainer, 3:10)

A narrated 1920x1080 explainer of the v2 tug-of-war view (`../pages/tug_v2.html`, live at joelisjoel.org/projects/pnp/tug/):
OpenGoat's two attack programs, Equal (P = NP) and Not equal (P ≠ NP), pulling on the question, shown **in motion**:
the record from the split (Dec 7, 07:52 UTC) to the snapshot (Dec 12), replayed, with lemmas born on the field, proved
into the end zones, retired to the stands and refuted. Then four plays of the week, where it stands, and what the
prediction markets say.

Version 3 (Dec 12–13), at Joel's request: less on strength (one line; the scoring chapter and the strength numbers on
cards are gone), the static shots replaced by the replay, a cold open that runs all five days in about nine seconds,
and a chapter of stories about specific lemmas and lines of attack (a success, a failure and the two biggest waves).
Version 2 (3:12, Dec 12) added the market segment and the thanks to the OpenGoat team; it was never published.

**The replay** (`data/tug_hist.json`, from `../pipeline/build_tug_history.py`): the public record keeps, for each lemma,
only its status now and the time of its last change. A lemma's birth is rebuilt from the order its program numbers
lemmas (no later than any later lemma's last change; median under an hour before its first attempt ends); its proof,
refutation or withdrawal is its last change. Between those, each hour is placed by the page's own rules (strength,
reach, service), with grit left at 1. At the snapshot it lands on the page's numbers (Not equal 265, Equal 168).
Births can only be estimated late, so counts of open lemmas at a moment are lower bounds. The record's last change is
Dec 12, 12:56 UTC; nothing moves after that.

**The stories** (ch4) were researched from the record (185 lemma records fetched for them; statements not in the
snapshot go in `data/titles_extra.json`): the bridge ETH → P ≠ NP proved by an outside prover (Dec 11, 15:17 UTC);
Equal withdrawing 1,245 lemmas 15:03–18:58 UTC, three in four under questions answered anyway; Not equal's grid rush
on Dec 12 (5,661 lemmas born in under eleven hours, most proved by outside provers); and six "at most 52 new squares"
ceilings refuted 10:02–12:01 UTC, their "reaches 54" twins proved.

Quality's notes (Saga #84), Dec 12: w2 says "withdrew" ("pulled" read as strength), m1 names its one play-money
market, m2 dates the 18% peak to November, w1 calls the bridge "known, now checked by Lean" rather than a success,
and 17 words came out for pace (502 to 485). Every slot kept its length (`PIN_TIMING`), so the score still fits.

Style: video 20261128a, voice 20261202a (Medi 2026-12-02a, pinned in `tools/voice/`), audio 20261129a's mix.
Known differences, on purpose: the view's own palette and type rather than the TRON default (as a viz clip does),
and the score is the series' own, **Seven Eighths**, not Lantern (the `pnp` row of `studio/series.json` in
joelisjoel/Saga is the one record of that choice). Credit on the end card.

## Music

- Stem: repo `dendroslabs.github.io`, `video/score-lab/out/pnp_tug.flac` at 2bee6c9 (branch
  `claude/adoring-volta-8f6a7s`), rendered by the music department from its cue in `joelisjoel/Saga`
  (`talent/music/cues/pnp_tug.py`, on `claude/music-department` until it merges) onto this `timing.json`; 48 kHz
  stereo, 190.5 s, -16 LUFS, unducked. Copy it to `audio/score_78.flac`.
- Mix (`MUSIC=house`): voice at -26.8 LUFS, music at -24 LUFS then x0.7, ducked by the voice
  (`sidechaincompress=threshold=0.017:ratio=6:attack=25:release=700:knee=4`); final -15 LUFS, true peak -1.5 dB.
  Measured: the voice sits 9.2 dB over the ducked music while she speaks; the music rises 7.8 dB between lines.
- AAC at 256 kb/s: at 160 or 192 the encoder lifts one voice transient (51.7 s) to -0.1 dBTP; at 256 it stays
  at -1.5.
- Credit: Music "Seven Eighths", written in code by Claude. Piano: Salamander Grand Piano by Alexander Holm
  (CC BY 3.0). Strings: VSCO 2 Community Edition by Versilian Studios (CC0). Double bass: D. Smolken (CC0).

## How it's made

The framework is the `video/pi` explainer's (dendroslabs/dendroslabs.github.io): `narration.json` → `tools/tts.py`
(Kokoro, slots rounded up to 120 bpm beats) → `tools/voice/apply.mjs` (Medi) → `scenes/ch0.js … ch5.js` and
`scenes/end.js` (pure functions of time) → `tools/render.mjs` → `tools/encode_vo.sh`.

- `src/field.js` draws the field from `data/tug_v2.json` (`../pipeline/build_tug_v2.py`, not committed) with the
  page's placement rules, so every dot, count, pull and statement on screen comes from the record; scenes only move
  the camera, fade layers and add labels. `draw(g, { tau })` shows the replay at a minute since Dec 7 07:00 UTC
  (`setTime`), with rings where lemmas are born, flashes where they are proved and red rings where they are refuted.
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
- **The lemmas behind each shot**, so anyone can check them against the record. Statements for the ones that aren't in
  the snapshot are in `data/titles_extra.json`. Records are at `data.pequalnp.com/data/lemma/<id>.<ref>.json`, with the
  ref taken from the program's node list.
  - f1, a lemma is born: og-24f6dd5190b9. e1, proved into the end zone: og-be90c2b6a6d3. e2, retired to the stands:
    og-6256506480e9.
  - w1, the bridge: og-d2582ed96c67 (ETH-IMPLIES-P-NE-NP; Impagliazzo-Paturi 2001 per its own statement), checked
    Dec 11, 15:17:42 UTC by an outside prover.
  - w2, Equal withdraws: Equal units whose status is withdrawn with a status change between 15:03 and 18:58 UTC on
    Dec 11 (1,245). "Answered anyway" means the question they serve was proved: 912 of the 1,245. Examples:
    og-16d429687d4d and og-0055db5a0277, two answered questions with 109 and 123 withdrawn lemmas under them.
  - w3, the grid rush: Not equal units born Dec 12, 00:00 to 10:34 UTC (5,661; births estimated as in "How it's made").
    At least 1,721 of them sit under questions about the 25-by-30 grid. The fourteen-rectangle question is in the
    grid lemmas' own statements, for example og-36024e6916f4 and og-9b227b2a42bc (AG25-COVER-AREA49 and -AREA50).
    Card: og-e69ce9fa40a1.
  - w4, the ceilings: "at most 52" og-8b58d4fbab4a, og-5107325b117a, og-f51002300a4c, og-68c735c7d4ae,
    og-03d1c0cf55cc, og-cacc8b2000ec, all refuted 10:02 to 12:01 UTC Dec 12; their "reaches 54" twins og-d8353f5ead3e,
    og-24cb6a2ceb02, og-71c81d5fedc1, og-b6c66d8b610b, og-f9d78161e9bc, og-7b345bb372d4, all proved.
