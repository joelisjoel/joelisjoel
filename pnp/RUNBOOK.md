# Daily P vs NP update: runbook

One run a day, early morning Pacific time, once the daily clips restart. The run **prepares** everything and sends
Joel the clip; nothing goes on joelisjoel.org and nothing is posted until Joel says so.

**Dec 29 on: the daily videos are back, made another way.** One folder a day in `tourvid/` (`d1229` …): `python3 _gen/daily.py d1229`,
`tools/daily.sh d1229`, then `pipeline/site_daily.py <site repo> d1229`. The week's questions are in `tour/PLAN.md`, backlog 13.

**Status Dec 26: steps 1 to 3, 6 and 7 work for the tug of war; the daily clip (steps 4 and 5) is not built yet**
(PLAN backlog 13). The daily clips stay parked until it is, and until a side moves again: both sides' maps have not
changed since Dec 13, 15:16 UTC, so a clip of the new hours would have nothing to replay. The run that refreshed
**Tug 1** (frozen at the record of Dec 6, joelisjoel.org/projects/pnp/tug1/; never write to it) is in this file's
history before Dec 26. The guided tour (`pages/tour.html`) refreshes with step 1 and is previewed privately; it is not
on the site yet.

Repos and branches: this folder is in `joelisjoel/joelisjoel` (public), the site is `joelisjoel/joelisjoel.github.io`;
both use branch `claude/p-np-project-overview-vf39gz`. The environment must allow `data.pequalnp.com` (OpenGoat's data
host; the project itself is at opengoat.com/pnp, "a project by Ami & Lior").

## 1. Data

```bash
DATE=$(TZ=America/Los_Angeles date +%F)          # the version's name
DATA=<scratchpad>/og                               # reuse between runs: its caches make runs fast
mkdir -p "$DATA"
cp tour/data/tour.json "$DATA/tour_prev.json"      # for step 2, before the rebuild writes over it
pipeline/update_v2.sh "$DATA"                      # head, map, the four programs, contributors, open records
pipeline/fetch_roots.sh "$DATA"                    # titles for the roots of the tour's lines, where the record has none
python3 -I pipeline/build_tug_v2.py "$DATA" "$DATA/tug_v2.json"
python3 -I pipeline/build_tug_history.py "$DATA" "$DATA/tug_v2.json" "$DATA/tug_hist.json"
python3 -I pipeline/build_tour_data.py "$DATA" tour/data/tour.json "$DATA/tug_v2.json"
python3 -I pipeline/strip_handles.py "$DATA/head.json" "snapshots/$(date -u +%Y-%m-%dT%H%MZ).json"   # no usernames
```

