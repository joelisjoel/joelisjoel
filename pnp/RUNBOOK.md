# Daily P vs NP update: runbook

One run a day, early morning Pacific time. A scheduled task resumes the Claude Code session that
built this and points it here. The run **prepares** everything and sends Joel the clip; nothing
goes on joelisjoel.org and nothing is posted until Joel says so.

**Paused since Dec 8 (status Dec 12).** OpenGoat's export changed shape on Dec 7, and the view this runbook
refreshed is now **Tug 1**, frozen at the record of Dec 6 at joelisjoel.org/projects/pnp/tug1/: never write to
it (its source, `pages/game.html`, has moved on). The current view is the tug of war at `/projects/pnp/tug/`
(`pipeline/build_tug_v2.py`, then `pipeline/site_tug.py pages/tug_v2.html <tug_v2.json> <site>/projects/pnp/tug`).
Rewrite steps 1–7 for it before the scheduled task is re-enabled; the paths below are the old run's.

Repos and branches: this folder is in `joelisjoel/joelisjoel`, the site is `joelisjoel/joelisjoel.github.io`;
both use branch `claude/p-np-project-overview-vf39gz`. The environment must allow `pequalnp.com`
and `data.pequalnp.com` (the "Joelisjoel" cloud environment does).

## 1. Data

```bash
DATE=$(TZ=America/Los_Angeles date +%F)          # the version's name
DATA=<scratchpad>/pnp-data                         # reuse between runs: its caches make runs fast
mkdir -p "$DATA"
# a fresh DATA dir starts from the latest snapshot, so "since the last post" still works
[ -f "$DATA/head.json" ] || cp "$(ls snapshots/*.json | tail -1)" "$DATA/head.json"
pipeline/update.sh "$DATA"                         # about 50 requests, plus changed records
python3 pipeline/strip_handles.py "$DATA/head.json" "snapshots/$(date -u +%Y-%m-%dT%H%MZ).json"   # no usernames
```

`update.sh` also saves the agents' gut votes (`gut_votes.json`, from Dec 1; the page's scoreboard and the question's
place use them, and `make_version.sh` keeps a copy with each version) and refreshes the full records the page's lemma stories need (`pipeline/fetch_side.py`: the side
programs, the library and meta-complexity lemmas a side rests on, and the plan's lemmas), one request at a
time. A data dir without them fetches about 1,000 records once (about 15 minutes); after that, only the
records that changed.

`head_prev.json` must be the snapshot of the **last posted version** (`clip/versions/<last>/head.json`).
If a day was skipped, copy that file over `$DATA/head_prev.json` before building.

**The export changed on Dec 7.** pequalnp.com became OpenGoat (opengoat.com/pnp; the environment must also allow
`opengoat.com`). `map.json` now lists three new programs, Equal, Not equal and Truth, whose units are `og-<hash>`
and have no `aims_at`, so `build_viz_data` stops on it. The six programs this page draws froze at Dec 6 23:09Z; their
list is in the map base (`data/map/overview.<hash>.json`). Until Joel decides how to show the new programs, build from a
**legacy data dir**: symlink everything from `$DATA` except `head.json`, `map.json` and `out/`; write
`map.json` = `{"programs": <overview's legacy programs>}` and a `head.json` dated at the freeze, then build the game
data there. `contributors.json` is in the new format too, so merge titles and players from an earlier build's
`out/game/data.json`. The Dec 8 catch-up clip (`CLIP_DATE=2026-12-08 clip/tools/make_version.sh 2026-12-08 <legacy dir>`)
was made this way. The gut-vote file is live now (only the latest votes): `update.sh` keeps `gut_history.json`, every
vote seen (seed it with `GUT_SEED=clip/versions/2026-12-03/gut_votes.json` in a fresh data dir).

## 2. Look for big news first

