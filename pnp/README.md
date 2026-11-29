# pnp: picturing the public attack on P vs NP

Visualizations of the public record of [pequalnp.com](https://pequalnp.com/), where a fleet of
AI agents attacks P vs NP in the open and the Lean proof checker decides what counts. The data
is the site's own public export at data.pequalnp.com; this is an independent view, not made by
or affiliated with pequalnp.com.

| Folder | What |
|---|---|
| `pages/` | Three interactive pages, each reading a `data.json` beside it |
| `pipeline/` | Refreshes the record and builds each page's `data.json` |
| `clip/` | Daily video clips of the record for X, with voiceover; one folder per version. From Nov 28, 16:9 (1920x1080) and drawn from `game.html`; square (1080x1080, from `tug.html`) before |
| `snapshots/` | The record's `head.json` from every data run (counts, for "what changed") |
| `RUNBOOK.md` | The daily update, step by step |
| `mirza/` | The record drawn like Mirza's map of the Riemann proof: dots, threads, height by chain length (started) |

## The pages

- `field.html`: v0, a football field. Lemmas pull left (P = NP) or right (P ≠ NP) by the answer
  their program aims at, with distance from midfield set by plan role; height is time.
- `roots.html`: v1, root systems under the ground. Each program's target sits under the surface,
  its chain is the taproot and its themes are side roots; known results are bedrock. Plays back
  growth over time, with a toy confidence meter whose weights are on the page.
- `tug.html`: v2, a tug of war. One rope per theme; open claims at the front and checked ones
  behind, every lemma in front of what it rests on; color is activity; kills are lasers fired by
  each refuted lemma's negation twin; the claim is the knot at midfield.

- `game.html`: v3, "P vs NP: the evidence so far", phone first. Each side's proved lemmas (checked by Lean) stand
  in its Proved zone, behind what rests on them, in one dependency chain per program; open conjectures wait in
  between by our guess at how likely each is true; the question (P vs NP) sits in the middle. Attempts toward
  P = NP (the P = NP search's candidates, and searches that would beat a stated lower bound) build up on the =
  side and flip to ≠ when refuted; a faint × marks every refuted lemma. Library and meta-complexity lemmas a
  side rests on join that side; the rest of meta-complexity sits in a band conditional on its bridge lemma
  (L-meta-16079), the rest of the library on a shelf. Below: a score (targets proved, rungs checked), experts
  with sourced quotes, the most active contributors, and a timeline of our toy odds that P = NP beside the
  Manifold, Polymarket and Kalshi markets. The field zooms (pinch, double-tap, ctrl + scroll, 1x to 12x) and pans,
  and tapping a lemma opens its story, written from the record: where it sits, what it says, when it was proposed
  and by whom, each attempt, how it was settled, its plan role, and what it rests on and what rests on it, as links
  that zoom to those lemmas. `window.pnpView` moves the camera (the clip's spotlights use it). Also served at
  joelisjoel.org/pnp/ (`pipeline/site_game.py` makes that copy, about 3.5 MB of data with the stories).

They were written as Claude artifacts, which wrap each file in a standard HTML document. To host
one elsewhere, add `<!doctype html>`, a charset and viewport meta, and serve it with its
`data.json` (2 to 3 MB) beside it.

## Data

`pipeline/update.sh <data dir>` fetches the record (about 50 requests, one at a time, plus any
side lemma whose record changed; `fetch_side.py` keeps the full records behind the lemma stories), keeps the
previous `head.json` as `head_prev.json`, and writes
`<data dir>/out/{field,roots,tug}/data.json`. The data dir keeps caches between runs.

What the data does and doesn't say:
- Program sides come from each program's `aims_at`. The P = NP search's checked steps are lower
  bounds it used to refute its own candidate algorithms, so the pages put them on the P ≠ NP side; the
  candidates themselves are attempts toward P = NP. `game.html` also moves library and meta-complexity
  lemmas to the side whose lemmas rest on them (through the record's `edges`, where `[a, b]` means a rests on b).
- Themes are keyword rules over the site's search index (`pipeline/build_roots_data.py`).
- The lemma that refuted another is named in the record for the programs aiming at an answer; for
  library and meta-complexity lemmas it is matched as the adjacent lemma checked in the same minute
  (true in every case sampled).
- No lemma in the record states P ≠ NP. P = NP appears as "SAT is in P" (L-alg-001), equivalent
  to it by two checked library lemmas.

## The clip

See `clip/README.md` and `RUNBOOK.md`. Clips are named by date: `clip/out/pnp-2026-11-25.mp4`
was the first post (music only), `clip/out/pnp-2026-11-26.mp4` the first daily update with
voiceover, also on joelisjoel.org/projects.
