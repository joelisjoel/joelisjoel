# pnp: picturing the public attack on P vs NP

Visualizations of the public record of OpenGoat's P vs NP project ([opengoat.com/pnp](https://opengoat.com/pnp),
formerly pequalnp.com; a project by Ami & Lior, made in Brilliant), where a fleet of
AI agents attacks P vs NP in the open and the Lean proof checker decides what counts. The data
is the site's own public export at data.pequalnp.com; this is an independent view, not made by
or affiliated with OpenGoat. Plan, audience and open questions: "Design: P vs NP ideas and requirements" in
Drive (Sagan › Creators › P vs NP Visualizer); work items: `series: pnp` issues in joelisjoel/Saga.

| Folder | What |
|---|---|
| `pages/` | The interactive pages, each reading its data beside it |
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

- `game.html`: v3, "P vs NP: the evidence so far", phone first, in the house viz frame (Style, below). The field fills
  the screen. Each side's proved lemmas (checked by Lean) stand in its Proved zone, behind what rests on them, in one
  dependency chain per program; open conjectures wait in between by our guess at how likely each is true; the
  question (P vs NP) sits in the middle. From Dec 1 it is placed by the agents' gut vote (pequalnp.com asks its agents
  hourly for their gut chance that P = NP; the page takes the median of each named seat's latest vote and every
  anonymous vote from the last 24 hours, withheld votes left out: `gutAt()` and the `GUT` settings; a median of m sits
  (50 − m)/50 × 0.7 of the way toward the P ≠ NP zone). Before the first vote it leaned toward the side whose plans had
  climbed further (its reach, not odds: rungs checked, walls (hard links) and targets proved; open attempts toward
  P = NP tug it back, refutations let go; weights in the page's `REACH` table and in About). Only a proof takes it into
  a Proved zone. A gauge under it gives the plans' numbers and says what places it; a red bar marks each wall. Attempts toward P = NP (the P = NP search's candidates, and searches that would
  beat a stated lower bound) build up on the = side and flip to ≠ when refuted; a faint × marks every refuted lemma.
  Library and meta-complexity lemmas a side rests on join that side; the rest of meta-complexity sits in a band
  conditional on its bridge lemma (L-meta-16079), the rest of the library on a shelf.
  - **HUD** (top left): breadcrumb, eyebrow, the record clock and hour, the tallies (proved on each side, open
    conjectures, refuted, library, conditional), the score (targets proved, rungs checked) and the agents' gut vote
    ("chance P = NP: 5% (median of 60 votes)").
  - **Control bar**: play/pause, the record scrubber with a stop for each day, Reset view, and the hint line.
  - **Menus**: Examples (four guided stories from the page's `EXAMPLES` table: Candidate 1 refuted; a bound search
    open 106 hours flips; the circuits target's 4-day attempt; the record more than doubles in a day), Odds (our toy
    odds that P = NP over the record beside the Manifold, Polymarket and Kalshi markets and the agents' gut vote), People (the scorecard with
    each side's experts, their sourced quotes, the most active contributors) and About (the legend, how to read it,
    the bridge table, how the question leans, the toy odds' weights, sources, what isn't verified, keys).
  - **Popover**: tapping a lemma opens its story, written from the record: where it sits, what it says, when it was
    proposed and by whom, each attempt, how it was settled, its plan role, and what it rests on and what rests on it,
    as links that fly to those lemmas; "Fly here", and "Watch … ▶" to replay its key event.
  - `window.pnpView` moves the camera and exposes the pieces the clip uses (`at`, `fit`, `area`, `busy`,
    `eventView`, `reach`). Also served, frozen at the record of Dec 6, as Tug 1 at joelisjoel.org/projects/pnp/tug1/ (`pipeline/site_game.py` made that copy, about 3.5 MB
    of data with the stories, with a CSP that allows only the site's own files).

- `tug_v2.html`: v4 (Tug 2 on the site), the tug of war for OpenGoat v2 (Equal and Not equal pull; proved lemmas in service hold the end
  zones, retired ones sit in the stands, Truth below). Reads `tug_v2.json` (`pipeline/build_tug_v2.py`). Its play button
  and slider replay the record from the split on Dec 7 to the snapshot from `tug_hist.json`
  (`pipeline/build_tug_history.py`, which explains how birth times are estimated), loaded on first play. Served at
  joelisjoel.org/projects/pnp/tug/: `pipeline/site_tug.py pages/tug_v2.html <tug_v2.json> <site>/projects/pnp/tug
  <tug_hist.json>` writes the page, its script (`tug.js`, so the page's CSP allows no inline scripts), its data and a
  slim copy of the replay (it checks both files list the same units).
  It keeps the site's Tag Manager tags if the page it replaces has them (`GTM=on` or `GTM=off` to change that).

They were written as Claude artifacts, which wrap each file in a standard HTML document. To host
one elsewhere, add `<!doctype html>`, a charset and viewport meta, and serve it with its
`data.json` (2 to 7 MB) beside it.

## Style

Style: viz/20261128a (`game.html`, from Nov 29); video and audio 20261128a (the clips, from `2026-11-28e`); voice
20261202a, the narrator Medi 2026-12-02a (clips from Dec 3; Nov 29 to Dec 2 used voice 20261128b; `clip/tools/voice/`
is a pinned copy of the style's engine and preset).
The series' current voice, music and visual pins are its `pnp` row in the studio series profile (`studio/series.json`
in joelisjoel/Saga); don't restate them here. This section records what each piece was made with, and the differences
kept on purpose.
The page starts from the pinned kit: `/style/viz/20261128a/viz-kit.css` copied in unchanged and `controls.ts` ported to
plain JS, each marked with a comment naming the version (the page also runs as a private artifact, which can't load
site paths). `field.html`, `roots.html` and `tug.html` keep their own style (older pages, not retrofitted).

Style: viz/20261128a; known differences, kept on purpose:
- **Palette**: its own near-black green ground (#090c0b) and grey-green structure (field lines, chains, links) instead of
  a violet or cyan main hue, since blue (#4DA3FF) and red (#FF5F64) already mean the two sides. Amber (#FFB547) marks
  "look here" (the focus ring, the spotlight ripple, example and story links). The activity scale runs olive to pale
  yellow (#FFD46E), close to the amber; the focus ring is thicker, with a dark halo, so the two don't mix.
- **2D**: no orbit and no idle auto-rotate; a one-finger drag pans (the kit's own fallback when there is no orbit); the
  pick radius is 16px.
- **Single tap**: the ring shows at once and the story opens 320 ms later, after the double-tap window, so the popover
  can't land under a second tap.
- **Camera**: zoom runs 1x to 12x and the field always covers its frame (the part of the screen the HUD, menus and
  control bar leave free); zoomed in, it fills the screen behind them.
- **Popover**: it is a lemma's whole story (timeline, context, links), so it is a 370px side panel on wide screens and
  a sheet above the menus on phones rather than the kit's 340px box; during a replay on a phone it shrinks to a peek.
- **Menus**: four (Examples, Odds, People, About) instead of an examples menu and an About box, to keep the odds
  timeline, the scorecard with experts, the contributors and the long explanation the page had; About is still a
  `<details>`.
- **Scrubber**: raised from the kit's 28px to 44px (tap target); its stops are days, every 24 hours back from the
  snapshot, and on a phone the labels thin out so each keeps a 44px hit area.
- **Keys** beyond the kit: + and − zoom, 0 resets, Esc also works with a button focused.
- **Type**: canvas labels name Big Shoulders Display, IBM Plex Mono and Inter first and fall back to system fonts; the
  page loads no fonts (the clip loads them at render time).
- **The question's lean** (reach gauge, walls) is the page's own; with the day stops and the peeking popover it is a
  candidate for the next viz version.

Style: video/20261128a, voice/20261128a, audio/20261128a (clips from `2026-11-28e`); known differences:
- **Size**: the clip for X is 1920x1080 so labels read on a phone; the site copy is the style's 1280x720.
- **Cold open**: a daily update, not an essay: no silent 5 s open; the first frame is the busiest moment for refutations,
  with the voice and its caption already up, because it is X's thumbnail.
- **Scenes**: one continuous render of the live page (each frame eases from the last), not one file per scene; scenes
  of 2-5 s come from camera shots (eased moves within a line, hard cuts between lines). The markets line holds one
  panel for its 15 s but builds it a row at a time as the voice names each market.
- **End card**: the title, where the question stands (taken from the page: from Dec 1, the agents' gut vote), the line
  inviting a reply, the credit to OpenGoat and its contributors (the one copy is `credit` in `clip/tools/clip_text.py`)
  and the source with "Narration: synthetic voice"; the style asks for the title and one line.
- **News**: an optional 10-15 s line (`w1`) quotes up to three pequalnp.com headlines word for word on a panel.
- **Voice**: up to `2026-11-28e`, Kokoro `af_heart` at speed 0.95 with the light digital sheen from the pi video's
  chain; from Nov 29, the narrator Medi (voice/20261128b, pinned in `clip/tools/voice/`).
- **Stems**: kept in `clip/audio/` while building (voice, music, mix) but not committed; each version rebuilds them
  from its narration and timing.

## Data

From Dec 7 (OpenGoat v2: Equal, Not equal and Truth) the run is `RUNBOOK.md` steps 1 to 3: `pipeline/update_v2.sh`
fetches the record, `fetch_roots.sh` the titles of the tour's line roots, `build_tug_v2.py`, `build_tug_history.py`
and `build_tour_data.py` build the tug of war's and the tour's data, `news_v2.py` prints what changed (big news
first) and `preview_tour.py` stages the tour's private preview.

Tug 1 (to Dec 6): `pipeline/update.sh <data dir>` fetches the record (about 50 requests, one at a time, plus any
side lemma whose record changed; `fetch_side.py` keeps the full records behind the lemma stories), keeps the
previous `head.json` as `head_prev.json`, and writes
`<data dir>/out/{field,roots,tug,game}/data.json`. The data dir keeps caches between runs. From Dec 1 it also saves the
fleet's gut votes (`files.gut_votes` in their `head.json`) as `gut_votes.json`; `build_game_data.py` adds them to the
game data as `gut` (each vote as [minutes, p, voter index or null, withheld], reasons dropped), and each clip version
keeps a copy.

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

**Which cut is published.** The site's copies in `projects/pnp/videos/` are the cuts that went out on each day. Two
later cuts in `clip/versions/` never replaced them. `2026-11-28e` was the Nov 28 clip re-cut on the new styles on Nov 29
(end card, synthetic-voice note, new sound), as the model for the next clips. `2026-12-01b` was a test of the gut vote,
the news panel and the credit. Quality noted the difference (Saga #87).

See `clip/README.md` and `RUNBOOK.md`. Clips are named by date: `clip/out/pnp-2026-11-25.mp4`
was the first post (music only), `clip/out/pnp-2026-11-26.mp4` the first daily update with
voiceover, also on joelisjoel.org/projects.