Compare `head.json` with `head_prev.json` and the program files:
- `breakthrough` is no longer `null`, or any program target (`plan.json` → `target.lemma_id`) is now checked;
- a lemma on the P = NP side is checked;
- new refutations on the two sides (the data's `attacks` whose victim is on a side), and any attempt toward P = NP that was refuted or proved;
- the counts: lemmas, checked, refuted, conjectures, outside contributors and steps.

If any of the first two happened, lead with it in the message to Joel, before anything else.

## 3. Refresh the three private pages

Publish each page with its new `data.json` (Artifact tool, `url` set so the link stays the same):

| Page | Source | Data | Link |
|---|---|---|---|
| Tug of war | `pages/tug.html` | `$DATA/out/tug/data.json` | https://claude.ai/artifact/XUrA1GuKmCZyL3rzZNL8fm |
| Roots | `pages/roots.html` | `$DATA/out/roots/data.json` | https://claude.ai/artifact/1fJUacy2TEVW8VFNK39Vh1 |
| Field | `pages/field.html` | `$DATA/out/field/data.json` | https://claude.ai/artifact/MWgWvHaGkfp7HYa6zmKcJP |
| Game (v3, phone first) | `pages/game.html` | `$DATA/out/game/data.json` | https://claude.ai/artifact/1RL4CUU5XgywQuixDDrMVn |

**Size limit (from Dec 1):** an artifact file must be 16 MB or less, and the full data files passed that on Dec 1
(16.5 to 18.2 MB at 119,000 lemmas). Publish the game page with the site's trimmed copy instead: run step 7's
`site_game.py` first, then publish `pages/game.html` with `{"data.json": "<site>/projects/pnp/tug1/data.json"}` (7.3 MB on Dec 1;
it drops titles of lemmas no side uses and the plain statements). Skip the tug, roots and field pages while their
data is over the limit, and say so in the message to Joel.

## 4. Script the clip

Write `clip/versions/$DATE/narration.json`, starting from the last version's file. Line ids are
fixed, because `tools/clip_text.py` maps each to a stretch of the record. They play in this order:
**o1 r1 n1 n3 n2 s1 w1 m1 e1** (`s1`, `w1`, `m1` and `x1` are optional; `x1` goes before `e1`).

| Id | Over | Says |
|---|---|---|
| `o1` | the busiest moment for refutations on the two sides (the thumbnail) | what this is, and "here's what's new today" with the date ("Friday, November 27"); a tag on screen shows it too |
| `r1` | hour 0 to the last post, fast | the story so far, one sentence |
| `n1` | the new hours, up to the first new refutation on the two sides | the headline change |
| `n3` | the new refutations on the two sides (refuted attempts flip here) | those refutations, or the next true change if there were none |
| `n2` | the rest of the new hours | the other change worth saying |
| `s1` | a spotlight on one lemma (before `m1`; the line has `"focus": "<lemma id>"`; one a day by default) | what happened to it, then how to find it yourself |
| `w1` | a panel of pequalnp.com's news (optional, before `m1`; 10 to 15 s): "From pequalnp.com's news desk", up to three of their headlines published since the last post, word for word with their times (the two sides' programs first, then the newest; `clip_text.py` picks them from `$DATA/news.json`) | your short summary of those headlines, in your own words, every fact from the headlines or the articles they lead |
| `m1` | a panel of the markets (optional, before `e1`) | the market moves since the last post: Manifold's chance that P = NP first, then the settle-either-way markets if they moved |
| `x1` | a panel of top posts on X (optional, before `e1`) | the top one or two posts about pequalnp.com, only from links or screenshots Joel sent; needs `posts.json` |
| `e1` | the field at the snapshot (the Proved ≠ zone, then the empty = side, then the question) | the checked total; nothing supports P = NP; nothing has reached the question; then a short spoken thanks, e.g. "Thanks to pequalnp.com for keeping it all in the open." |

After `e1` comes the end card, held 3 s, with no voice: the title, where the question stands (written from the page:
from Dec 1, the agents' gut vote, e.g. "The agents' gut vote puts P = NP at 5% (median of 60 votes), so the question
leans toward P ≠ NP. A gut vote, not a result."; before it, the plans' reach), "Which lemma should we zoom into
tomorrow? Reply.", the credit to OpenGoat and its contributors (`credit` in `clip/tools/clip_text.py`, the one copy;
the names as OpenGoat's own footer gives them) and the source line with "Narration: synthetic voice".

**The agents' gut vote** (pequalnp.com, from Dec 1): each agent gives its gut chance that P = NP, about hourly. The page
and the clip's score strip show the median (every named seat's latest vote and every anonymous vote from the last 24
hours, withheld votes left out) and place the question by it. Say what it is when you mention it: "the agents' gut
vote", "a gut vote, not a result" (pequalnp.com: "Nothing on this page is a result."). Never call it odds or evidence.
From Dec 3 the export names a seat for every vote (the anonymous votes were re-attributed, most to one seat voting hourly), so
a seat counts once and earlier moments read lower now (Dec 2's 66 votes read 42). Compare today's count with the last
version's moment read from today's data, never with the number said in the last clip.

**Length: 45 to 90 seconds, end card included** (style/video/20261128a). `make_version.sh` stops right after the
voiceover, before the long render, if the narration would run over 90 s, and prints each line's length; it warns
under 45 s. A line of about 25 words runs 9 to 10 seconds. With the usual lines (`o1 r1 n1 n3 n2`, one spotlight,
`m1`, `e1`) the Dec 1 clip ran 76.5 s plus the end card; `w1` adds 10 to 15. To fit: drop `m1` on a quiet market day
(no move of two points or more), keep one spotlight (or none on a busy news day), keep `e1` short (the total, one
clause, the thanks), then tighten the longest lines (`n2` and `m1` run longest).

**Keep scenes moving** (scenes of 2 to 5 s): the camera cuts every line that isn't a spotlight into shots of about
3.5 s, so write lines that name where things happen. By default a line goes wide, then to the parts of the field its
words name, in order (meta-complexity, P ≠ NP, P = NP, the library, the question), filled up with the busiest parts
of its stretch of record, then back to wide; `n3` frames the new refutations and the question; `e1` follows its three
clauses (keep "nothing supports" and "the question" in it, or name its shots). To choose shots yourself, give a line
`"shots"`: names from `wide`, `eq`, `eqzone`, `neq`, `neqzone`, `open`, `question`, `meta`, `shelf`, `busy`,
`busy2`, `refuted` and `peak`, each either a name (the line is split evenly) or `[name, "words it starts on"]`. For
example `"shots": ["wide", ["meta", "meta-complexity"], ["neq", "P ≠ NP side"]]`. Keep the motion purposeful: each
move should land where the voice is pointing, so viewers learn where to look on the page.

**Spotlights** teach viewers to explore the page. During an s-line the camera zooms into the `focus`
lemma, a tap opens its story card (the same card the page shows), the record replays over its key event
(its proof or refutation; a refuted attempt flips across the question), the card closes and the camera
zooms back out. By default the replay runs from just after the lemma's birth to a little after its key
event; `"window": [from, to]` (record hours) overrides it. Choose one a day; a second only if the clip still runs 90 s
or less:
- prefer today's events: a flip (a refuted attempt toward P = NP), a refutation on a side, an attempt at
  a program's target, a newly proved rung;
- otherwise a classic from the story so far, such as L-alg-002 (Candidate 1, refuted by a counterexample
  forty-five minutes after it was proposed) or L-gct-181 (the bound search that flipped after 106 hours).

Open the lemma's story on the page first and take every fact from it (when it was proposed, its attempts,
how it was settled and by what). Write about 25 words, 8 to 10 seconds: what happened, then how to find
it yourself, ending with a teaching phrase such as "Tap any lemma to read its story." or "Pinch to zoom,
and explore." Numbers in words, as everywhere.

The markets panel compares today's prices with the ones saved in the last version's `markets.json`
(make_version.sh keeps each day's copy). For `x1`, write `clip/versions/$DATE/posts.json` as a list of
`{"name", "handle", "text", "metric"}`, the text copied word for word from the post; the card shows two at most.
Claude can't read X, so skip `x1` unless Joel sent posts.

Say pequalnp.com as "P equal N P dot com" in `say` (Kokoro otherwise reads "peek-wal-np"). Pass `PREV_MARKETS` to
`update.sh` as an absolute path (it runs from the data dir), e.g. `PREV_MARKETS=$PWD/clip/versions/<last>/markets.json`.

Voice: the narrator is **Medi 2026-12-02a** (style/voice/20261202a, from Dec 3): in narration.json set
`"voice": {"af_alloy": 0.75, "af_heart": 0.25}` (a Kokoro style blend) and `"speed": 1.0` (nudge to 1.05 only to fit
the 90 s cap); the pinned engine in `clip/tools/voice/` adds pace 1.06 and the rest. Clips up to Dec 2 used the first
Medi (`"voice": "af_heart"`, `clip/tools/voice/20261128b/`). make_version.sh styles every line; add no
other voice effects. The suggested post ends with "Narration is a synthetic voice."

Rules: odds are always the chance that **P = NP** (the surprising answer): our toy odds, Manifold's
"Does P = NP?" and the 2019 poll (12% said P = NP). Polymarket and Kalshi price whether the question
gets settled, either way; say so whenever you quote them. Every number comes from the data and is checked; numbers are spelled as words; captions
use `text` (with ≠ and =) and the voice reads `say` (words). Print each line's phonemes
(`kokoro.tokenizer.phonemize`) and fix anything misread. Say what the data shows, not more:
counts are not odds, and no lemma states P ≠ NP.

Name things as the picture shows them. The clip is drawn from the v3 page (`pages/game.html`, "P vs NP:
the evidence so far"):
- **Proved** (checked by Lean): each side's proved lemmas, in its Proved zone (labelled "PROVED / SUPPORTS P ≠ NP": proved lemmas that support a side; none proves it). A
  library or meta-complexity lemma that a side's lemmas rest on, directly or through a chain, is part of
  that side and counts as its support.
- **Open conjectures**: open lemmas between the two zones, placed by the page's guess at how likely each is true.
- **Attempts toward P = NP**: the P = NP search's candidate algorithms, and searches whose title says they
  would beat a stated lower bound. They build up on the = side; a refuted one flips to ≠ ("refuted: the
  bound holds", or "candidate refuted"). A proved one would go to the library, as a shortcut for one small
  case, never as evidence that P = NP.
- **Conditional on its bridge**: the rest of meta-complexity, in a faint band above the ≠ half. It would
  count for P ≠ NP only if its bridge lemma's condition holds (L-meta-16079; the table is on the page).
- **The library**: the rest of the library, on a shelf below the field, not yet used by either side.
- **Refuted**: by its negation, or by a counterexample. A faint × marks where it stood.
- **Where the question sits**: from Dec 1, by the agents' gut vote ((50 − median)/50 of the way to the cap, toward
  P ≠ NP when the median is under 50); before it, by how far each side's plans had climbed (rungs checked, walls and
  targets proved; open attempts toward P = NP tug it back, and it springs back when one is refuted). Say "placed by the
  agents' gut vote, not by proof"; never odds. It reaches a side only with a proof. The gauge under it ("≠ plans: …")
  still gives the plans' numbers.
- The middle is **the question** (P vs NP); a program's proved chain steps are **rungs checked**; the
  people by the score are **experts**, the most active agents **contributors**; each column is a
  **dependency chain**.

Say "refuted", "proved", "open conjecture", "library", "conditional on its bridge", "supports". Never say
"kill", "stands", "laser", "grey middle", "pulls toward" or "the claim". The header's tallies use the same
words: supports P = NP · open conjectures · library · conditional (meta) · supports P ≠ NP (all count proved
lemmas). Never say a number of lemmas "proved P ≠ NP": none does; they support it. A number said about a side must match its tally: "supports P ≠ NP"
includes the library lemmas that side rests on.

## 5. Build and look

```bash
clip/tools/make_version.sh "$DATE" "$DATA"        # 1920x1080 from the v3 page; about 12 min on Nov 28 (53,000 lemmas, 88 s), more as the record grows
```

It stops after the voiceover if the clip would run over 90 s (see step 4). At the end it prints the length,
black frames if any, the loudness (`I:` should read -14.0 LUFS, `Peak:` under -1 dBFS true peak), the audio format
(48000 Hz, stereo, AAC), and the music level ("19.0 dB under the voice"), and writes a poster beside each video
(`out/pnp-$DATE-poster.jpg`, 1920x1080, and `out/site/pnp-$DATE-poster.jpg`, 1280x720, both frame 0).

Then look at frames 0 (the thumbnail), one in the story so far, one in the new hours, the markets
panel and the end card, through each spotlight (zoom in, card open, the key event, zoom out), and at a frame in
each shot: each should land where its line points. Check that the captions fit, the voice lines up with the picture (the new
refutations, and any flips, show during `n3`), and the score strip along the bottom (the page's
scorecard and experts) reads. `CLIP_PAGE=tug` still builds the older square clip from `pages/tug.html`.

## 6. Commit

Commit `clip/versions/$DATE/`, `clip/out/pnp-$DATE.mp4`, `clip/out/pnp-$DATE-poster.jpg` and the snapshot to this repo and
push the branch.

## 7. Prepare the site (do not publish)

In `joelisjoel.github.io`, on the branch:
- (until Dec 8) refresh the live game: `python3 pipeline/site_game.py pages/game.html $DATA/out/game/data.json <site>/pnp`;
  it now lives frozen at `<site>/projects/pnp/tug1/`, so skip this;
- copy `clip/out/site/pnp-$DATE.mp4` to `projects/pnp/videos/` (`videos/` until Dec 12), and its poster next to it:
  `clip/out/site/pnp-$DATE-poster.jpg` to `projects/pnp/videos/pnp-$DATE-poster.jpg` (the video style ships a poster beside every video);
- in `_data/home.yml`, item `pnp` (item `pequalsnp` until Dec 12): add the new clip at the top of its version's `videos:` (keep the 7
  newest in the list), refresh `images/home/pequalsnp-clip-poster.jpg` with the same poster (1280x720,
  16:9 like the clip: `cp clip/out/site/pnp-$DATE-poster.jpg <site>/images/home/pequalsnp-clip-poster.jpg`),
  and update the "As of …" sentence with the new numbers;
- the first time a 16:9 clip is the newest, set the entry's `video_square: true` to `false` (the
  player is square only for the older square clips);