`update_v2.sh` fetches one request at a time, with a pause. Its `open/` cache holds the full record of every open or
blocked unit of Equal and Not equal (their failed attempts set each unit's grit, so the pulls need them); a unit is
fetched again only when its reference changes. **A fresh data dir fetches about 7,100 records, at about 38 a minute:
about three hours.** A background command stops at two hours; run it again and it carries on from the cache. A warm
dir fetches only what changed (none on Dec 25, when the maps had not moved for twelve days).

`contributors.json` holds usernames: it stays in the data dir and is never committed. The builders read only its
titles; `strip_handles.py` drops names from the snapshot. Before committing, scan every changed file for usernames
(any `name` in `contributors.json`, matched as a word).

`build_tour_data.py` checks that `tug_hist.json` comes from the same record (its `history` block: when the pulls ran
even, the bloom of Dec 11 and when the ratio settled). The tug page and the tour read the same `tug_v2.json`
numbers, so build them from one data dir.

## 2. Look for big news first

```bash
python3 -I pipeline/news_v2.py "$DATA" "$DATA/tour_prev.json" tour/data/tour.json
```

It prints big news first: OpenGoat's `breakthrough` flag set; a unit of Equal or Not equal proved since the last
build whose own statement names P vs NP (most only assume one answer, "if P = NP, then ...": read each before
calling it news); a side's pull moving by a tenth or more, or the lead changing. Then the record's counts (lemmas,
checked, refuted), each side's counts and last change, the pull ratio, and OpenGoat's latest headline in their words.
If any big news, lead with it in the message to Joel, before anything else, and put it in the PLAN log.

## 3. Refresh the private previews

The guided tour: `python3 -I pipeline/preview_tour.py <scratchpad>/tour_preview` stages `index.html` (the page with
its own CSP line removed and the display face from Google Fonts, the only styles an artifact may load), `tour.js` and
`tour.json`. Publish them with `publish_files` to the one private artifact "P vs NP guided tour (preview)" (read the
artifacts guide first in a session; read its live version and pass it as `base_version`). It is private to Joel:
say "updated the preview", never "published".

The tug of war has no private preview any more: its copy is the site page (step 7), checked locally before the branch
is pushed. The artifacts for Tug 1's pages (the old tug, roots, field and game) are frozen with it.

## 4. Script the clip (not built yet: PLAN backlog 13)

The daily clip will be a short cut of the tug of war in motion, built from the explainer kit (`explainer/`:
`src/field.js` draws the field from `tug_v2.json`; the replay plays `tug_hist.json`), not from the Tug 1 page. Its
shape, for whoever builds it:
- **45 to 90 seconds**, end card included (the house video style, latest version in `style/README.md` of
  joelisjoel/Saga); 1920x1080; captions inside title-safe (bottom band at y = H − 84, as `tourvid/src/player.js`).
- **Lines** (ids fixed so the tool can map each to a stretch of the record): `o1` what this is and the date, over
  today's field; `r1` the story so far, one sentence, over the replay from the split (Dec 7) to the last post, fast;
  `n1` the new hours, replayed; `s1` one spotlight (a unit's story from its record: when it was proposed, its attempts,
  how it was settled); `m1` the markets (optional); `e1` where it stands: each side's pull, the end zones, and that
  nothing has settled the question. Then the end card, 3 s, no voice: title, credit to OpenGoat (Ami & Lior; their
  footer's wording) and its contributors, "Narration: synthetic voice".
- **When neither side changed since the last post, skip the clip** and send Joel a one-line status instead.
- Voice: Medi 2026-12-02a (`explainer/tools/voice/`), `"voice": {"af_alloy": 0.75, "af_heart": 0.25}`; the series
  score, Seven Eighths; mixed by the current house video kit's `encode.sh` (20261225d on Dec 26: two-pass loudness
  to −14 LUFS, true peak under −2.0 dBTP).

Words (the tug page's own): **the field** (open lemmas pulling; "strength" is this project's fuzzy score of each
one's promise), **parked** (set aside), **the end zone** (proved and still in service: something open rests on it),
**the stands** (proved, serving nothing open any more), **refuted**, **withdrawn** (say "withdrew", not "pulled",
which reads as strength), **Truth** (OpenGoat's in-house library of known results re-checked in Lean; it supports
neither side and is not a team), **pull** (a side's summed strength). Rules: a pull is effort and promise, never odds
or evidence; never say a number of lemmas proves either side; odds are always the chance that **P = NP** (Manifold's
"Does P = NP?"; Polymarket and Kalshi price whether it gets settled, either way, and say so); the agents' gut vote is
"a gut vote, not a result"; numbers are words in `say` and figures in `text`; print each line's phonemes and fix
misreadings; X posts only from links or screenshots Joel sent. Name no contributors.

## 5. Build and look (not built yet: PLAN backlog 13)

What the clip must pass before Joel sees it, as the tour videos do (`tourvid/README.md`): no black stretches
(`blackdetect`), −14 LUFS and true peak under −2.0 dBTP (the house kit's targets), 48 kHz stereo AAC, no metadata (`-map_metadata -1`), captions
inside title-safe, a 1280x720 poster beside the site copy. Look at frame 0 (the thumbnail), a frame in each line,
through the spotlight, and the end card; each should land where its line points.

## 6. Commit

Commit the snapshot, `tour/data/tour.json` and any clip (`clip/versions/$DATE/`, the video and its poster) to this
repo and push the branch. Never commit the data dir, `contributors.json` or the raw record.

## 7. Prepare the site (do not publish)

In `joelisjoel.github.io`, on the branch:
- the tug of war: `python3 -I pipeline/site_tug.py pages/tug_v2.html "$DATA/tug_v2.json" <site>/projects/pnp/tug
  "$DATA/tug_hist.json"` writes the page, `tug.js` (so its CSP allows no inline scripts), the data and a slim replay;
  it keeps the site's Tag Manager tags if the page it replaces has them;
- a clip: copy it to `projects/pnp/videos/pnp-$DATE.mp4` with its poster beside it (`pnp-$DATE-poster.jpg`, 1280x720,
  metadata stripped), and add it at the top of item `pnp`'s `videos:` in `_data/home.yml` (keep the 7 newest);
- in `_data/home.yml`, item `pnp`: update the "As of …" sentence with the new numbers;
- `jekyll build` to check, then look at the page headless (desktop and phone: CSP self only, no console errors),
  then push the branch. **Do not merge to `main`** until Joel says so in his own words. While a P vs NP pull request
  waits for his yes, leave its branch as it is.

## 8. Tell Joel

Send a phone copy of the clip (720p, under 30 MiB, with SendUserFile, display "render") with: big news if any, what
changed (numbers), a suggested post, and the question "publish to joelisjoel.org?". The suggested post names the data
source, e.g. "… Data: OpenGoat's public record (opengoat.com/pnp, a project by Ami & Lior)."
The voice and the music are named only in the video's credits (house rule, Dec 28). Publishing = fast-forward `main` to the site branch, only on Joel's own words, then
check the live page.

End the message with a reminder to log yesterday's post in the post log (Google Sheet "P vs NP post
log" in the "P vs NP Visualizer" Drive folder): link, impressions, likes, replies, reposts, feature
requests. Read it with Drive `read_file_content` and mention yesterday's numbers if they're there. The
Sheets connector can't write to it yet, so Joel fills it in.

## Storage

Each site clip adds about 5 to 8 MB (1280x720 at CRF 30; the square ones were 2 to 4 MB) that git keeps forever. The 1920x1080 X clip in this repo is bigger (34 MB on Nov 28, when the stands held 53,000 lemmas): watch it against GitHub's 100 MB file limit.
Check `git count-objects -vH` in the site repo now and then; before it nears 800 MB, move older
clips to YouTube (`youtube:` on an entry).
