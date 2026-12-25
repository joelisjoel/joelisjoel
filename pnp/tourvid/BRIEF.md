# Brief for the scene builders: P vs NP tour videos

Seven narrated explainers, about 3 minutes each, one per chapter of the P vs NP guided tour
(`pnp/pages/tour.html`, sections `#where #kinds #neq #eq #styles #champs #watch`). Each one goes deeper than the page:
the narration explains the idea, and **your pictures make it click**. One builder per video.

## Your job

Write `vN/scenes/c0.js … cK.js` for your video N, one file per chapter id in `vN/narration.json` (`end.js` is done).
Nothing else: don't edit `src/`, `tools/`, other videos, or the narration. If you need a helper, put it in
`vN/scenes/lib.js`. Don't render full frames, encode or commit; the lead does that.

## Read first

1. `vN/narration.json` and `vN/timing.json`: every line, its id, its start and its slot length. Line ids are your shot keys.
2. The tour chapter your video covers, in `pnp/pages/tour.html` (HTML + `pnp/pages/tour.js`): its pictures are a
   good starting point (the ladder, the bolt and the staircase, the glance bars, the watch lamps), but the video should
   show more, and move.
3. `pnp/tour/RESEARCH.md`: the facts behind each line (fact ids are in comments in `_gen/scripts.py`). Anything you put
   on screen beyond the narration must come from there, with its fact id in a code comment.
4. `src/series.js` (shared helpers), `src/g.js` (drawing), `src/ease.js`, `src/tokens.js` (palette, fonts),
   `src/player.js` (the scene contract, captions, chapter stamps), and for the tug of war `src/field.js`.
   `pnp/explainer/scenes/*.js` is the previous video in this series: a worked example of the kit.

## The scene contract

```js
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, clamp } from '../../src/ease.js';
import { ground, para, quote, figure, rope, titleCard, TD, fmt, SIDE } from '../../src/series.js';
export default { id: 'c1', shots: { b1: [drawA, { draw: drawB, w: 2 }], b2: [drawC] } };
// draw(g, s): s = { t, dur, p, lt, lp, line, chapter, T, frame } — t/p within the shot, lt/lp within the line.
```

- The first chapter's `t0` line is a 3-second silent title slot: use `t0: [titleCard(N)]`.
- A line's slot is split among its shots by weight `w` (hard cuts; `wipe: true` for a quick wipe).
- **Shots are pure functions of time.** No state carried between frames, no `Math.random` (use `rng(seed)`).
- Scenes load with top-level `await` allowed (series.js already fetched `TD`, the tour's data). `field.js` fetches the
  tug-of-war data on import; import it only if you use it.
- The page renders at 1920x1080. Keep each frame under about 60 ms: no thousands of `shadowBlur` draws, cache heavy
  dot fields on an offscreen canvas built once at module load (that's not frame state).

## Layout rules

- **Captions** are burned in at the bottom (centre, baseline about y = 1016, up to two rows, so up to about y = 900 is
  covered while a line is spoken). Keep everything you need read **above y = 880**.
- **Chapter stamp**: the first 1.8 s of every chapter after the first, a tab sits top-left (x 64–700, y 64–128).
  Keep that corner clear then.
- Type: titles in `font: 'title'` (Big Shoulders), statements in `'sans'` (Work Sans), labels and numbers in `'mono'`.
  Nothing smaller than 28 px. Few, large, confident shapes; one idea per shot; text never collides with shapes.

## Look

The series look is the tug of war's night pitch, printed rather than neon (`GLOW` is near zero): ground `C.bg`, faint
grid, **Equal blue `C.eq`, Not equal red `C.neq`**, amber `C.amber` for "look here", pale `C.tru` for Truth, muted
`C.muted` for secondary text. Motion is purposeful: things build as they're named, a highlight lands on the word.
Draw real things: circuits as gates and wires, a ladder as rungs with years, a proof as a chain of steps, a
counterexample as one red input, a barrier as a wall. Avoid decoration that carries no meaning.

## Content rules (non-negotiable)

- Every number on screen comes from data: `TD` (tour.json) or `field.js` (tug_v2.json), computed in code. Outside
  figures (years, poll percentages, 3.1n …) only as stated in RESEARCH.md, with the fact id in a comment.
- Never show or imply that any number of lemmas or steps proves either side. Counts are effort, not evidence.
- The autumn-2026 results are **claims**: "claimed", "would refute", "human review under way". VP ≠ VNP does not imply
  P ≠ NP.
- "Likely to succeed" only as what named experts said, with the year.
- Truth is a program, not a team. Write "Ami & Lior". No contributor usernames, no personal details of anyone.
- OpenGoat's own news is "their report", not checked by us.

## Sync

Reveals should land on the words. Measure where words fall in `vN/audio/vo_medi/<id>.wav` (for example find the
silences with Python and `soundfile`, or estimate from the text's proportion of the line's `speech` length) and key
your reveals to `s.lt` (seconds into the line). The narration starts at the line start; `speech` is its length.

## Check your work

```bash
cd pnp/tourvid
V=vN node tools/preview.mjs --chapter c1 --n 12          # contact sheet: vN/out/preview-c1.png
V=vN node tools/preview.mjs --chapter c1 --times 2,6.5 --full   # full-size frames next to it
```

**Read the PNGs** (the Read tool shows images) and fix collisions, cut-off text, empty frames and anything under the
captions. The preview prints page errors; there must be none. Check every chapter, then the whole video
(`--n 24` without `--chapter`).

## Report

When done, reply with: the shots per chapter in a line or two each, any fact you added on screen (with its id), anything
you were unsure about, and the paths of the contact sheets you checked.