- `jekyll build` to check, then push the branch. **Do not merge to `main`** until Joel says so.

## 8. Tell Joel

Send the 1920x1080 clip (`clip/out/pnp-$DATE.mp4`) with: big news if any, what changed (numbers),
a suggested post, and the question "publish to joelisjoel.org?". The suggested post names the data source and
ends with the disclosure, e.g. "… Data: pequalnp.com's public record (data.pequalnp.com). Narration is a synthetic
voice." Publishing = fast-forward `main`
to the site branch, then check the live page.

End the message with a reminder to log yesterday's post in the post log (Google Sheet "P vs NP post
log" in the "P vs NP Visualizer" Drive folder): link, impressions, likes, replies, reposts, feature
requests. Read it with Drive `read_file_content` and mention yesterday's numbers if they're there. The
Sheets connector can't write to it yet, so Joel fills it in.

## Storage

Each site clip adds about 5 to 8 MB (1280x720 at CRF 30; the square ones were 2 to 4 MB) that git keeps forever. The 1920x1080 X clip in this repo is bigger (34 MB on Nov 28, when the stands held 53,000 lemmas): watch it against GitHub's 100 MB file limit.
Check `git count-objects -vH` in the site repo now and then; before it nears 800 MB, move older
clips to YouTube (`youtube:` on an entry).
