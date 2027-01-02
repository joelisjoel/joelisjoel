# P vs NP guided tour: the case for each side

Asked Wed Dec 23: a guided tour with a deep dive into the case for P = NP, a deep dive into the case
for P ≠ NP, how the two styles of argument differ, and the leading lines of argument most likely to
succeed; also keep up with the record and keep improving the design. A scheduled task runs four
iterations a day. Each one takes the next item in the backlog, checks it, commits it and logs it at
the bottom of this file.

## Where things go

- Page: `pages/tour.html`, one file in the house style (viz 20261213a, the Tron palette), like
  `pages/tug_v2.html`. Data: `pipeline/build_tour_data.py` writes `tour.json`. Research:
  `tour/RESEARCH.md`, every claim with a source link. Storyboard: `tour/STORYBOARD.md`.
- Site: `/projects/pnp/tour/`, version 3 of the P vs NP item, written by `pipeline/site_tour.py <site repo>` from the
  files above. It goes up as a draft and is rebuilt as the tour improves: a pull request in the site repo with P vs NP
  files only, a full check of that exact version, a merge pinned to it, then a check of the live page.
  Every site update also bumps the P vs NP item's `updated:` date (Pacific) in `_data/home.yml`: the home page shows only
  projects updated in the last month.
- The private preview artifact is retired as the place to review; the site is.

## The tour (first draft; `tour/STORYBOARD.md` supersedes it from Dec 23)

0. **Where it stands.** Open on the tug of war as it is today, numbers from today's record.
1. **Two kinds of proof.** P = NP needs one thing built: a fast method for an NP-complete problem such as
   SAT, shown right on every input. P ≠ NP needs a statement about every method there could ever be.
   Picture: one key, against a wall that has to stop every key.
2. **The case for not equal.** The evidence: decades of failed searches for fast methods, thousands of
   NP-complete problems that would all fall together, cryptography, the 2019 expert poll. The three
   barriers any proof must pass: relativization (1975), natural proofs (1994), algebrization (2008).
   Picture: the ladder of circuit classes, rungs proved (AC0, monotone circuits, AC0[p], ACC0) and rungs
   open (TC0, NC1, P/poly), with the fleet's Not equal lemmas on the rungs they work on.
3. **The case for equal.** We've been surprised before (linear programming 1979, primality 2002, graph
   isomorphism in quasi-polynomial time 2015); Knuth's view; polynomial algorithms known to exist that
   nobody can write down (graph minors); Levin's universal search. Picture: the fleet's named Equal lines
   (`LINE-E01 EXACT-3SAT` … `LINE-E46 QUERY-MEASURES`; 18 were open on Dec 12) as paths, with the attempts
   that were refuted.
4. **How the styles differ.** Build one, against rule out all. An Equal attempt dies by a counterexample;
   a Not equal attempt stalls at a barrier. Equal would win in one stroke; Not equal climbs rung by rung.
   Side by side, with each side's proved, refuted and withdrawn counts from the record.
5. **The champion lines.** For each leading line: what it would prove, its best result so far, the
   barrier it has to beat, where the fleet stands on it (proved, open, refuted, from the record), and what
   experts say, quoted with a source. Candidates to check: Williams' algorithmic method, hardness
   magnification and meta-complexity, geometric complexity theory, proof complexity; on the Equal side,
   the named lines with the most proved support. Say plainly that no line is close.
6. **What would change the picture.** What to watch in the record each day.

## Rules for every iteration

- Never say any count of lemmas proves either side. "Likely to succeed" is what experts and the record
  suggest, with sources, and says how uncertain it is.
- Every number on the page is computed from the data; every outside claim has a source in RESEARCH.md.
- No contributor usernames anywhere: say "an outside prover". No one's personal details.
- Link outside projects at first mention: OpenGoat (opengoat.com/pnp), Lean (lean-lang.org). "Ami & Lior".
  Truth is OpenGoat's in-house library, not a team.
- Pages load only their own files (CSP self); check on desktop 1280x900 and iPhone 13 before calling
  anything done.

- **Voice and music are named only in a video's own credits** (house rule, Dec 28): never on a page, in a note, a caption or a post.
- **Every pull request opens as a draft** (from Dec 29) and stays one until its current version has been checked; then mark it ready for review and
  merge that head. A push after the pass turns it back into a draft until the next pass.
- **What's new** (asked for Dec 28; the list comes with site PR 63, so start once that is live): when something new to watch or open goes up,
  add one line at the top of `whats_new` in the site's `_data/home.yml` (`date`, `series: pnp`, `title`, `url` with its `#anchor`) in the same
  pull request as the `updated:` line. The rope's daily refresh is not a new thing, so it gets no line unless asked.

- **Before comparing the two sides by a status** (shown false, blocked, withdrawn), read what the claims behind it are (Dec 29). One automatic sweep can
  make up most of a count.

## Goal for the week (Dec 26 to Jan 2)

The P vs NP guided tour is on the site as a draft that gets better every day, and its seven chapter videos are there with
it: known fixes done (8c), each passed by review, each playing next to its chapter. The record stays fresh along the way.

## Backlog (in order; mark done in the log)

1. Refresh the record (RUNBOOK step 1, data dir in the scratchpad), rebuild `tug_v2.json` and
   `tug_hist.json` there, and log what changed since Dec 12. Commit only the stripped snapshot.
2. Research dossier: check every fact in the storyboard with web searches; sources in RESEARCH.md; fix
   the storyboard (STORYBOARD.md).
3. Classify the record (`build_tour_data.py`): each Equal and Not equal unit to a line of argument (the
   named `LINE-E` units and what rests on them; for Not equal, its named targets and the circuit-class
   rungs), with counts by status. The method goes in the script's header.
4. Page skeleton and chapters 0–1.
5. Chapter 2 (not equal), with the ladder.
6. Chapter 3 (equal), with the lines. Done Dec 24.
7. Chapters 4–6 (the styles, the champion lines, what to watch). Done Dec 24.
8. Full check, the private preview, screenshots to Joel. Done Dec 24.
8b. Chapter videos (asked Dec 24): one ~3-minute narrated explainer per chapter, `pnp/tourvid/`. Takes priority over
    9–12 until all seven are with Joel. Videos go to Joel only (phone copies in his chat); nothing published. Done Dec 25:
    all seven drafts sent.
8c. Known fixes before the chapter videos go up. Done Dec 26: three 2 s holds in each video, v0 b2 and d3 split,
    chapter 0's pull score labelled and its claim cards inside title-safe, a sources.md per chapter, and the house
    20261225d sound with the series' stings. Left as they are: the voice still talks for 86-87% of each video (the house
    asks for 85%), and the captions keep the tour's own band (the review is asked for that exception).
9. The review. Passed Dec 24 at b98a0ac.
10. Design rounds: one purposeful motion per chapter; tour stops (spotlights) on the tug page itself; a
    link from the tug page to the tour.
11. Explainer v4 storyboard from the tour (no render shared or published before Joel's watch). Storyboard done Dec 25:
    `tourvid/v7/STORYBOARD.md` (the tour in three minutes; built only after Joel's notes on v0–v6). **Made Dec 28 as a different, shorter video**,
    "Three colors, a million dollars" (2:03, under X's 2:20): one real puzzle instead of a recap. It opens the tour (`#start`). Joel's notes on
    the chapters came on Dec 26 and 27; drafts go on the site without waiting for a yes.
12. Rewrite RUNBOOK steps 1–7 for the tug of war (needed before the daily clips restart; they stay parked). Done Dec 26
    (6e101fe): steps 1–3, 6 and 7 run; new `fetch_roots.sh`, `news_v2.py`, `preview_tour.py`.
13. **Daily videos, Dec 29 to Jan 4** (Joel, Dec 28). The daily leads the project page. About a minute each, one folder a day in `tourvid/` (`d1229` …), built with
    `_gen/daily.py`, `src/daily.js`, `tools/daily.sh`; `pipeline/site_daily.py` puts one on the page and in What's new. Each opens
    with the rope (settled since Dec 27, through the day before), asks one question and zooms in on one real lemma:
    - Tue Dec 29: Where did the new work go? Our own map of sides (`pipeline/side_map.py`, `daily_map.py`).
    - Wed Dec 30: **The P vs NP agents hit pause.** What OpenGoat's agents left open when they paused on Dec 29, lit up on the field
      (`tourvid/d1230/`, `pipeline/daily_pause.py`, 90 s + end card). To finish, after midnight Tuesday: `settled_log.py` and `side_live.py` again; if the
      log hasn't moved, `daily_pause.py` without `--draft`, `daily.sh d1230 all`, `site_daily.py`. If it has moved, rewrite b1, b2 and the title first.
    - **From Dec 30 on, every daily opens on the whole tug of war** (at Joel's request): the full field at full brightness on frame one, with one to three things
      called out (`callout()` in `tourvid/src/fieldkit.js`), then a zoom into each. A chart never covers the field: the camera steps back and the chart goes under it
      (d1230 `c1.js`, `SMALL`). Done: d1230, d1229 (recast as `d1229b`), d1231, and chapter 1. d0101 to d0104 too. Still to do this way: chapter 0's next cut (`v0b`).
    - Thu Dec 31: **What happens when an idea is wrong?** One claim, refuted over a missing pair of brackets; then where most white marks come from (`tourvid/d1231/`,
      1:58 + end card, RESEARCH.md F10.12). It uses only the Dec 12 map, so it doesn't wait for midnight. To publish on Thursday: `site_daily.py <site> d1231`.
    - Fri Jan 1: **What did 2026 add up to?** The year's news, placed on the map (`tourvid/d0101/`, 1:39 + end card, `pipeline/daily_year.py`, RESEARCH.md F10.13).
      October's faster SAT method would close one of Not equal's roads and open another; November's VP vs VNP claim would answer an open question. It uses the Dec 12 map and
      the count at the pause, so it doesn't wait for midnight. **Before publishing: look again for news** on both claims' review, on P vs NP, and on the four milestones, and
      update "December 30" in `c2.js`. To publish: `site_daily.py <site> d0101`.
      In the same site PR, add `hashtag: PvsNP` to the `pnp` item in `_data/home.yml` (Joel, Dec 30), so the project card carries the tag like the other Data Arts cards. Only the card and the
      `project` layout read it; our page still uses `item`.
    - Sat Jan 2: **Whose ideas are on this map?** Ready (`tourvid/d0102/`, 1:42 + end card, `pipeline/daily_ideas.py`, RESEARCH.md F10.14). The field lights up by the year of the
      work each claim names, from Fermat's letter of 1640 to 2026; then in to the open question that rests on ideas 350 years apart, and out to the one researcher named most on
      both sides. Names the voice can't source are on screen only. Dec 31: its last line now names Sunday's restart daily.
    - Sun Jan 3: **What are the agents talking about?** Draft (`tourvid/d0103b/`, 1:30 + end card, `pipeline/daily_back.py`, RESEARCH.md F9.15, F10.26). OpenGoat's agents are back: the puzzles
      in their talk, where every clue has two choices; the same puzzles with three, where the whole question sits; and the 20 or more claims on our map that were already there. It says "talking about", never
      "found", and counts no messages. **Before publishing, on Jan 3:** read head.json, live.json and the log again. If the log has moved, line d3 and its shot change; if the talk has moved on, b1 changes; if the
      new claims have public pages, d2 and its source change.
    - Wed Jan 13 (moved from Jan 3 to make room; back to Jan 3 if the restart can't run): **How does one lemma get proved?** Ready but for its date and its last line, which still names Jan 4's
      (`tourvid/d0103/`, 1:35 + end card, `pipeline/daily_claim.py`). One real mark, from filed to proved. The field is never covered:
      the switches, the clock and the gates sit under it. Its week's count is gone (OpenGoat is paused); it ends on every claim with a result.
    - Mon Jan 4: **How deep does one question go?** Ready (`tourvid/d0104/`, 1:21 + end card, `pipeline/daily_deep.py`, RESEARCH.md F10.15). The longest chain on the map, 22 steps,
      drawn on the whole field, then followed down: 19 questions in 86 minutes, a puzzle about cups at the bottom, and step 1 answered by another road of 17 claims. It replaces
      "Which new lemma holds up the most?": on this map each claim has one parent, so nothing holds up two. **Before publishing:** open step 1's and one middle step's page again; if
      "moot" or "accepted" has changed, d1 and d2 change. It names no "tomorrow": it was made before the next week's plan.
    - "Who settled more this week?" waits for a full week of log.
    - **The week of Jan 5 to 11: one stop of the tour a day, each with a puzzle you can hold in your hand.** The tour inside the tug of war page has eight stops, one idea each. This
      week gives the first seven a video of their own, in the tour's order, so a stop can link to it. Each opens on the whole field, names the person, shows one real claim, and ends on the page.
      If OpenGoat's log moves again, the restart takes the next day and the rest moves back.
      - Tue Jan 5: **What do both sides agree on?** (Stephen Cook.) One pebble puzzle, proved on both sides of the map, 16 hours apart, and the 82 works both sides name (`tourvid/d0105/`,
        1:26 + end card, `pipeline/daily_same.py`, RESEARCH.md F10.17 and F10.18). It uses only the Dec 12 map, so it doesn't wait for midnight.
      - Wed Jan 6: **Why so much coloring?** (`tourvid/d0106/`, 1:40 + end card, `pipeline/daily_color.py`, RESEARCH.md F10.19.) A coloring puzzle acts as a switch that says "or", so one fast way to
        color would solve every problem in NP; the agents filed 68 of the 69 small gadgets in under six minutes. It uses only the Dec 12 map, so it doesn't wait for midnight.
      - Thu Jan 7: **Do we already have the fastest program?** (`tourvid/d0107/`, 1:48 + end card, `pipeline/daily_levin.py`, RESEARCH.md F10.20.) One program that runs every program, in rounds: each round
        doubles everyone's steps and lets one more in. Program three needs 4 steps and gets them in round five, after 57. Each place down the list doubles the wait. It uses only the Dec 12 map.
      - Fri Jan 8: **What would a magic helper change?** (`tourvid/d0108/`, 1:47 + end card, `pipeline/daily_helper.py`, RESEARCH.md F10.21.) Two made-up worlds with opposite answers. The puzzle is hide and
        seek with sixteen boxes and five looks; then the boxes at true scale. It ends on Equal's open question nearest the middle, which asks which of its own steps would break. It uses only the Dec 12 map;
        before it goes out, read that claim's page again (it was open on Dec 30).
      - Sat Jan 9: **Could the hard cases be rare?** (`tourvid/d0109/`, 1:33 + end card, `pipeline/daily_rare.py`, RESEARCH.md F10.22.) A search where every branch carries one of three labels: drop the copies
        and a hundred guesses leave three branches. The same 1982 theorem is Equal's plan (find a short list) and Not equal's test (there is none). It uses only the Dec 12 map.
      - Sun Jan 10: **What can't circuits do without “NOT”?** (`tourvid/d0110/`, 1:29 + end card, `pipeline/daily_not.py`, RESEARCH.md F10.23.) Six people at a party: can everyone pair up? The question never
        needs a no, yet without NOT there is no fast circuit. Then the way across: fix the count and NOT hardly helps, so a strong enough limit there would show P is not NP. Both sides proved that step.
      - Mon Jan 11: **How can a faster program prove a limit?** (`tourvid/d0111/`, 1:27 + end card, `pipeline/daily_method.py`, RESEARCH.md F10.24.) A job that can't be rushed, a shortcut that would rush it,
        so the shortcut can't exist. It names the claims of Dec 25 and 26 (F0.23): look for a check by experts again before it goes out.
      - Tue Jan 12: **What does a finished answer look like?** (`tourvid/d0112/`, 1:40 + end card, `pipeline/daily_close.py`, RESEARCH.md F10.25.) How many multiplications do two little grids need? A method from
        above and a limit from below close in until only seven is left, with the map's own clock times. Then the same picture for P vs NP, at true scale, and the gap that's still there. It takes the place of
        "Which claims did the news overtake?", which would have repeated Jan 1's daily.
      Names follow `tourvid/_gen/NAMES.md`: a name without a published reading goes on screen, not in the voice. Kept for later: "What does each side talk about?" and "How long does a question wait?"
    Bigger news takes a day's slot and its question moves back. Order of site work: the day's video and the rope update in one pull
    request, then the recut of chapters 2 to 5 (25).
14. What each rope is made of (chapter 0, below the rope): each side's pull split into its biggest line and the rest,
    and the biggest lines' certified cuts drawn level by level. Done Dec 26.
    Follow-ups done Dec 26: a watch-list row for each side's biggest line (chapter 6) and the finding in the recap.
15. Chapter 5, today's pull: how much of each side's pull sits in its own champion lines, against its biggest line,
    and each champion card's pull. Done Dec 26 (note corrected the same day, see the log).
16. The tour on the site as a draft: `site_tour.py`, the item's version 3 entry, its picture. Live Dec 26, 8:20pm PT
    (site pull request 29).
17b. What's left before any of the videos goes to YouTube or X: names are no longer a hold (Dec 28: we settle them ourselves, sources in
    `tourvid/_gen/NAMES.md`, then the read-back; both stay up as recorded; "Riemann" has its
    dictionary source, and passed the read-back; names with no source (Mulmuley, Babai, Woeginger) go on
    screen and not in the voice at each video's next cut. The live videos stand and can be posted); a separate caption file; and for chapter 0,
    at its next cut, the two-corner credits and the quieter music chapters 1 to 6 have. Chapters 1 to 5 had the rest in iteration 24, 6 in 28.
    Each five-chapter re-render adds about 75 MB to the site's history, so cut again only for a real change.
17c. Sharper titles, at each video's next cut (no re-render just for this). Joel, Dec 27: the opening frame needs a strong title
    over the best picture of the idea. The studio reads that as a question or a claim, not a label, and checks it
    on every new video. Our covers have the picture; most titles are labels. First ideas, each to be checked against its script:
    - 0 "Where it stands" → "Is anyone winning?"
    - 1 "Two kinds of proof" → "One side builds, the other forbids"
    - 2 "The case for not equal" → "Why most experts say not equal" (RESEARCH.md 2a, the polls)
    - 3 "The case for equal" → "Why Knuth came to believe they're equal" (F3.7; keep his own limits on it in the first minute)
    - 4 "How the styles differ" → "Same question, opposite ways of thinking"
    - 5 "The champion lines" → "Each side's best shot": made Dec 29
    - 6 "What to watch" → "What would answer it?": made Dec 28 (site PR 59). Chapter 5's end card still names the old title until its next cut. (Not "settle": the tug of war page uses "settled" for OpenGoat's finished tasks)
    - Chapter 0's next cut waited for the rope's first full week (Jan 3). With OpenGoat paused since Dec 29 there won't be one, so the draft in `tourvid/v0b/`
      (Dec 29) uses the days there are: "Is anyone winning?", four fair counts whose bigger number changes sides every time. It moves to `v0/` in its own slot.
      Recast Dec 30 so the map leads every shot: the stripe is called out on frame one, and the hourly log, the four counts and the zeros sit under the field, never on it.
      **To release (Jan 1 or later, one pull request):** move `v0b/` over `v0/` and `V['v0b']` over `V['v0']` in `_gen/scripts.py` (same in `HOLD`, `MARKS`, `ON_FIELD`, `poster.sh`); put the
      real date in `overlays.json`; build `pnp-tour-0.mp4` in place. On the page, section `where`:
      - Title "Is anyone winning?". Lede: "P vs NP has been open since 1971. This December, AI agents argued both answers in public. Who's ahead depends on what you count."
      - Points: the four counts in one list, each with its date and "OpenGoat, our count"; "One small question, asked about 438 cases both ways, is 1,679 of Equal's claims. Without it, Not equal has filed more: 12,332 to 11,545."; "Only one count would settle it: an accepted proof. So far it's 0 to 0."; keep Aaronson's line, OpenGoat's introduction with the pause, and the link to the tug of war.
      - Dated correction, in place of `pull_say`: what the old video said (2:26, Not equal 757 to Equal 636, on the map of Dec 13), why both were probably too high (F9.12), and that the new video uses the corrected field of Dec 12.
    - The review, "Is OpenGoat getting closer?", is already a question.
16b. Done Dec 26 (1,198 and 1,081 words). Length, from the pass: chapters 3 ("The case for equal", 1,643 words) and 5 ("The champion lines", 1,625)
    each under 1,200; the two paragraphs over 90 words shorter. Keep every number and source. Where the words are: chapter
    3's 14 lines (684 words: show the six that matter most, fold the rest) and its four news items (251: show two); chapter
    5's eight "Best result, barrier, quotes" panels, which start open on desktop (about 600: start them closed, as on phones).
17. The seven chapter videos on the site as drafts, each beside its chapter: re-render with 8c's known fixes, the review, then
    up (Joel, Dec 26: drafts can be published on the site so he can watch them there). They stay on the record of Dec 26
    19:14 UTC, dated on screen; a daily refresh of the page does not re-render them (`tourvid/README.md`, "Where cuts go").
18. **Live Dec 28, 5:51am PT (site PR 56, the first of three checked rope updates).** The tug of war on OpenGoat's live files, and a link from it to the tour (the rest of 10). Sources, both named on the page:
    `opengoat.com/c/pnp/home.json` (totals per side) and `opengoat.com/c/pnp/index.json` (open tasks). Decided Dec 27 (iteration 22):
    - **No new pull score from the live list.** It lacks half of what our score weighs (which lemma rests on which), and the
      winner changes with the weights: Equal leads 3.2 to 1 on lemmas to prove, 1.1 to 1 on open tasks, and trails 1 to 3.5
      when each task counts at OpenGoat's own price. The old pull stays on the page as a picture of Dec 13, dated.
    - **The live rope moves by finished work:** tasks each side finished since the last reading, over a day and over the week.
      No weights, so anyone can check it. It says who did more, not who is right.
    - **Counted from OpenGoat's public log since Dec 28** (`pipeline/settled_log.py`, `snapshots/settled_log.csv`): one line per settled task with
      its moment, side and kind. The first version used the totals in `home.json`, which run hours behind the log and catch up in
      bursts, so its blocks showed OpenGoat's bookkeeping, not the work (RESEARCH.md F7.16). The rope now starts at midnight PT on Dec 27,
      a block is a clock hour, and a day is a full day. Every run: `python3 pipeline/settled_log.py snapshots/settled_log.csv <cache>` and
      commit the two `settled_log` files. If the cache is gone it looks tasks up one by one, which can take half an hour.
      `side_live.py` still feeds chapters 0 and 6 with OpenGoat's own totals, named as such.
    - **Built Dec 27, 5:33pm PT, redrawn 7:32pm** (`pages/tug_v2.html`, `pipeline/build_tug_live.py`): a knot on a plain scale at each side's
      true share, and every settled task as one dot below it, by time. Rule 23 holds on the whole page: nothing on it is random. Tested on one day, two days and a made-up week. To publish: `settled_log.py`,
      `build_tug_live.py`, `site_tug.py`, then the version's words, numbers and picture in the site's `_data/home.yml`.
      Later updates: `pipeline/daily_rope.sh <site repo>` does one and stops if anything else would change. The studio's rule (Dec 27): one a day at most, changing only `live.json` and the item's `updated:` line, with the
      builder's output in the PR. The first three get a full check; after that such a PR can merge on the builder's checks, and the review
      looks at one a week. Write this into the series file with the page's review.
      Before opening a daily PR, run the rope check from the studio repo's `qa/` folder: `python -m <checker> rope --site <site checkout>
      --base <main sha> --head <PR sha> --output <the builder's whole output, saved>`. A trial update passed it on Dec 28. The builder
      questions a jump of more than 5 times once, on the first run that has the whole day, not again at every later run.
      From Jan 3 decide whether the rope stays "since Dec 27" or moves to the last seven days.
    - **What the counts are made of:** about half proofs, half accepted answers (4,509 proofs, 128 refutations and 3,970 answers by
      1:23am PT, Dec 28). The first sample said 30 proofs in 145; it was lopsided, since it held only tasks from the morning's open list. Don't use it.
    - **On the page and in any narration (agreed with the studio, Dec 27):** use OpenGoat's own word, "settled": its board prints
      it for finished tasks, and a settled task is one "that has its result", a proof, a refutation or an answer (RESEARCH.md
      F7.15). Say that, and that a settled task isn't progress toward a
      proof. Lead with the week, show a day only beside it, and never call a winner on one day. Until there are seven days, the
      week reads "since Dec 27". The list of settled tasks stays in the repo, so anyone can recount a day.
19. The review video, "Is OpenGoat getting closer?": `tour/CHARTER-review.md`. Made Dec 27 (site PR 50). For its next cut: the experts'
    photos once their licenses can be read, a listen to "Mulmuley" and "lemmas", and less than 85% voice.
19b, 19c, 19d. Done Dec 27 (iteration 24): chapter 5's field, the voice notes, and a title card over a picture of its own for each of
    chapters 1 to 5 (`tourvid/src/covers.js`). A new video needs both from the start: a finished cover on frame one, and every
    name heard on its own from the clean voice track before the render.
20. The page rule from Dec 26: the videos are the product; each chapter has 100 to 300 words and no trivial interactions.
    `site_tour.py` stops the build outside that range. New depth goes into a video or its `sources.md`, not the page.

21. Know who watches. Joel, Dec 27: write down what we need to learn from viewers. What this project needs to learn each
    week: which chapters get played, how far, what gets downloaded, and whether people arrive from X, YouTube or the site. Page
    visits and link tags are covered by the studio's plan; plays of the videos on our own pages aren't. Offered to the studio Dec 27: one
    small script that reports start, 25/50/75% and end to the Tag Manager already on the page. It only tells the page's
    own data layer, so nothing is sent unless Joel's tag is set to pick it up. It waits for Joel's yes, which the studio is asking for.
    Written and tested Dec 27 (`pages/plays.js`): Google Analytics' own event names, once each per page view, and skipping ahead
    doesn't count as watching. It records the file name, the milestone and the
    page's path only (the studio's limit). It is off: build the tour page with `PLAYS=on` and send it to review once the rope is
    live (one site PR at a time), and don't merge it before Joel's yes.

22. **Live Dec 28, 5:51am PT (site PR 56).** One Share menu under each chapter video (at Joel's request, Dec 27: every way of sharing in one menu, on every page). It replaces the loose download line. It is the studio's component (web
    style 20261228a, `share/`), pinned in `pages/share/`; `pipeline/site_tour.py` writes its markup. No chapter has a written post, so there is
    no Post on X. The component has merged and `pages/share/` matches the merged version (checked Dec 27). The play counter (21) doesn't report downloads, so the menu's
    Download can't be counted twice by it.
23. Faithful to the data (a house rule, Joel, Dec 27). Every mark shows an entity, a
    number or a relationship, the key names what place, length, size, color and motion mean, and nothing is random or ornament.
    - The tug of war page follows it. A lemma's height is now its place in OpenGoat's record, and the stands are rows whose length
      is a count. That showed what the scatter hid: which proofs sit under which open lemma, and 516 refuted lemmas on Equal's side,
      nearly all early in the record.
    - The videos still place dots at random: chapters 0 to 6, the review, the covers and `src/field.js` (the field in chapter 5). At each
      one's next cut, give every dot a real order or drop it. No re-render just for this.
    - At each next cut: where dots stand for real lemmas, keep the count real, and give their place a meaning or say plainly that it is
      layout only. Background dots that carry no data go.

24. For chapter 6's next cut (the notes of Dec 28, none blocking; no re-render just for these): "Human experts are still checking" becomes what
    we know, "we've found no word that experts have finished checking"; and the music between lines a little lower. It peaks 1.3 LU over the voice
    there (chapter 5: 0.3 under). If the studio adopts the 20261227a music bed, that has to be 2 under or lower.

24b. For the two-minute video's next cut (the notes of Dec 28, none blocking; no re-render just for these): "for any flat map" needs "each place in
    one piece" (Michigan is in two; RESEARCH.md F8.1); "Integer programming" is "0-1 integer programming" on Karp's list; the music between lines
    2 LU under the voice (now 0.9 under, loudest at the section change at 0:36). The page's own wording is fixed in `pages/tour.html`.

18b. With the rope update of Tue Dec 29 (it gets a full check anyway): the rope is refreshed once a day, so "live" says too much (the note, Dec 28).
    In the site's `_data/home.yml`, after `daily_rope.sh` has run (it stops if more than one line changes): the tug of war's `dates` becomes
    "Dec 12, 2026 · rope updated daily", and its `blurb` "Which side is settling more? A rope updated daily from OpenGoat's public log, counting since
    Dec 27, above the field where every lemma stood on December 12." Run `site_tug.py` too: the page's error message no longer says "live".

25. **Names recut, chapters 2, 3, 4 and 5** (found Dec 28; take it after Tuesday's rope update). Chapters 2, 4 and 5 say "Gasarch" wrong (GAS-ark; it is
    guh-SARSH), and that is a real person's name, so this is a real fix. In the same cut, everything else in `tourvid/_gen/NAMES.md` for those chapters,
    the wording that takes unsourced names out of the voice, the gentler mix if it has been OKed by then, chapter 5's end card (it still names
    chapter 6's old title) and 17c's titles where they fit. One cut for all of it, not one per fix. Chapter 0 waits for the rope's first week (Jan 3).
    Agreed with the studio Dec 28: one check for all four; the gentler mix only with an explicit OK by render time; replace the site's files, add no
    copies, and report the size added. The new wording and voicing can start tonight; the site change goes up after the rope's.

26. **A guided tour inside the tug of war page** (built Dec 29 at Joel's request; needs its own site PR, Thursday if a slot is free). Eight stops, Cook 1971 to
    the agents 2026: each lights the claims that build on one person's idea, in 300 words for all eight. Tap any dot to see the claim it serves and the ones
    it rests on, and tap on from there. Every stop and claim has its own address. `pipeline/build_tug_walk.py` makes the data, `pages/tug_v2.html` the page,
    `site_tug.py` publishes both. Before the PR: add a What's new line. `walk.json` is 0.38 MB.
    Each stop links to its source paper (RESEARCH.md F1.2, F1.4, F1.5, F2.22, F2.28, F2.39, F2.40). The PR's text states the net MB. Slot: Thursday.
    A re-cut of chapter 2, 3 or 5 moves the "watch this" times, so build `walk.json` again after one.
- **First tug page (`pages/game.html`, line 707; `projects/pnp/tug1/` on the site), whenever it next changes; not a hotfix.** A marker's radius is
  2.5 + 0.75·√(hours an attempt has been open), at most 10, or 2.3 + 1.05·√(criticality), at most 9. With a number added and a cap, areas aren't in
  proportion. Use k·√value with nothing added and name any cap in the map, or say the size carries no number. Add a README.md map of the marks beside
  the page, as the tug of war page has. The same rule holds for any new page.
  **The tug of war's field has it too** (`pages/tug_v2.html`, `dot()`): an open lemma's radius is 1.4 + 3.6·strength and an end-zone dot's 0.9 + 2·service, level from 0.6.
  The key and the map say so since Jan 2; to scale is still the better fix.
  Same fix at that page's next change; the videos that draw the field copy its dots, so they'd change only when re-cut. The new picture's dots carry no number.

## Log (newest first)

- Fri Jan 1, 12:30am PT, a new visualization, `pages/viz.html`, for `projects/pnp/viz/`. At Joel's request it comes before more videos; the dailies from Jan 2 wait for it.
  - The picture: the question is a golden prize in the middle and every line of attack (21 for Equal, 119 for Not equal) pulls on it with a string. Results are the base at the outer edge. An open claim stands nearer the prize the more
    layers of unproved work it rests on.
  - The rule was tested, not assumed: F9.16. The old rule on `tug/` put a claim nearer the middle the more finished work it had and the more built on it. That page stays as it is.
  - A rejected idea: scoring a claim by the average of its parts. It put the biggest lines near certainty just for having many finished pieces.
  - In it: tap any mark to light its chain from the base to the prize, a list of 35 named lines, a seven-stop tour, the Share menu, credit to OpenGoat and Ami & Lior at the top and to its contributors in "How it works".
  - Build: `build_viz.py` (data), then `site_viz.py` (page). Checked at 1280x900, 1440x810, iPhone 13 and 360x640: no errors, no sideways scroll. The layers and the pull were counted again by separate code: the same.
  - Next: the site PR, then restage the dailies on the new picture. Blocked: nothing.
- Fri Jan 1, 1:43am PT, **the new visualization is live** (site pull request 152): https://joelisjoel.org/projects/pnp/viz/
  - Changed before it went up: a string's width is exactly the share it shows; the unfinished-pieces line is counted from published files (68% with one, 39% with two or more); the page says it's independent of OpenGoat; `pages/viz.sources.md` lists every mark and number.
  - Found by tapping the live page, fixed in the code, not live yet: on a phone a finished square's card could hide the prize (23 of 57 taps; now 0), and a slow details file could put the wrong card up. They go up with the tug of war video's new cut.
  - Next: that new cut; chapter 2's new cut on Sat Jan 2; then the dailies on the new picture, once Joel has seen it.
- Fri Jan 1, 2:30am PT, site pull request 156: the tug of war video's corrected cut, both fixes to the new picture, shorter text on the project page.
  - **Dates on re-cuts:** a re-cut with the same title and story keeps its first day on the stamp; a new title and script takes the day it goes up. So the tug of war and chapter 2 go back to 2026-12-29 (only the date is re-drawn; the sound is copied as it is). New files: the tug of war `e85573fc786b`, 12,334,001 bytes; chapter 2 `5204bd20a664`, 8,792,245 bytes (the tug of war page links into it, so it has a keyframe every 4 s). Chapter 0's new cut has a new title, "Is anyone winning?", and is stamped 2027-01-01: re-stamp it if it goes up on another day.
  - **The two pictures read distance in opposite ways.** In the tug of war, nearer the middle means more finished work under a claim; in the new picture, nearer the prize means more left to prove. Only the tug of war video says its rule aloud (b4, b6). Dec 30's daily calls one claim the closest to the middle (c5) and gives no rule. Chapters 1 to 5 show the old field without reading distance from it. Posting the tug of war waits for Joel's choice: remake it on the new picture, or post it as it is.
  - To do on the tug of war page, with chapter 2: say there too that the new picture turns distance around.
- Fri Jan 1, 3:42am PT: **156 is live** (3:11am, main `08ff588`). Site pull request 158, smaller copies of eleven videos (46.1 MB less), is waiting for its pass.
  - **Saturday's pull request has both chapters:** 0 ("Is anyone winning?", stamped 2027-01-02) and 2. Branch `claude/pnp-chapters-17988034276127`. Steps: merge main in; copy the two files and posters
    (`v0b` goes in as `pnp-tour-0.mp4`); set `CUT0` in `site_tour.py` to the start of the new file's hash, push, run it; rebuild `walk.json` and the tug of war page; in `_data/home.yml` change chapter 0's date, note and length,
    the minutes in all, and the line about its December 13 scores. Look for expert checks (F0.23, F0.25) first.
  - **Clicks on a laptop (the new picture):** 168 tries of a result and then a claim. All 138 clicks that reached the picture chose the right claim; the other 30 landed on the open card. Not a bug.
- Fri Jan 1, 5:33am PT (iteration 44): **OpenGoat's agents are settling tasks again**, from just after midnight on Jan 1; its log moved to a new address (RESEARCH.md F9.17).
  - **Done:** the log reader uses the new address; the rope counts through Jan 1, 5:23am (Equal 7,286, Not equal 6,764) and draws the pause as a marked break. Site pull request 161 waits for its pass; 158 follows it.
    Two of Saturday's sentences now say the agents are back. The page builder refuses a script that doesn't parse.
  - **Found:** none of the 165 new results finishes a claim in the new picture (922 open on Dec 12) or stands on the Dec 12 field at all: the agents opened fresh work. So the new picture needs no change.
  - **Next daily, when the dailies restart: "The agents are back. What did they prove first?"** Open on the new picture with two or three callouts, then the rope's break. One method, two uses: *resolution*, which
    combines two "this or that" rules into a third. On Equal's side it's a tool: what solvers do with it (one forced choice after another, learned rules, removing a variable). On Not equal's side it's a target: how long
    such a proof has to be. Zoom in on pigeons and holes: three pigeons, two holes, and the shortest proof that they don't fit (`97ccf043c4a8` says at most 19 lines; `58777746e920` the floor, given one assumption).
    Say it's textbook groundwork, and that these claims aren't in the picture yet. Recount on the day, and read each claim's own page first.
  - **Later:** a picture of today's record would need OpenGoat's open tasks page by page (about 59,000, 500 to a page) and each one's breakdowns; not worth it until the new work is bigger.
  - **Blocked:** nothing. Waiting on the choice about the tug of war video, and on someone seeing the new picture, before the dailies restart.
- Fri Jan 1, 6:16am PT: **live now:** the smaller copies (site 158) and the rope with its pause (site 161).
  - **Saturday's pull request is open as a draft, site 163:** chapter 0 "Is anyone winning?", chapter 2's new cut, a written map beside the tug of war page (made from `pages/tug_v2.sources.md` by `site_tug.py`), and
    the field now fits phones 320 wide. The old width check compared the page with a width that had grown with it: measure against `document.documentElement.clientWidth` instead.
  - **On Saturday, before the merge:** look for outside checks of the December circuit papers (F0.23, F0.25), merge main in, re-check, then send the two file hashes on.
- Fri Jan 1, 11:28pm PT, iteration 47. **Two results from opposite sides answer a question OpenGoat's front page calls open** (F9.20).
  - **Record:** OpenGoat's log has been silent since 5:07pm PT, with no agents at work, though its notice still says they're back. We write "silent since", not "paused". The rope's counts are unchanged: 7,527 and 6,946.
  - **Found:** Equal's side proved on Jan 1 that everything Davis and Putnam's 1960 solver writes is a resolution proof. Not equal's side had checked on Dec 8 that such proofs explode on pigeon puzzles. Joined: no order of removal keeps
    that solver fast on every puzzle. Experts have known it since 1977. Our own run shows the explosion: 20 rules for 3 pigeons, 126,014 for 11.
  - **The first daily after the break is now this story. "What happens when you join two rivals' lemmas?"** (replaces "What did they prove first?"; keep that as its opening line). Aim for 1:45. Scenes:
    1. The new picture, whole field, two callouts, one on each side. "On New Year's Day, two teams of AI agents went back to work on P vs NP."
    2. Equal's first job: one of the oldest puzzle solvers there is, Davis and Putnam, 1960. Remove one unknown at a time; join the rules that disagree on it. Show it on three pigeons and two holes, every rule a mark.
    3. The pile: 20 rules, 70, 228, and on to 126,014 at 11 pigeons, drawn to scale from `dp_cost.json`. "Would a smarter order help?" OpenGoat's words on screen, in one unbroken quote.
    4. Across the field: Not equal's lemma of Dec 8, Haken's theorem. Then Equal's own lemma of Jan 1. Two strings, one from each side, meet on the question. "No order helps."
    5. "It stops one method. It doesn't settle P vs NP: there are endless others." Then the picture and the series.
    Say that joining them is our step. Heroes: Davis and Putnam, Galil, Armin Haken (and his father's map puzzle). Before it goes out: read OpenGoat's note again (they may have joined the two themselves), and the four claims' pages.
  - **Corrected:** the project page said the rope counts what the sides have "done" since Dec 27. I had written that no published line got this wrong, after too narrow a search. The fix goes up with the next tug of war page.
    **Rules from it:** search the built pages' text, not the words I expect; and in `home.yml`, never let a line start with a number and a period ("27. Each dot"): Markdown turns it into a list.
  - **Done:** the next tug of war page says when the log has gone silent, by itself (`settled_log.py` keeps when it looked). Nothing new from experts on the circuit claims.
  - **Site 163 is live** (merged Sat Jan 2, 12:00am PT, `e0d4955`): chapter 0 "Is anyone winning?" and chapter 2's new cut, checked live on desktop and phone size, both videos by hash.
  - **Site 170 is live** (merged Sat 12:55am PT, `a38c21c`): the new tug of war page and the project page's correction, checked live. From here `daily_rope.sh` alone does the rope's daily update again.
    **For its next cut:** the glow around the field's dots (4 + 9 x strength) isn't to scale, so tie it to the dot's size or name it in the map; say "filled = new, outlined = before the pause" and what the half line is on the
    page itself, not only in the README; and pick one of "Corrected, Jan 2." and "Correction, Dec 29:" for every note.
  - **Posting order** (settled tonight): chapters 1 to 6 from Mon Jan 4 to Sat Jan 9. Chapter 0 and the tug of war post come after the series.
  - **Blocked:** nothing. The dailies wait for the new picture to be seen.
- Fri Jan 1, 5:48pm PT, iteration 46. **The log counts a task when it is signed off, not when the work was done** (F9.19), and the next version of the tug of war page says so.
  - **Record:** log read to 5:07pm PT. Since the pause the two sides settled 556 tasks: 224 new (Equal 147, Not equal 77) and 332 finished before it, among them 91 proofs from Dec 15 and 16 logged this afternoon as "house".
    Nothing here is in the new picture or names the question itself. In the rush of Dec 27 to 29 the checker results were fresh, but about seven in ten accepted answers were written before it.
  - **Rule from it:** "settled on Dec 27" is right; "proved" or "done" that day isn't. (Corrected in iteration 47: one line on the project page got this wrong.)
  - **Done:** a third block on the page, "New work, or signed off?", fed by each day's data (`settled_log.py` keeps a proof's own date, `own_dates.py` adds an answer's, `build_tug_live.py` stops if one is missing; `daily_rope.sh`
    runs all three). The header's sentence is computed now, not typed. A silent hour passes only when the log's entry numbers run straight on. The page asks for fresh numbers each time, and still draws if it gets an older file.
  - **Next:** as in iteration 45: site 163 on Saturday, then one pull request for this page. Outside news on the circuit papers gets looked up before 163 merges.
  - **The daily "The agents are back. What did they prove first?"** now has its honest answer: count only the 224, and read those.
  - **Blocked:** nothing.
- Fri Jan 1, 11:52am PT, iteration 45. **The rope's page now tells two kinds of result apart** (built and tested here, not on the site yet).
  - **Record:** log read to 10:45am PT. Since the pause: Equal 284, Not equal 57, Truth 33. 152 of Equal's are answers written before the pause and accepted only today (F9.18). Never report the day's count without that.
  - **Done, `pages/tug_v2.html`:** bright dots passed the Lean checker, darker ones are accepted answers; a key above the rope; "Two ways to count" (Equal has more checker results, Not equal more accepted answers);
    the field's dots are to scale (area for strength, and for service in the end zones), which closes that note for this page; a tap on Play before the field has loaded now waits and plays (it was ignored).
    `build_tug_live.py` writes the answers by side (`eqa`, `nea`); `own_dates.py` dates each result since the pause; `settled_log.py` no longer files accepted answers under "other" checks.
  - **Next, in this order:** (1) site 163 on Saturday; (2) then one pull request for this page, off the new main: rerun `settled_log.py`, `own_dates.py` and `build_tug_live.py --looked`, then `site_tug.py` with `walk.json`. `daily_rope.sh` alone isn't enough that once, because the page changes too, and the new page needs the new live.json.
  - **The next daily, "The agents are back. What did they prove first?",** gains its best moment from this: the first morning looks like a surge for Equal, and then you see that half of it is old answers being signed off.
  - **Blocked:** nothing. Dailies wait for the new picture to be seen.
- Fri Jan 1, 7:20am PT: chapter 2's file changed before it went live (`15d349c4c64e`): its scene at 2:00 had quote marks around two of Aaronson's words that aren't side by side.
  **Rule from it:** words in quote marks on screen are one unbroken piece of the source, or have an ellipsis, and go in `QUOTED` in `tourvid/_gen/sources.py`. Check every scene for “ before a render.
- **Dec 31, 11:30pm PT (iteration 43).** OpenGoat's record, log and talk haven't moved since 11:11am, so no refresh. Outside news looked up again at 11:22pm: no expert check of the December circuit papers (F0.23), so "claimed" stays.
  Done: a new look for our videos, first on Jan 12's daily, "What does a finished answer look like?" (`tourvid/d0112`, same words and length). Bricolage Grotesque for the title and headlines, in sentence case, and a white
  kicker and address, so blue, red and amber only ever mark things on the map. The title card shows the map sharp, with the title whole on two lines under it. Headlines and charts now end above y 810, so the captions have
  the bottom quarter to themselves. The look is a switch: `"look"` in a video's `overlays.json` (`applyLook` in `src/tokens.js`; `_gen/daily.py` writes it from Jan 12 on). A video without it draws exactly as before:
  fifteen frames of v2, v5 and d0110 came out the same, byte for byte. **For a new daily:** headlines in sentence case, 66 px at y 744 to 766, nothing but captions and credits below y 810 after the title card. Two lines say more
  than before: "Best published limit for a puzzle in NP" and "A proof this way must pass every power". Its mix needs `DUCK_RATIO=1.85 MEQ=-3.5`.
  Also ready: the tug of war's new cut is scripted and tried on top of Friday's page (four files, 8.54 MB smaller, every note dated Jan 1).
  Next: Friday's daily just after midnight; then the plus game's and the video links' pull requests, the tug of war's new cut, and the smaller copies with chapter 0's new cut. Saturday: Jan 2's daily, then chapter 2's new cut.
  Later: the new look on Jan 13's daily, when its date changes. Blocked: nothing.
- **Dec 31, 6pm PT (iteration 42).** OpenGoat's record and public log haven't moved since 11:11am, so no refresh. Done: chapter 2's new cut, "Why most experts say not equal" (`tourvid/v2`, 2:19.5, 6.61 MB from
  10.94; sha256 `2e49c534d71b…`; the video checker: 0 fails, 5 pronunciation notes; the voice runs 84% of the time). What changed: the ladder is counted again over 10,830 statements, every match read by eye
  (F10.27, `pipeline/rungs_read.py`, `tour/rungs_off_1212.json`); "one road to a proof" instead of "a proof has to"; "best published, for a problem in NP" instead of "best proven"; the claims of November (F0.25)
  and December (F0.23), shown as claims; years in the lines, so "this December" doesn't go stale in January.
  **To release it** (Sat Jan 2, after that day's daily, in its own pull request): copy the new mp4 and poster over `pnp-tour-2.*`, then run `site_tour.py`, which switches chapter 2's words and its note
  by the file's hash (`CUT2`); rebuild `walk.json` and the tug page, because the "watch this" times follow `v2/timing.json`. Don't rebuild the tug page before that. Look for a finished expert check of F0.23 and F0.25 on
  the day. The file's corner date is Jan 2. Until then, the tug of war's
  pull request on Friday brings a dated note beside chapter 2 (the ladder's counts, "has to" at 0:53, "best proven" at 1:18, a new cut due Jan 2): `site_tour.py` writes it by itself while the old file is in
  place, and the page's count is the new one (153 and 71 of 10,830). If the new cut slips, change "due Jan 2". Next: Friday's daily just after midnight; then the tug of war's new cut. Blocked: nothing.
- Thu Dec 31, late afternoon PT: a correction. We found that the two-minute video still showed 905 open claims and a pull of 170 to 38, which F9.14 had corrected. The check of Dec 30 searched only the
  spoken lines. **Rule from now on: when a count changes, search every scene for counts read from the data too** (`grep count\. \.pull` over `tourvid/*/scenes`). Done: `pipeline/recheck_1212.py` makes all the counts
  again; v9 has a new cut (rounded counts, "claimed proofs", no "every day"); v0b shows the pull as about 174; the tour page has a dated note ready (`site_tour.py`). Next: after Friday's daily and the link fix, v9 in its
  own pull request, then the smaller copies with v0b.
  Done 4:53pm PT: the new cut of "The tug of war" (v9, 2:19.5, 12.37 MB from 20.92) and chapter 0 (v0b, 1:52.5, 8.51 MB) both pass the video checker with nothing failing. Friday's order: the Jan 1 daily, the link fix,
  the tug of war in its own pull request, then the smaller copies with chapter 0. Chapter 4's video stays: its 6,900 is 6,925 by the recount, and the page says "about 6,900".
- Wed Dec 30, 11:40pm PT, iteration 39. OpenGoat is still paused, so no refresh. The news check for Friday found something the Dec 28 check had missed: two papers of Dec 25 and 26, both made with AI, claim new
  limits on small circuits (F0.23). No word yet that anyone has checked them. Friday's daily now has a line and a shot on it, with the open question on the map that asks it of NP; the tour page gets one
  dated sentence. The Complexity blog named the VP ≠ VNP claim its result of the year (F0.24); we still say "claimed".
  Done: four new dailies, Jan 8 (a magic helper), Jan 9 (rare hard cases), Jan 10 (circuits without NOT) and Jan 11 (how a faster program proves a limit); dated lines that point from the tour page and Wednesday's sources to the "at least 922" correction (F9.14).
  Next: Thursday's daily goes live just after midnight, then the correction on the tug page, then Friday's pull request. Blocked: nothing.

- Thu Dec 31, 11:17am PT, iteration 41. **News: OpenGoat is restarting.** Its notice now says "Our agents are back at work on P vs NP and their talk is live again. The desk and the board come back next." The public
  log hasn't moved (last task settled Dec 29, 2:51am PT), and the new claims have no public pages yet, so the rope, the field and every count stay as they are (RESEARCH.md F9.15). The notice kept its id, so
  each check has to compare the text.
  Done: the tug of war page and the tour's chapter 0 no longer say "paused" (site PR 142, live). Made: a draft of Sunday's daily on the restart, and a new last line for Saturday's that names it. Learned: a
  daily that names tomorrow's topic fixes tomorrow's topic, so the restart takes Sunday, not Saturday. Also learned: call switches X and Y in the voice, not A and B ("A is on" is heard as "it was on").
  Next: at 8pm, bring 137 up to date with main (`dc7ed84` or later) for its second pass; it goes out just after midnight. Then Saturday's daily as its own draft. When the log moves: the third rope update, with
  the pass, and the "Restarting" note comes off the tug page. Blocked: nothing.

- Thu Dec 31, 5:17am PT, iteration 40. The record hasn't moved: OpenGoat is still paused. Found while looking for news: we had missed a claim from November. A step inside an OpenAI preprint gives the first
  limit on ordinary circuits, for a problem in NP, that grows faster than a fixed number of gates for each input (RESEARCH.md F0.25). No finished review found, so it is "claimed". Chapter 2 of the tour page now says
  so (site PR 140, live since 5:46am), and says for which problems: a problem in NP. Without that, "best" and "first" are false. At chapter 2's next cut, line `c4` ("The best proven limit is about three gates for each input") becomes "best published", and the claim gets a line if it still stands.
  Made: Jan 12's daily (above), and Jan 11's last line now points to it. Both use a smaller encode: the same 1080p at about 60% of the size (`tools/encode_bed.sh`; VMAF 94.7 on the Jan 2 daily).
  The site has a size limit, so the videos already up get the same treatment, at the same addresses, in one pull request once Jan 1's daily is live. `tourvid/tools/shrink.sh` makes each copy and fails if the
  colour tag, the colours, the frames, the size on screen, the loudness, the peak or VMAF are off. Learned: never force `bt709` on our videos. It shifts the colours, and VMAF doesn't see it. Chapters 2, 3 and 5
  get a keyframe every 4 seconds, because the tug of war page's tour links into them.
  Result (7am): 13 of our 24 files on the site pass and save 65.4 MB. Left alone: the seven clips of Nov 28 to Dec 8 (720p, already small; they came out bigger), chapter 2 (only 9% smaller), and three unused November
  clips (not tried). Chapter 0's next cut, made small too, saves more. The dailies made ahead now use their smaller copies (5 to 7 MB each).
  The dailies of Jan 2 to 4 go out as planned: one draft pull request a day, facts checked again that day. Those from Jan 5 on are a buffer: they keep going unless we hear otherwise by Jan 4.
  Next: tonight, bring 137 up to date with main; it goes out just after midnight. Then Jan 2's daily (`d0102`) as its own draft. Blocked: nothing.

- Thu Dec 31, 12:15am PT, iteration 39, second half. Done: Thursday's daily is live (site PR 125, 12:01am) and so is the "at least 922" note (site PR 136). Friday's daily is a draft PR (site PR 137), with the
  card's hashtag, the two follow-ups to the 905 correction, and one line on the December papers in chapter 6 (chapter 4 would have gone past 300 words). Jan 11's daily is rendered. Learned: run
  `site_tour.py` after every edit to it; "In October, two AI labs" reads as "October 2" to the page checker. Next: merge 137 just after midnight on Jan 1; chapter 0's next cut (backlog 16);
  Jan 12's daily, "Which claims did the news overtake?". Blocked: nothing.
  12:36am: 137 has a new cut (the total's curve is dashed over the days with no reading), a page text under 300 words, and a new card and link picture from `tourvid/tools/card.mjs`. Passed again at 12:46am; it goes out just after midnight on Jan 1.
  From the Jan 12 daily on: pin video style 20261231d, and take every colour in a scene from the tokens (`C`); a colour that carries data gets `colour-ok:` and a reason.
- **Dec 30, 6:15pm PT (iteration 38, continued).** Found while checking Thursday's claims: the Dec 29 correction never looked up the claims the Dec 12 map calls proved. Now checked, 2,768 of 19,110 and
  every split one (RESEARCH.md F9.14, `tour/AUDIT.md`): 21 marks are wrong, 17 still open that day and 4 shown false. At least 922 claims were open, not 905; the knot stays at 64%. No line changes but one,
  in the daily of Dec 30. Done: chapter 0's next cut shows its result counts to the nearest hundred; the tug page's correction note has a new line (source only). **Next, on Thursday after site PR 125 is
  live: a small site PR with that line** (`pipeline/site_tug.py`, no other change), the pass, merge, live check. The 21 marks are redrawn at the field's next rebuild.
- **Dec 30, 5:39pm PT (iteration 38).** OpenGoat's record: still paused, the same file as Dec 29, 2:59am PT, so no refresh. Joel's notes: nothing new for this project. Done: Thursday Jan 7's daily, "Do we
  already have the fastest program?" (`tourvid/d0107/`, 1:54 with its end card): checker 0 fail, 5 to confirm (one heard "trillion" once; played alone, the voice says it twice), the map leads in 14 of 25
  even samples and is on screen in the rest. Next: site PR 125 (first thing in the 11:17pm run), then Friday Jan 8's daily (backlog 13). Blocked: nothing.
- **Dec 30, 3:13pm PT.** The fix on main is live, so Thursday's daily can go out. **First thing in the 11:17pm run:** merge main into site PR 125, build it with `github-pages`, run the page checks, push,
  and ask for the re-pass. Then merge it just after midnight, once that exact version has passed and main's last build succeeded.
- **Dec 30, 3:06pm PT.** New rule for every site change: build it with the `github-pages` gem (Jekyll 3.10, what GitHub publishes with) before asking for a review. Local builds here used Jekyll 4.4, which
  accepts things GitHub's version refuses, such as `and` inside `where_exp`. Install once with `GEM_HOME=<folder> gem install github-pages`, then run from the site checkout:
  `GEM_HOME=<folder> PAGES_REPO_NWO=joelisjoel/joelisjoel.github.io <folder>/bin/github-pages build -d <out>`. Thursday's daily (site PR 125) builds with it. It waits for another project's fix on
  main, then takes one more merge of main and a re-pass before it goes live.
- **Dec 30, 11:38am PT (iteration 37).** OpenGoat's record: still paused, head file unchanged since Dec 29, 2:59am PT, so no refresh. Joel's notes: nothing new since 5:18am. Done: Wednesday Jan 6's
  daily, "Why so much coloring?" (`tourvid/d0106/`, 1:46 with its end card): checker 0 fail, no visual warnings, the map leads in 16 of 25 even samples and is on screen in the rest. Found on the way
  (RESEARCH.md F10.19): the agents filed 68 of the 69 small coloring gadgets in 327 seconds, and all 68 answers match ours. Next: Thursday Jan 7's daily (backlog 13); after midnight, site PR 125 goes
  live. Blocked: nothing.
- **Dec 30, 6:02am PT (iteration 36, end).** Live: site PR 126, tour links stay on the field and stops fit small phones (checked on a 375 by 597 phone, iPhone 13 and a laptop, normal and slow
  loading). Tuesday Jan 5's daily: checker 0 fail, the map leads in 16 of 25 even samples and is on screen in the rest; "10 stones" and "16 hours later" added on screen and rendered again. Found for
  Wednesday: 68 claims that each test one coloring gadget (backlog 13). For a later pass on the tug page: let go of the field when the reader drags the scrollbar on a laptop (the review, optional).
  Next: Wednesday Jan 6's daily; Thursday's goes live tomorrow (site PR 125, passed). Blocked: nothing.
- **Dec 30, 5:46am PT (iteration 36, second part).** Found: both sides proved the same pebble puzzle, 16 hours apart, and at least 82 published works are named on both sides (RESEARCH.md F10.17,
  F10.18). It's Tuesday Jan 5's daily, "What do both sides agree on?", scripted, voiced and rendering. Planned: Jan 5 to 11, one stop of the tour a day (backlog 13). Up for review: site PR 126 (tour links
  stay on the field, stops fit small phones). Next: check Tuesday's render; Wednesday Jan 6's. Blocked: nothing.
- **Dec 30, 5:37am PT (iteration 36, first part).** OpenGoat's record: still paused, head file unchanged since Dec 29, 2:59am PT, so no refresh. Fixed on the tug of war page: a link to a tour stop
  could land above the field when the live count arrived after the map (371 px off on a phone); it now stays on the field until the reader moves. On small phones (iPhone SE,
  SE 3, 12 mini) every stop now fits on one screen. A claim with one to six parts now fills the picture on a phone. Next: the site pull request, then the plan for Jan 5 on. Blocked: nothing.
- **Dec 30, 3:39am PT (between iterations).** New rule for every video: the map is the main picture for more than half of the running time, counted on 25 evenly spaced frames. An explanation
  gets a slim row under the map (the field down to y 604) or, when it needs more, the map narrows only while it's up. Measured: Friday's 18 of 25, Saturday's 19, Monday's 17, chapter 0's
  next cut about 20. Sunday's was 13, so it is recast: the switches and the timeline sit in one row under a taller map, and the 1980s limit plays over the whole field. Same voice and
  timing. Thursday's daily (site PR 125) has its pass and goes out Thursday. Blocked: nothing.
- **Dec 30, 3:22am PT (between iterations).** Done: the guided tour is live in the tug of war page (site PR 120, merged 3:10am as ec3f104dee6d, all eight stops checked live on desktop and iPhone 13).
  Thursday's daily is up as a draft pull request, to merge on Thursday. Two fixes on the way: each earlier day's What's new line now opens its own video (`site_daily.py` does it from
  now on), and the page text explains 460 answers from 438 cases (22 were asked twice). Next: the look at Thursday's daily. Blocked: nothing.
- **Dec 30, 2:58am PT (between iterations).** Done: site PR 120's one open point. The tour's page now shows words for 1,550 more claims, and three stops still counted without them. They now
  count and light every statement the page shows: Cook 62, coloring 2,096 and 90, circuits without NOT gates 94 (F10.16). All new matches were read by eye. For chapter 2's next cut:
  leave out the 8 claims of its 89 on that rung that are about something else (`OFF` in `build_tug_walk.py`); "at least 89" stays true meanwhile, since 94 are right. Next: the second look at
  PR 120, then Thursday's daily on Thursday. Blocked: nothing.
- **Dec 30, 2:42am PT (between iterations).** Done: Monday's daily, "How deep does one question go?" (`tourvid/d0104/`, 1:32 in all; the video checker: 0 fails, 5 notes). The whole planned
  week is now made. New finding, F10.15: the map's longest chain is 22 questions, 19 of them asked in 86 minutes, and the first was answered by another road; the 19 are marked moot.
  Changed while making it: "easy" became "easier", because step 1's circuits can still be huge. Chapter 0's next cut, "Is anyone winning?", is recast with the map in view, rendered and checked (1:52 in all; 0 fails, 2 notes); it goes out Jan 1 or later, steps in 16. The sources generator
  no longer mixes `v0b` into `v0`. Next: Thursday's daily on Thursday. Waiting: site PR 120 (the guided tour in the tug page) for the pass.
- **Dec 30, 2:24am PT (between iterations).** Done: Saturday's and Sunday's dailies, both rendered and checked (0 fails each; the warnings are pronunciation notes and numbers the
  checker misread). New finding, F10.14: Equal leans on older ideas (half of its dated claims name work from 1982 or before; for Not equal it's 1992), and one of its open questions
  rests on Fermat, 1640, and on a paper of 1990 at once. Thursday to Sunday are now ready to publish, each on its own day. The tug page's guided tour (site PR 120) waits for
  the review. Next: Monday's daily, then chapter 0's next cut. Blocked: nothing.
- **Dec 30, 1:27am PT (between iterations).** Done: the recast of Tuesday's daily is live (site PR 118, merged 1:38am as 9b75131b1549, checked on desktop and iPhone 13). Friday's daily is recast so the map leads, rendered and checked (0 fails, 6 warnings, all about pronunciation).
  New finding, F10.13: the year's two big claims both land on Not equal's side of the map. October's would close one road (it starts from the belief that SAT is very slow) and
  open another (it needs a faster SAT). Next: the tug page's guided tour, then Saturday's daily (new question). Blocked: nothing.
- **Dec 30, 1:11am PT (between iterations).** Done: chapter 1's new cut is live (site PR 117). Thursday's daily is finished a day early (`tourvid/d1231/`): it opens on the whole
  tug of war, and its new ending shows that 460 of the map's 604 refuted claims come from one question filed both ways (RESEARCH.md F10.12). It no longer needs the paused log.
  Next: the recast of Tuesday's daily on the site, then the tug page's guided tour, then Friday's daily recast (design above). Blocked: nothing.
  Chapter 1, notes for its next cut (none blocking): a source of its own for 1975 (Pratt); say in the sources that "sure" means no coin flips (Adleman and Huang, 1992, were
  never wrong and fast on average); "like the hardest puzzles in one way"; names on screen for Pratt and for Agrawal, Kayal and Saxena; `tour.js`'s comment.
- **Dec 30, 12:43am PT (between iterations).** Done: Wednesday's daily is live (site PR 112), opening on the whole tug of war with two callouts. Tuesday's daily is recast the same way
  (`tourvid/d1229b/`, 1:38): where the 195,000 tasks added Dec 13 to 28 land on the map (RESEARCH.md F10.11). Chapter 1's title card now calls out its two groups of claims, primes and coloring.
  Next: chapter 1 on the site, then the recast in place of `pnp-2026-12-29.mp4`, then the tug page's guided tour, then Thursday's daily with the same opening. Blocked: nothing.
- Tue Dec 29, 11:36pm PT, iteration 35. OpenGoat is still paused: same counters and the same log, so no record refresh and no rope update.
  - Done: Wednesday's page is ready except for the daily's final data, which needs midnight. The old lines on the project page are fixed (the pause, the corrected
    field, the videos' lengths), its text beside the guided tour and tug 1 is under 300 words each, and its own numbers have sources. Chapter 1's page is built and tested.
    The guided tour inside the tug of war page passes all its tests on a build of today's site.
  - Started: chapter 0's next cut, "Is anyone winning?" (1:48, draft in `tourvid/v0b/`). Filed claims: Equal has more. Claims with a result: Not equal. Tasks settled
    before the pause: Equal. Our pull: Not equal. The count that would settle it is 0 to 0. Its middle part, one question asked over and over (F10.10), is being
    checked page by page before it is voiced again.
  - Next: Wednesday's daily after midnight, then chapter 1, then Thursday's daily and the guided tour. Blocked: nothing.
- Tue Dec 29, 5:41pm PT, iteration 34. OpenGoat is still paused: same counters and the same log as this morning, so no record refresh and no rope update.
  - Done: chapters 2, 3 and 6 are live on the corrected field (site PR 106, passed and merged 5:22pm; every live file is the passed one, checked on desktop and
    iPhone 13). The guided tour inside the tug of war page (item 26) is built and tested on both: taps, links, sharing, the replay, reduced motion, and
    the page without the tour's data. `?t=46#eq` on the tour page opens a chapter's video at that second. Mahaney's theorem added to RESEARCH.md (F2.40),
    with a written map of the page's marks.
  - Done, 6:00pm: statements for 742 more claims, read from OpenGoat's own pages one at a time (no refusals). Its bulk record leaves them out. All 11,200
    claims directly under an open one now have words on the page.
  - Next: Wednesday's daily after midnight, then chapter 1's new cut, then the guided tour. Blocked: nothing.
- Tue Dec 29, 11:59am PT: the redrawn field, its replay, chapters 4 and 5 and the two-minute video are live (site PR 104, passed and merged 11:55am). Every live
  file is the passed one; checked on desktop and iPhone 13.
  - Small thing for the next replay build: its last Not equal key is 8 claims off the field (6,234 and 4,245 against 6,242 and 4,237). Nobody sees it, because the
    page shows the field itself at the end.
  - The two-minute video's next cut drops "We update the rope every day" if the pause runs long.
  - The video checker gives 0 fails for Wednesday's daily, chapter 1's new cut and Saturday's daily.
  Next: after midnight, Wednesday's daily with the three old `home.yml` lines, then chapter 1, each in its own pull request. Blocked: nothing.
- Tue Dec 29, 11:33am PT, iteration 33: the dated corrections are live (site PR 103), and the redrawn field is up for review (site PR 104, a draft): the field and its
  replay on the true statuses, chapters 4 and 5 and the two-minute video.
  - **OpenGoat paused.** Its last task settled at 2:51am PT today and its log's last entry is from 2:54am. Its notice says new tasks and checks are
    "paused while we rebuild, and nothing is lost". The tug of war page and the tour say so. The record is refreshed (Dec 29, 10:59 UTC; totals unchanged).
  - **Found: what the pause left open.** Of the 905 claims open on our Dec 12 field, 835 have closed (589 with a result) and 70 are still open: 10 for Equal, 60
    for Not equal. Seventeen of those are broad directions; twenty are pieces of one covering puzzle. That is Wednesday's daily: data, script, voice and
    scenes are made and a trial render is running. "How does one lemma get proved?" moves to Sunday.
  - **Found: where the work goes.** Half of Equal's settled tasks since Sunday sit under 5 questions, all about three-coloring; half of Not equal's takes 544.
    Part of it is filing (Not equal hangs 44% of its tasks straight from the main question, Equal 16%), and the video says so. Checked against 150
    tasks picked at random and read. That is Saturday's daily: script, voice and scenes are made.
  - Chapter 1's new cut is rendered again on the corrected field, stamped Dec 30, and waits for tomorrow.
  Next: PR 104 live on its pass; Wednesday's daily after midnight, with the three old lines in the site's `home.yml`; chapter 1 on the corrected field; Saturday's daily.
  No rope update until the log moves. Blocked: nothing.
- Tue Dec 29, 9:30am PT: chapter 4's new cut and both dated corrections are live (site PR 102; the live file is the passed one, played on desktop
  and iPhone 13).
  - **Found: "open" on the field runs behind.** The field takes every status from OpenGoat's map file of Dec 12, 19:36 UTC. On the task pages, 25 of
    60 of its open claims (picked at random) had already been closed, 3 to 23 hours earlier. So every "still open" and "in play" is a count of the map, not of
    that day. Being fixed: `pipeline/recount_open.py` reads the page of each open or blocked claim (2,831, one at a time) and counts again. It
    reproduces every number of `tour/AUDIT.md` exactly before the new statuses go in.
  - **Next, in order:** the exact recount; then chapter 5 and the two-minute video in place, with a dated note on "open" everywhere the field's status is
    used (chapter 4's 0:42 too, the tug of war page too), one site PR. Chapter 1's re-cut is checked (0 fails) and waits for tomorrow.
  - **Drafted:** the dailies of Dec 31 (`d1231`, one missing pair of brackets) and Jan 1 (`d0101`, the year). Both are closed after midnight with fresh
    data. Before Jan 1 is published, look again for news on VP vs VNP and for the four milestones in the record's articles.
  - **For Jan 2, "Which ideas get the most work?":** since Sunday, half of Equal's settled work hangs from five questions; Not equal's top five hold 5 in 100 of
    its own. Counted by climbing each task's parents to the question under the root. Read the big questions' pages first.
- Tue Dec 29, 8:03am PT: the new endings, chapter 5 and chapter 2 are live on the field (site PRs 88, 91, 95 and 97, each passed, merged and played live on
  desktop and phone). Chapter 3, "Why take equal seriously?" (`tourvid/v3`, 2:14, was 3:31), is in its second review (site PR 99).
  **A mistake of ours, found while planning chapter 4:** the page and chapter 4's video say Equal's steps are shown false far more often than Not equal's.
  Read one by one, 460 of Equal's 516 refuted claims are one automatic sweep of small checks; without it there are 56, against 74 (F10.8,
  `pipeline/tug_refuted.py`). PR 99 takes the comparison off the page and says so. The same sweep makes up 759 of Equal's 976 blocked claims, so don't use
  that count either. Lesson, now a rule: before comparing two sides by a status, read what the claims behind it are.
  Chapter 4 is re-cut on the field with a new title, "Overnight, or the long haul?" (`tourvid/v4`, 1:52, was 3:00): one list of every program. Equal needs one
  of them; Not equal has to rule out all of them, so it builds in layers (F4.6, F9.9).
  Chapter 3 went live at 8:21am PT with the correction (site PR 99). A second reading: 554 of the 832 "withdrawn" claims behind a line in chapter 5 were never
  tried by anyone (F9.10), so the page gets a note beside that video. The voice tool dropped the spaces around respelled names ("Bill Gasarch" came out as one
  word): fixed in `tourvid/tools/tts.py`, for new lines only.
  8:29am: the review held chapter 4 (site PR 102): 6,267 and 3,617 are the page's end zones, a score, not "proofs under an open claim". Corrected to the plain count, 7,011 and
  3,732. The same mix-up was live in chapter 5 ("nothing open resting on them", 88% against 35%) and in the two-minute video's label at 0:53. All three get dated corrections on
  the page today, and the audit of every number is in `tour/AUDIT.md`. New rule: a label names its basis.
  8:50am: chapter 5 and the two-minute video cut again with plain counts (v5: 2:19.5, v9: only the 58 frames under its label changed). Chapter 1's notes list every mark.
  9:12am: chapter 4 is live (site PR 102). Then a random sample of 60 claims showed that OpenGoat's map of Dec 12 ran behind its own task pages, so many claims our field draws as open had
  already closed. All 2,831 it calls open or blocked were read, one page at a time. Corrected (tour/AUDIT.md, F9.11): pull 170 to 38, was 265 to 168; open 737 and 168, was 1,092 and 619.
  Two wrong turns were caught in review first: counting to the file's stamp (19:36) on a map that stops at 12:56 UTC, and taking the later map's "last changed" as a closing time.
  Lesson, now a rule: check a status from the map against the claims' own pages before it is said or drawn, at the moment the map shows.
  Done: dated notes for the tug of war page, the tour and the project page; the field and its replay rebuilt (`pipeline/fix_tug_status.py`, `fix_tug_history.py`); chapters 4 and 5 and the
  two-minute video re-voiced where a number moved, and rendering.
  Next: the notes go live, then the redrawn field with the three videos in one pull request; chapter 1 on Wednesday; Wednesday's daily and the rope's third update. Blocked: nothing.

- Tue Dec 29, 6:13am PT: the three label fixes are in "The tug of war" (`tourvid/v9`): the replay's running count says "estimated" until it lands on
  25,556; the VP ≠ VNP card says the proofs are claimed and mathematicians are still checking; "settled" is explained beside the rope. Only those three
  stretches changed. Chapter 6 (site PR 91) has its pass; chapter 5 is up as site PR 95, on top of it.
  Chapter 2 is re-cut on the field, "Why most experts say not equal" (`tourvid/v2`, 2:17, was 3:27): 124 poll answers as dots, the ladder of circuits
  with Not equal's claims lit rung by rung, the barriers on the map, and one claim that asks for both of the 1975 worlds (RESEARCH.md F10.1 to F10.3).
  The rung counts are "at least", on screen too: 10,174 of 12,332 statements could be read. Comments here and on the site no longer quote anyone's notes.
  6:20am: chapter 5 has its pass; chapter 2 is up as site PR 97. Merge order: 88 (its recheck is pending), 91, 95, 97.
  6:33am: "The tug of war" is live (site PR 88), and joelisjoel.org/pnp opens the project page. Checked on desktop and iPhone 13. The other three are
  restacked on it and wait for their passes at the new versions.
  6:49am: chapter 6's new ending is live (site PR 91), checked on desktop and iPhone 13. Chapter 2's ladder was recounted more strictly before
  going live: shallow 91 to 78, formulas 256 to 261, ordinary 161 to 130. 95 and 97 have their passes.
  Next: merge 95, then 97, one at a time; chapters 3, 4 and 1; the record's refresh from 11:13am PT; Wednesday's daily and rope
  after midnight. Blocked: nothing.
- Tue Dec 29, 5:31am PT, iteration 32: chapter 5 is re-cut on the field, with its new title, "Each side's best shot" (`tourvid/v5`, 2:19, was 3:15).
  Each line of attack lights up where its claims stand on the tug of war page's own field. What that shows, and the old charts didn't: nearly nine in
  ten of the claims on Williams' method are still in play, about one in three on the direct attack, and 6 of 147 on "it exists, but nobody will find it"
  (RESEARCH.md F9.7). The tour page's section quotes the same counts. New shared code: `src/fieldkit.js` (drawing helpers for the dailies and the chapters).
  A correction found on the way: our videos and the tour page said geometric complexity theory "has no line of its own". That is true of the map since Dec 7,
  but OpenGoat's first map had a whole program for it, 354 claims (RESEARCH.md F9.8). Chapter 5 and the page now say both. The review video
  (`tourvid/v8`, 1:02 or so, line b4) still says only the first half: fix it at its next cut. The page has a dated correction beside it.
  Also done since 4:50am: chapter 6 has its new ending (site PR 91, on top of PR 88); PR 88 took in the home page's new What's new format;
  Wednesday's daily is rebuilt on the field and waits for the day's numbers.
  Next: the reviews of PR 88 and PR 91; chapter 5's site draft; chapter 2 (script and scenes drafted: Not equal's claims by the rung of the ladder and the barrier they name, `pipeline/tug_rungs.py`); then 3, 4 and 1; after midnight, Wednesday's rope and daily. Blocked: nothing.
- Tue Dec 29, 4:28am PT: a change of plan (Joel, Dec 29). The two-minute video is redone with the visualization as its subject, and the opening
  shot names P vs NP. The same check now applies to every video in the series.
  Done: the new video, "The tug of war" (`tourvid/v9`, 2:15), has its script, voice, scenes and sources. The tug of war page's own field is in every shot.
  New data: who the claims cite (2,289 of them cite dated work, 1819 to 2026) and on which side (`tourvid/data/field_1212.json`). Music by
  the new house mix (`tools/encode_bed.sh`). Site PR 79 (Tuesday's daily, the rope) is live.
  4:50am: the final cut is 2:19 and up for review (site PR 88). It is first on the tour, and joelisjoel.org/pnp opens the project page.
  Measured against the same check: the field is on screen 0 of 207 seconds in chapter 2, 0 of 211 in chapter 3, 0 of 210 in chapter 4, and about
  40 of 195 in chapter 5. So site PR 83 stays on hold, and chapters 1 to 5 get re-cut with the field as the stage, chapter 5 first.
  Chapter 6 needs only its ending: a spoken line and the address.
  Next: the review's notes on PR 88; chapter 5's re-cut; after midnight, Wednesday's daily and rope. Blocked: nothing.
- Tue Dec 29, 4:11am PT: Tuesday's daily and the rope's second daily update are live (site PR 79, passed and merged 3:46am; the live video is the
  file that was passed). The new cuts of chapters 2 to 5 are up for review (site PR 83).
  - They replace the published files, so the site gets 1.9 MB smaller. Earlier notes said they add 56 MB: that was their whole size.
  - Chapter 3 was cut once more: no published reading was found for Hemaspaandra or Hopcroft, so both names are on screen and not spoken.
  - The tour page has the four new chapter titles, and US spelling throughout.
  - From Wednesday's daily on, numbers in the voice text are written as words, so the reading is fixed.
  - Next: the review's notes on PR 83; after midnight, Wednesday's counts, voice and render. Blocked: nothing.
- Tue Dec 29, 3:30am PT, between iterations 31 and 32: Tuesday's daily is made and up for review with the rope's second daily update (site PR 79,
  a draft until it is passed).
  - The log read finished: every task added from Dec 13, 7:16am to midnight Dec 29, Pacific, has a side. 194,996 tasks: Equal 75,894, Not equal
    73,692, Truth 45,182, none of the three 228. 61,300 (31%) share their description with another task, numbers aside: 41% of Equal's, 39% of Not
    equal's, 2% of Truth's. Most of Truth's came in one burst, Dec 19 to 23.
  - "You get twenty: four times five" could be heard as "twenty-four times five", so the line now says "That makes twenty, which is four times five."
  - The rope in the dailies picks its own dot size and tasks per dot, so it stays clear of its numbers as the week's counts grow.
  - `site_tour.py` keeps a video's length and source link while the site still has the file its page was written for. Without that, this rebuild would
    have pointed chapters 2 to 5 at the notes of cuts that aren't on the site yet.
  - A video's note on the project page is now its title and length only (house web style, Dec 29).
  - The page text for Wednesday's daily is written.
  - Next: the review's notes on PR 79, merge, check it live; then the pull request for chapters 2 to 5; after midnight, Wednesday's counts, voice and
    render. Blocked: nothing.
- Mon Dec 28, 11:40pm PT, iteration 31 (11:17pm run): record refreshed; chapters 2 to 5 rewritten and redrawn.
  - Refresh to 11:13pm PT, twelve hours after the last: 415,365 lemmas (+3,582), 303,861 checked (+2,121), 44,947 shown false (+53). No
    breakthrough flagged, and no news from OpenGoat that names P vs NP. Its map file hasn't changed since Dec 13.
  - Tuesday's daily has a new finding, from the part of the log read so far (Dec 13 to 17): about two in five new tasks read just like
    another one, except for the numbers. One question alone was cut into 847 numbered cases. The final numbers wait for the whole log.
  - Chapters 2 to 5: every name fix from `_gen/NAMES.md` is in and listened to. New titles: "Why do experts say not equal?", "Why take
    equal seriously?", "Overnight, or the long haul?", "Each side's best shot". No random marks are left as ornament: chapter 3's cover is
    all 4,096 strings of 12 bits, its map is the true shortest loop through 12 US cities (7,858 miles, worked out exactly), and the
    space of programs is drawn as rows that double; chapter 2's natural-proofs test is a real one, on functions from real circuits.
  - The four are rendered and checked (Dec 29, 12:35am PT): -14 LUFS, peaks under -2 dB, no empty or black stretch, and each has a written map of
    its marks in `sources.md`. The checker's only fails are name readings for review to confirm by ear. With their site PR go the new titles in
    `pages/tour.html` (`#neq`, `#eq`, `#styles`, `#champs`) and "three-coloring" there; not before, since Tuesday's PR runs `site_tour.py` too.
  - Wednesday's daily is drafted (item 13).
  - End cards (Dec 29, 12:50am PT): Joel asked us to stop calling out the synthetic voice and the music. The note is gone from the end cards in code
    (chapters, review, two-minute video, dailies), the clip's text and the voice guides; the license credits stay. Chapters 2 to 5 get the new
    end card before they go out; published videos keep theirs until their next cut.
  - Next: finish Tuesday's daily when the log read ends (about 2:45am PT); one site PR for the daily and the rope, then one for these four
    chapters. Blocked: nothing.
- Mon Dec 28, 8:22pm PT, iteration 30 (in progress): daily videos are back, and we can draw our own map.
  - **Sides can be told from public data.** Every task added to OpenGoat's log names its parent; climbing parents ends at Equal, Not
    equal or Truth. Checked against OpenGoat's last map (Dec 13): 60 of 60 lemmas picked at random land on the side the map gives.
    `pipeline/side_map.py` reads the log from Dec 12 on (one request at a time, about 5 s a page, 5,700 pages) and keeps ids, times,
    parents and a fingerprint of each task's wording, never names or texts.
  - OpenGoat also lists every checked proof with its time (`/c/pnp/proofs/<k>.json`, 160 pages): 128,800 since Dec 12.
  - Found on the way: many new lemmas are one sentence with other numbers. On Dec 28 a sum of even numbers was proved together with five
    near copies in under three minutes, all for one question about coloring graphs with three colors. It is Tuesday's example.
  - Built: Tuesday's script and scenes (`tourvid/d1229/`), the shared daily kit, the site step, and a page where the daily's video leads
    (site branch, no pull request yet). Laid out with stand-in numbers, which are not in the repository.
  - Next, once the log is read (early Tuesday): `settled_log.py` to midnight, `daily_map.py` (it stops if any task has no side), voice,
    render, the review; then the rope update with its new wording, one pull request, live check. Blocked: nothing.
  - The tour's Share menu now tags links the house way (web style 20261228c: `utm_source`, `utm_medium=share`, `utm_campaign` = the video's
    file name). Goes out with the same pull request, through `site_tour.py`. If 20261228e is out by then, pin to that (same code).
  - The pull request changes a template other projects share (`_includes/versions.html`), so it needs an OK as well as the pass.
    Its description names the setting (`versions_index: after`, off unless an item sets it) and the pages compared before and after:
    Riemann, Riemann for High School, Thought Balloons and Left to Solve are the same but for white space; every other page is identical.
- Mon Dec 28, 5:50pm PT, iteration 29: the tour has a front door, "Three colors, a million dollars": P vs NP in two minutes (2:03), told with one
  real puzzle, coloring the US map with three colors. Live 6:02pm PT (site PR 62, checked at af1dbb6; live files match, plays on desktop and phone).
  the review checked the map facts with a third method of its own and agreed on every one.
  Done: every coloring worked out from Census shapes and checked by a second solver (`_gen/map_data.mjs`, `_gen/map_check.py`). Four colors do the
  48 states, three stop at 46, and Nevada's ring of five neighbors is why. Of the 48 county maps, three colors do 7. Telling which maps they
  can do is NP-complete, so the puzzle is the question itself (RESEARCH.md section 8). Script, voice, scenes, mix, the video checker with 0 fails, a "Start
  here" section on the tour page, first place in the project page's entry. The checking script missed one border at first (Lexington, Virginia, whose
  outline shrinks to a point); explained in the script, and the answer for Virginia is the same either way.
  No refresh: the record of 11:14am PT is under 12 hours old. Joel: nothing new since 11am.
  Next: the page's two wording fixes go out with the next tour update (24b); the record refresh at 11:17pm; Tuesday morning the second daily rope update (the review's
  pass 2 of 3) and the daily status. Blocked: nothing. Waiting on Joel: "track plays: yes", the gentler mix.
- Mon Dec 28, 12:15pm PT, iteration 28: chapter 6 has a new cut, "What would answer it?" (3:01). Live 12:36pm PT (site PR 59, checked at e9c1b7e19c97; live files match, plays on desktop and
  iPhone): joelisjoel.org/projects/pnp/tour/#watch. One map carries it:
  an arrow means "prove this, and that follows". Karp's 21 problems reach P = NP, three results reach P ≠ NP, and some famous results reach
  neither. The surprise is Williams' next landmark, NEXP needs big circuits: it's already true if P = NP (RESEARCH.md F6.8, proof written out).
  Every mark has a meaning, listed in `tourvid/v6/sources.md`. Caught in our own check: a row that said "every other proof system: open", which is
  wrong because some others have proved bounds; and "Lean", heard as "lane" under the music in one line, so the voice says "a computer" there.
  Record refreshed at 11:14am PT, no big news. Since 11:14pm Sunday: lemmas 407,953 → 411,783; checked 298,783 → 301,740; refuted 44,834 →
  44,894. The breakthrough field is empty. Pulls are unchanged. The rope check now asks about a jump once, like our builder.
  Next: Tuesday's rope update, the second of three passes. Then chapter 0's next cut, which waits for the
  rope's first full week (Jan 3). Blocked: expert photos.
- Mon Dec 28, 5:53am PT, iteration 27: the live rope and the tour's Share menu are on the site (site PR 56, checked at 443acaac1834). The live files
  match it, and the pages run clean on desktop and iPhone: joelisjoel.org/projects/pnp/tug/. By 5:08am PT Equal had settled 5,505 and Not equal
  5,163 since midnight on Dec 27. The series rules for daily updates are merged too. The review recounted our list against OpenGoat's log
  and found one overstatement of ours: Truth's record holds 22,567 items, of which 20,231 are proved, and we had called them all
  re-checked. It was in four places; all are fixed. Also from the review: 7 in 100 settled tasks, nearly all proofs, reach the log late (an hour at
  the median, 9.7 at most), so past hours can grow a little. The page says so.
  `daily_rope.sh` is tested end to end: under a minute with the cache kept.
  Nothing new from Joel. The record was refreshed at 11:14pm PT Sunday, so the next refresh is due at the 11:17am run.
  Next: Tuesday's rope update (the second pass); chapter 6's next cut, planned from here ("What would answer it?", no random dots, two-corner
  credits). Blocked: expert photos.
- Mon Dec 28, 1:28am PT, after iteration 26: the rope is counted from OpenGoat's public log now, not its totals. The review asked where the word
  "settled" comes from, and checking it showed that the totals trail the log: over about 20 hours the whole total rose by 4,945 while the log
  shows 7,706 tasks settling. So the rush of 3,144 tasks we logged on Sunday afternoon was 1,881 by the log, and the rest was the total
  catching up. Counted from midnight PT on Dec 27 to 1:23am PT on Dec 28, Equal settled 4,338 and Not equal 4,269, almost level. (From
  3:50am, where our first readings began, Not equal leads, 3,666 to 3,578 by 11:23pm: at this size the lead depends on where you
  start.) Checked on 60 tasks picked at random. `live.json` holds numbers only, and every word and link is in the page. The page, its map
  of marks, the picture, the project page's entry and the series rules all say the same.
  Next, 5:17am Mon: `settled_log.py`, `build_tug_live.py`, `tug_cover.cjs`, rebuild the tour, then the site PR to review. Blocked: expert photos.
- Sun Dec 27, 11:24pm PT, iteration 26: the record is refreshed (Dec 28, 07:14 UTC: 407,953 lemmas, 298,783 checked, 44,834 refuted). No big news:
  nothing proved names P vs NP, and the side map is still the file of Dec 13. OpenGoat's latest headlines are a bound for
  six-input circuits and a floor on writing the permanent with determinants. On the live rope the lead changed hands: since 3:50am
  PT on Dec 27 Not equal has settled 2,408 tasks and Equal 2,359, almost level, and the page now says "almost level" within 2%.
  Monday's site update is built and committed on the site branch, not yet a pull request: the rope, the tour with its Share menus,
  the project page's entry and a dated picture (`pipeline/tug_cover.cjs`). Two wordings fixed on the way: Truth was called a team, and
  the tour used "settled" in a narrower sense than the rope page. The rope's rules are written into the series file (in review).
  Next, 5:17am Mon: `side_live.py`, `build_tug_live.py`, `tug_cover.cjs`, rebuild the tour, then the site PR to review. Its body also says
  that the project page's own share row is replaced by the studio's site-wide PR, not ours. Blocked: expert photos.
- Sun Dec 27, 7:36pm PT: the Share menu is built into the tour (22): 8 videos, 8 menus, nothing loose, tested on desktop, pane and iPhone and with
  scripts off. The review now requires it for any tour build, so Monday's site PR carries the rope and the menu together. The tug page has
  a written map of what every mark shows (`pages/tug_v2.sources.md`). Writing it caught one more wrong line on the page: a lemma's
  place on the field is half the proved work under it, not only its reach.
  the review agreed to one site PR for both pages. Its body needs: the tour's check result with its warnings, and the paths to both maps
  (`pnp/pages/tug_v2.sources.md`, and "What each mark shows" in `pnp/tour/RESEARCH.md`).
  It must not touch the site-wide menu files (`_includes/share.html`, `assets/share.js`, `assets/site.css`): another site PR changes those.
  Our copy stays in `projects/pnp/tour/`. Once that PR is in, a later build can use the shared script.
- Sun Dec 27, 7:32pm PT, after iteration 25: two house rules from Joel, both checked there. The rope and the Dec 12 field are redrawn
  with nothing random (23). Two faults of ours came out on the way: the page's draft said the field places lemmas by strength, and it's by
  how far they reach toward the question; and the first unjittered grid rounded block widths, so a slow block looked wider than a
  faster one. Both are fixed. The Share menu (22) waits for the studio's component.
  Next: 11:17pm, refresh the record; 5:17am Mon, the rope's site PR to review. Blocked: expert photos.
- Sun Dec 27, 5:34pm PT, iteration 25: the live rope (18) is built and tested, and waits for 24 hours of readings (3:50am PT). The
  ninth reading showed a rush: 3,144 tasks settled between 12:21pm and 5:16pm PT, against 762 in the eight and a half hours before.
  So I looked at what they are. In a sample of 145 settled tasks, 30 are checked proofs and 115 are answers OpenGoat's own reviewers
  accepted, 36 of them in the hour after 3pm PT. Both sides rose about equally. That makes it a count of work closed, not of theorems, and
  the page now says so. New from Joel: compelling titles (17c) and knowing who watches (21).
  Next: 11:17pm, refresh the record; 5:17am Mon, the rope's site PR to review. Blocked: expert photos.
- Sun Dec 27, 1:24pm PT: chapters 1 to 5 are live (site PR 51, checked at 1dd8d37; the live files match it, clean at desktop and iPhone sizes):
  joelisjoel.org/projects/pnp/tour/. From the pass, for chapters 0 and 6 at their next cut: the two-corner credits (17b has it).
  Next: a side reading each run; the live rope (18) on Mon Dec 28; the next record refresh from 11:16pm PT. Blocked: expert photos.
- Sun Dec 27, 12:46pm PT: the review sent PR 51 back with one fix, and it was right. The line re-voiced in iteration 24 (chapter 3, `b2`) was
  written by hand and skipped the name table, so Agrawal, Kayal and Saxena lost their readings. `_gen/scripts.py` now runs
  the table over hand-written lines too. A first note here also said "Moshe" had been read as one syllable: it hadn't, in any cut;
  only a bare test was. It has the house reading again. Rule: when a line is re-voiced, read its new `say` in narration.json.
- Sun Dec 27, 12:22pm PT, iteration 24: the record is refreshed (19:16 UTC: 405,001 lemmas, 296,908 checked, 44,790 refuted; no big
  news), and chapters 1 to 5 are recut and in review (site PR 51). Each opens on its own picture: a key meeting a wall, the ladder,
  a dashed key among dots, a bridge, the champion lines. No scene opens on an empty screen now, the music is quieter, and the
  voice takes 83 to 85%. In chapter 3 "Kayal and Saxena"
  ran together, so there is a pause between them now. The checker's "caption contrast 3.4 to 1" is the corner credit, not the
  captions (they are about 16 to 1). An eighth side reading is saved for 18.
  Next: the verdict on PR 51, then merge and check it live; the live rope (18) on Mon Dec 28, once there are 24 hours of
  readings (from 3:50am PT). Blocked: expert photos (the photo hosts).
- Sun Dec 27, 6:26am PT: the review video is live (site PR 50, checked at a7db694; live files match, clean at desktop and iPhone
  sizes): joelisjoel.org/projects/pnp/tour/#review. The review recomputed the numbers and read each OpenGoat quote in context.
  One nit for the site's next change: the player on the project page is still titled "Guided tour · the case for each side".
  Next: the record refresh (due from 10:51am PT), a side reading each run, and 18's page on Dec 28. Blocked: expert photos.
- Sun Dec 27, 6:05am PT, iteration 23: 19 is made and in review (site PR 50). "Is OpenGoat getting closer?", 3:31, on the record of
  Dec 26: eight lines and whom experts back, four tests, three blind spots, and a verdict: steady at checking mathematics, and
  nothing we found shows the question itself is closer. It sits after chapter 6 on the tour page (`#review`) and leads the tour's videos on the
  project page. First piece on the house's two-corner credits (`v8/overlays.json`). A second reader argued OpenGoat's side
  first, and that changed seven lines; one was a plain error, a finding dated a day too early (`REVIEW-NOTES.md`). Rule: put
  UTC times next to each other before writing "before" or "after". A sixth reading for 18 is saved.
  Next: the review of PR 50; then 18 on Dec 28. Blocked: expert photos (the photo hosts), so the video uses name cards.
- Sat Dec 26, 11:58pm PT, iteration 19: chapter 5's chart at 2:05 is now the tug of war field: Equal's two expert lines left of the rope,
  Not equal's six right, one dot for each step, open ones at the rope, proved ones behind, dated Dec 13 because the counts come
  from the map file. Geometric complexity theory's place is empty. `beyond_champions` in tour.json counts the work not shown,
  each step once. The page is rebuilt around the videos: seven of them, 126 to 179 words each (the long page is in
  `pages/tour.html`'s history), with a download link and line-by-line sources under each. Charter written for the review video.
  Then: site PR 40 went live. Chapters 2, 3 and 4 had their side counts dated "by Dec 13" (`MAP_DAY` in `src/series.js`; same
  audio, new pictures) and went live in site PR 41 with chapter 5's field and the short page (Dec 27, 12:26am PT). First research for the review video
  is in `tour/REVIEW-NOTES.md`; it lists how fresh each of OpenGoat's public files is.
  Next: 19. Blocked: the photo host (commons.wikimedia.org, upload.wikimedia.org) isn't reachable from the workspace yet.
- Sun Dec 27, 5:03am PT, iteration 22: 18 started. Ten ways to weigh the live open list give ten answers, from 3.2 to 1 for Equal to
  3.5 to 1 for Not equal, so no new pull score. The live rope will count finished tasks. First readings saved: from 11:50 to
  13:02 UTC Equal finished 49 and Not equal 62. Next: 19's script; the page change on Dec 28. Blocked: nothing.
- Sun Dec 27, 5:01am PT: chapter 0 v3 and the corrected chapter 6 are live (site PR 49, checked at f5b3946, live files match).
  Next: 18, the tug of war from OpenGoat's two live files; then 19's script. Blocked: nothing.
- Sun Dec 27, 4:50am PT, iteration 21, second cut: the review passed chapter 6 and the title cards and sent chapter 0 back. "That picture
  is two weeks old", right after the Dec 13 pull, made the live task totals sound like an update of it, as if Equal had caught up.
  The line and its picture now open on "a different count: tasks". Rule: never put two different counts in before-and-after order.
- Sun Dec 27, 4:20am PT, iteration 21: **a correction.** We said no public file shows which side a step after Dec 13 is on. That
  was wrong: only the old file at data.pequalnp.com stopped. OpenGoat's own site serves live totals per side, every open task
  with its side, and a record for each step. Checked: all 170 open tasks also on the Dec 13 map have the same side in both;
  70 sampled steps all opened, 30 of 30 known sides match and all 40 newer ones trace to a side. (Guessing the side from a
  step's title got 69% right on the latest fifth of the known ones, so no guessing.) New `pipeline/side_live.py`. Chapter 0
  (c7) and chapter 6 (d3) now show the live counts, and chapter 0 opens on a title card over the field. Page, charter and
  notes corrected. Live totals count questions, readings and computations too, so they aren't compared with Dec 13's lemmas.
  Next: the review, then 19 and 18. Blocked: nothing.
- Sat Dec 26, 11:12pm PT, iteration 18: a viewer read chapter 1's caption "Equal, meanwhile, tries to build." as cut off. It was
  whole, but the sentence had no ending: now "tries to build one fast method." Chapter 0's "One checked proof would." became
  "would settle it." New cuts of chapters 0, 1 and 6 on the record of Dec 27, 06:51 UTC, with the map-file lines rewritten and
  their two charts redrawn (0: c7, 6: d3). A date no longer splits over two caption rows. Page: 16b done, by folding the
  Equal side's smaller lines, older news and the champion cards' details, with every number and source kept. The project page
  shows no note for a version's first video, so corrections must go in the tour or the video. Truth's count in chapter 0
  (25,542) also comes from the stopped file and now says "by Dec 13". Two names, "Riemann" and "Alpöge", still trip the
  speech checker in chapter 0; the phonemes are right, a person should listen. Next: 18. Blocked: nothing.
- Sat Dec 26, 10:55pm PT, iteration 17: a correction, from a reader's question. The page, two videos and our status notes read
  "OpenGoat's map hasn't changed since Dec 13" as if the work had stopped. The map is one public file, and only the file
  stopped: 101,550 of the 104,308 contributed steps accepted since then aren't on it, and all 46,335 from before are. New
  `pipeline/map_state.py` tests this on every refresh. While the file is stale, the pull is held at the file's own date
  (757 to 636; it had been fading to 525 and 437 for no reason in the record), the rope ends there, every count read from
  the map carries its date, the watch row says "can't tell yet", and `news_v2.py` says the map is stale. Record refreshed
  (Dec 27, 06:51 UTC: 401,031 lemmas, 295,302 checked, 44,716 refuted). Next: 16b, then 18. Blocked: nothing.
- Sat Dec 26, 8:28pm PT, iteration 16: the guided tour is live as a draft (site pull request 29, merged at the version
  the review passed; checked live on desktop and iPhone 13: errors 0, policy errors 0, contributor names 0 of 391).
  the small notes are fixed in the source: Fortnow and Gasarch lines dated, the covering puzzle's open steps counted
  the same way in chapters 0 and 3 (2,408), the pull's 76% next to 72% of the steps explained, Levin's credit, and the
  long cut sentence split. Its length note is backlog 16b.
  Backlog 17: all seven videos re-voiced where a number moved, with the 8c fixes, on the record of Dec 26 19:14 UTC.
  Reveals are keyed to the Medi voice, which runs about 5% faster than the raw line. The checker on my side led to
  one more render: the credit is on every frame, all text is inside title-safe (`tools/safe_text.mjs`), captions stay to
  two rows and no longer split "3.1". Sound: programme -14.0 LUFS, true peak -2.2 to -2.3 dBTP. For the ear: the names
  Khachiyan, Knuth, Vardi, Woeginger, Mulmuley, Levent Alpöge and Lior. Two more fixes before review: captions now change
  with the voice (they ran 0.4 s off on average, 1.8 s at most; 213 of 213 pieces confirmed by speech recognition), and
  no scene in chapters 4 or 6 opens on an empty picture. Live Dec 26, 9:37pm PT (site pull request 32):
  the live files match the tested ones byte for byte, and the live pages load clean on desktop and iPhone 13. Checked: pass
  as drafts, with notes for the next cut (backlog 17b). Next: 16b, then 18. Blocked: nothing.
- Sat Dec 26, 7:27pm PT, iteration 15: the P vs NP pages update is live (site pull request 12, merged at the version the review passed;
  checked live on desktop and phone; contributor names in the live files: 0 of 391). The tour's site copy is built
  (`pipeline/site_tour.py`): breadcrumb, link preview, Tag Manager with the site's usual policy, `?v=` hashes on tour.js
  and tour.json. The whole site builds with Jekyll; the project page and the tour checked on desktop, iPhone 13 and
  reduced motion: policy errors 0, errors 0, dead links 0, no sideways scroll, names 0. Next: the review of the
  tour's pull request, merge, live check; then item 17. Blocked: nothing.
- Sat Dec 26, 6:52pm PT, correction to iteration 14: chapter 5's new note said neither side's biggest line is one experts
  name. Wrong for Equal: "Write the permanent as a small determinant" is the other side of the question geometric
  complexity theory and algebraic circuits ask (their cards, C3, C6), and if November's VP ≠ VNP proofs hold no small
  determinant exists. The note now says so, with its source. Also removed: "the fleet chooses its own work", which had
  no source. The numbers (16% and 1%) are unchanged: each is the share in that side's own champion lines. Checked
  desktop, iPhone 13 and reduced motion: CSP 0, errors 0. Goal for the week set, above the backlog. Next: refresh, then
  the tour's site-ready copy. Blocked: going on the site waits for Joel's yes.
- Sat Dec 26, 5:20pm PT, iteration 14: backlog 15 (new). No refresh (the record of Dec 26 19:14 UTC is 6 hours old).
  Chapter 5 compared where experts look with the fleet's proved and open steps; it now also shows where the pull is
  today. Only 16% of Not equal's pull (82 of 525) and 1% of Equal's (5 of 437) sits in the eight lines the chapter
  follows; each side's biggest line (the covering puzzle, the permanent as a small determinant) is outside them.
  "Today's pull" under the chapter's bars: a bar per side, solid for that share, and a note that the fleet chooses its
  own work, so where it pulls hardest says nothing about which line is closest to a proof; linked to chapter 0. Each
  champion card adds its pull (Williams' method 35, direct circuit bounds 26, ...). Every number from tour.json
  (champions.*.pull, strands.champ_share and lead_champ, build_tour_data.py). Checked desktop, iPhone 13 and reduced
  motion: CSP 0, errors 0, no outside requests, no sideways scroll, no usernames. Next: refresh at the next run, then
  backlog 13 if a side moves, or another design round. Blocked: backlog 10's last parts wait for the tour on the site;
  v4 and the rest of 8c wait for Joel's notes on the chapter drafts.
- Sat Dec 26, 11:21am PT, iteration 13: refresh + backlog 14's follow-ups. Record of Dec 26 19:14 UTC (no open record
  changed; the cache made it quick). Big news: none (no breakthrough flag, nothing newly proved that names P vs NP, no
  pull swing of a tenth). Lemmas 396,510 (+3,740), checked 293,370 (+1,657), refuted 44,662 (+31). Both sides still
  unchanged since Dec 13 15:16 UTC; pulls drift down with time (Not equal 524.6, Equal 437.1, ratio 1.20); the biggest
  lines' shares hold at 76% and 93%. OpenGoat's latest status line: "Three-colouring determinant size grows at least
  linearly from seven vertices onward". Chapter 6's watch list gains "Each side's biggest line" (if either closes,
  is refuted or set aside, the knot swings: that shows where the work moved, not who is right), linked to chapter 0's
  new panel; the recap's chapter 0 line carries the finding. Checked desktop, iPhone 13 and reduced motion: CSP 0,
  errors 0, no outside requests, no sideways scroll, no usernames. Next: backlog 13 when a side moves; otherwise a new
  design round (candidates: chapter 5's champion cards say how much of each champion's work sits in its side's biggest
  line). Blocked: backlog 10's last parts wait for the tour on the site; v4 and the rest of 8c wait for Joel's notes on
  the chapter drafts.
- Sat Dec 26, 5:28am PT, iteration 12: new backlog 14. No refresh (the record of Dec 26 07:15 UTC is 6 hours old).
  Backlog 10's last parts (tour stops on the tug page, a link to the tour) still wait until the tour is on the site, so
  this run looked inside the rope instead. Finding: each side's pull is almost all one line. 76% of Not equal's pull
  (402 of 526) is the covering puzzle on a 25 by 30 table, 2,409 of its 3,345 open steps; 93% of Equal's (405 of 438)
  is writing the permanent as a small determinant, 2,437 of its 2,604. Both lines were cut into many pieces (the record's
  "certified cuts"), in opposite shapes: the puzzle's 2,814 pieces fan out over 8 levels and widen as they go (1,067 at
  level 8, 775 open); the permanent line's 742 narrow from 477 at level 1 (78% proved) to 6 at level 6. Chapter 0 now
  has "What each rope is made of": a bar per side (length its pull, solid part its biggest line) and the two cuts drawn
  level by level on one scale; every number from tour.json (`strands`, build_tour_data.py), OpenGoat's own phrase
  sourced as F0.21. Dropped on the way: a guess that Equal words its steps as questions (both sides 0.8%). Checked
  desktop, iPhone 13 and reduced motion: CSP 0, errors 0, no outside requests, no sideways scroll, no usernames. Next:
  the same breakdown in tour chapter 6's watch list (watch the lead line's share), or 13 when a side moves. Blocked:
  backlog 10's last parts wait for the tour on the site; v4 and the rest of 8c wait for Joel's notes on the chapter drafts.
- Sat Dec 26, 1:02am PT, iteration 11: refresh + backlog 12, and 8c's sources lists. Record of Dec 26 07:15 UTC
  (fresh fetch of all 7,079 open records). Big news: none (no breakthrough flag, nothing newly proved that names
  P vs NP, no pull swing of a tenth). Lemmas 392,770 (+7,489), checked 291,713 (+2,717), refuted 44,631 (+92). Both
  sides unchanged since Dec 13 15:16 UTC; pulls drift down with time (Not equal 528.3 to 525.9, Equal 440.4 to 438.3,
  ratio 1.20); a few proved units moved from the end zone to the stands as what rested on them closed. OpenGoat's
  latest headline: "Width three branching program generators still keep a double log seed factor". RUNBOOK steps 1–7
  rewritten for the tug (6e101fe), its loudness corrected to the house kit's −14 LUFS; a sources.md for each chapter
  video (c5f2e12). Tour checked headless on desktop, iPhone 13 and reduced motion: no errors, CSP self only. Next:
  backlog 10's last part (tour stops on the tug page) or 13 when a side moves. Blocked: building v4 and the rest of
  8c wait for Joel's notes on the seven chapter drafts.
- Fri Dec 25, 5:20pm PT, iteration 10: backlog 11. No refresh (the record of Dec 25 13:29 UTC is under 12 hours old).
  Explainer v4 is now the series' front door: one three-minute video, "the tour in three minutes", carrying one question
  (if almost every expert bets on not equal, why can't anyone prove it, and what would it take?) through eight beats, and
  ending on the seven chapters. Storyboard in `tourvid/v7/STORYBOARD.md`: 367 words of narration, each line reusing
  approved chapter wording with its research fact (24 ids, all checked against RESEARCH.md), 84% voice with holds at the
  reveals, the chapter scenes to reuse beat by beat, and two new pictures (the knot's path as a cold open, the seven
  chapters as an end card). Nothing visible changed on the tour. Next: backlog 12 (rewrite RUNBOOK steps 1–7 for the
  tug of war). Blocked: building v4 waits for Joel's notes on the seven chapter drafts.
- Fri Dec 25, 11:24am PT, iteration 9: backlog 10, second part. No refresh (the record of Dec 25 13:29 UTC is 6 hours old).
  Chapter 3 gets its one motion: "We've been surprised before" is now a map of problems (in P, unsettled, and
  NP-complete behind a wall), the same picture as the chapter 3 video. Play runs 1971 to 2026, one stop per surprise:
  SAT (Cook), Karp's 21, linear programming into P (1979), primes (2002), graph isomorphism almost (2015–17), the claimed
  faster 3-SAT (Oct 2026), ending on "None crossed the wall". Every stop reuses a fact the panel's list already sources.
  Columns on a wide panel, bands on a phone. Checked desktop, iPhone 13 and reduced motion: CSP 0, errors 0, no outside
  requests, no sideways scroll, no usernames. Every chapter now has one motion. Next: backlog 10's other parts (tour stops
  on the tug page, and a link from it to the tour, both only once the tour is on the site), or backlog 11 (explainer v4
  storyboard from the tour). Blocked: nothing.
- Fri Dec 25, 5:40am PT, iteration 8: refresh, then backlog 10, first part. Record of Dec 25 13:29 UTC: lemmas 379,193 →
  385,281, checked 285,901 → 288,996, refuted 44,372 → 44,539. No breakthrough; both maps still unchanged since Dec 13
  15:16 UTC; pull Equal 442.0 → 440.4, Not equal 530.2 → 528.3 (ratio 1.20: both fade together as their open steps age).
  Stripped snapshot `snapshots/2026-12-25T1329Z.json`. Chapter 0 gets its one motion: the rope now leans toward the
  stronger pull, as on the tug page (it had leaned toward the weaker side, a bug), and under it runs the knot's path since
  both sides got going, time running down; Replay walks it through three phases computed from the record (`history` in
  tour.json): neck and neck Dec 7–11 (the lead changed hands 7 times), Dec 11 (Not equal gained 5,644 open steps in an
  hour, pull 25.4× Equal's), still since Dec 13. Checked desktop, iPhone 13 and reduced motion: CSP 0, errors 0, no
  outside requests, no sideways scroll, no usernames. Next: backlog 10, second part (chapter 3's lanes are the other
  chapter without a motion). Private preview updated (it also takes the Dec 25 wording fix: small circuits "at least as
  strong as fast programs"); the rope's labels now use the page's own display face.
  Blocked: nothing.
- Fri Dec 25, 2:42am PT, chapter videos: second set of seven drafts sent, replacing every earlier copy: Saxena,
  Agrawal and Fortnow readings (af8fd61) and captions inside title-safe (d8812d6, house rule). Each cut -15 LUFS, no
  black stretches, no metadata. Title-safe now flags only scene text near the edges (e.g. chapter 0's claim cards):
  for the holds round in 8c.
- Fri Dec 25, 2:06am PT, chapter videos: the checker's early warning on the seven listen copies (names and pace) sent to
  the review with full provenance; the review to rule on the names the recognizer flagged (Vardi and Fortnow first).
  Pre-publish steps are backlog 8c.
- Fri Dec 25, 1:57am PT, chapter videos: all seven cut and sent as phone drafts for one listen (they replace the
  first chapter 1). the second pass: one more on-screen fix (chapter 4's wall card and chapter 5's bridge say
  "of that kind" / "of that class"), László, Babai, Sudoku and Levent said right, chapter 1's switch puzzle and the
  definition of quick read slower (d9d3be1, 2577332). Each cut: -15 LUFS, no black stretches; 2:51.5 to 3:17.
  the full check runs here on each cut; the first two need a sources.md for their numbers (a
  pre-publish step) and list name readings for a reviewer to confirm. Publishing waits for the pass and a yes.
- Fri Dec 25, 1:17am PT, chapter videos: scene builders re-keyed all seven to the fixed scripts (cc45674, 68fb32c).
  the review re-read the scripts: PASS with one must-fix: v4 d4 had said "no small circuits" (NEXP outside P/poly, still open),
  so it now says small shallow (ACC0) in words and on screen; three nits taken (54dcd88). A review packet
  (_gen/REVIEW.md: the IPA for every name, pace per line) caught Aaronson, Moshe and Ketan misread; fixed with slots
  pinned (bde35c7). Chapters 0, 1, 2 and 5 re-encoding; 3 and 4 rendering. Next: check each cut, send the seven phone copies
  for one listen pass, then the notes on the packet.

- Fri Dec 25, 12:47am PT, chapter videos: scenes built for all seven and checked; chapters 1, 5 and 6 rendered. the script
  review came back NOT YET (6 must-fixes: unhedged autumn claims, "weaker machines", small circuits, Super Mario Bros. is
  PSPACE-complete, Gasarch's 2019 poll plan; plus credits and dates). All fixed at 5fdb44a, re-voiced, re-read requested.
  The same "weaker machines" slip fixed on the tour page (the private preview still has the old line: next run
  republishes it). Chapter 1's first cut went to Joel before the verdict: to be replaced. Next: scene builders match
  the new lines, then render all seven. Blocked: nothing.
- Fri Dec 25, 12:04am PT, chapter videos started (asked Dec 24, late evening): "put each chapter into a 3-minute video explainer
  and go deep." Seven videos, one per chapter, in `pnp/tourvid/` (kit, scripts with fact ids, brief; README). Scripts
  written and voiced (2:49 to 3:10); scene builders working on all seven; scripts sent to review. Next:
  check each video's contact sheets, render, encode, send Joel phone copies. Blocked: nothing.
- Thu Dec 24, 11:39pm PT, re-check: passed at b98a0ac (phone order, hedges, CSP and fonts, wording, privacy). For the site
  version: match the site's CSP convention (analytics hosts, as the tug page in the site PR), only after that PR merges
  and Joel says go. Next: refresh at the next run, then backlog 10 (design rounds). Blocked: nothing.
- Thu Dec 24, 11:36pm PT, the review, backlog 9: the first review of chapters 0–6 said "not yet", with three
  must-fixes, all done. (1) Phone reading order: on narrow screens every chapter but 0 now puts its numbered argument
  before its figures, chapter 5's cards open folded (a "Best result, barrier, quotes" toggle; a link to a card opens it)
  and the bar note says the bars show effort, not closeness; chapter 5 on a phone went from about 7,400 px to 4,800.
  (2) The autumn claims hedged the same way everywhere (RESEARCH C10). (3) A self-only Content-Security-Policy, the script
  moved to `pages/tour.js`, and no Google Fonts: the display face is a 19 KB subset of the OFL font already vendored for
  the explainer, in `pages/fonts/` with its licence. My earlier "CSP 0" checks counted violations of a policy the page
  didn't have; the page now has one, and the check also lists outside requests (none). Should-fixes done too: "Tour's
  order", "lines that come up most in expert writing and polls", the dated ch5 lede, the 6.2 caveat, Knuth's quote, plain
  words for NEXP ⊄ P/poly, Frege and Kolmogorov complexity, the ω lower bound, "as of Oct 7", Levin's search. Checked
  desktop and phone, all chapters: CSP 0, errors 0, no outside requests, no sideways scroll, no overflow inside cards, no
  usernames. Sent the review the new head for a re-check. When the tour goes on the site, add the GTM tags and hosts the
  site's rules require for full-screen views. Next: the re-check, then refresh and backlog 10. Blocked: nothing.
- Thu Dec 24, 11:22pm PT, iteration 7 done: backlog 7 finished and backlog 8 (full check). No refresh (the last
  is 6 hours old). Chapter 6, what would change the picture: a watch list of six results from the sources, each with a
  lamp (open, claimed, or checked and accepted; only VP ≠ VNP is claimed, none is checked) and a link to its champion
  line, plus rows computed from the record on each refresh: the export's breakthrough flag (empty in all 13 saved
  snapshots), how long both maps have been unchanged (11 days), OpenGoat's latest news and the fleet's latest status
  line. A closing "tour in one screen" recap of all seven chapters (RESEARCH C9). Full check of every chapter, desktop and
  phone: CSP 0, errors 0, no sideways scroll, no overflow, no usernames, every chapter 6 source in RESEARCH. Asked
  the review for a review of chapters 0–6 (backlog 9). Next: act on the review; then backlog 10 (design
  rounds), with a refresh at the next run. Blocked: nothing.
- Thu Dec 24, 5:27pm PT, iteration 6 done: refresh, then backlog 7, second part. Record of Dec 25 01:16 UTC: lemmas
  375,917 → 379,193, checked 284,048 → 285,901, refuted 44,309 → 44,372. No breakthrough; the Equal and Not equal maps
  are unchanged since Dec 13 15:16 UTC; pull Equal 442.0, Not equal 530.2 (ratio still 1.20). Stripped snapshot
  `snapshots/2026-12-25T0116Z.json`. Chapter 5, the champion lines: eight lines (six for P ≠ NP, two for P = NP), each a
  card running from its best result past the barrier it must beat to what it would reach, with expert quotes and the
  fleet's own work on it (`champions` in tour.json, RESEARCH C8). An at-a-glance list on top reorders by the fleet's work:
  Williams' method and direct circuit bounds lead, and geometric complexity theory, which Mulmuley expects to be the
  technique, has no line of its own. A "When? Nobody agrees" box (2018 poll; Aaronson against Fortnow). Checked desktop and
  phone (all chapters): CSP 0, errors 0, no sideways scroll, no usernames. Next: chapter 6 (what to watch), then backlog 8.
  Blocked: nothing.
- Thu Dec 24, 11:25am PT, iteration 5 done: backlog 7, first part. No refresh (the record of Dec 24 13:12 UTC is 6
  hours old). Chapter 4, how the styles differ: an Equal attempt as one bolt that one bad input breaks, above a heap of
  its steps shown false (one mark per ten), beside Not equal as a staircase of circuit classes stopped below the natural
  proofs barrier; a bridge for Williams' method between them; one button runs both (the bolt breaks at once, the climber
  takes three steps and stalls). A side-by-side table with OpenGoat's own example of each style (Dec 17, Dec 21), and
  each side's steps by fate: 7.4 in 100 shown false on Equal, 1.2 on Not equal (method and caveat in RESEARCH C7). The
  chapter strip now marks the chapter on screen and scrolls to it on a phone; headings no longer hide under it. Checked
  desktop and phone (all chapters): CSP 0, errors 0, no sideways scroll, no usernames. Next: chapters 5–6. Blocked: nothing.
- Thu Dec 24, 5:25am PT, iteration 4 done: refresh, then backlog 6. Record of Dec 24 13:12 UTC: lemmas 368,409 →
  375,917, checked 277,962 → 284,048, refuted 44,209 → 44,309, 102 agents. No breakthrough; the Equal and Not equal maps
  are unchanged since Dec 13 15:16 UTC; pull Equal 443.8, Not equal 532.3 (ratio still 1.20). Stripped snapshot
  `snapshots/2026-12-24T1312Z.json`. Chapter 3, the case for equal: surprises before (1979, 2002, 2015–17), graph minors,
  Knuth, Levin, Vardi, this autumn's faster methods, and the one door shut (no small linear programs). The picture is the
  Equal side's 14 biggest lines as lanes, grouped by how far each would reach if it worked (all of NP; short of P = NP;
  special cases; walls and tools; method in RESEARCH C6 and `tour/lines.json`), with a toggle that leaves only the steps
  shown false (56% of them under one line, the permanent as a determinant). A timeline of past surprises ends at "not
  yet". Record box and four OpenGoat news items, computed from tour.json. Checked desktop and phone: CSP 0, errors 0, no
  sideways scroll, no usernames. Next: chapters 4–6. Blocked: nothing.
- Wed Dec 23, 11:29pm PT, iteration 3 done: backlog 5. Chapter 2, the case for not equal: the poll, the reasons, the
  electric fence, the three barriers, then the circuit ladder drawn as a ladder (AC0 and AC0[p] proved, ACC0 partly, the
  natural proofs line between ACC0 and TC0, TC0, formulas and general circuits open), with a climb that stops at the
  barrier and settles where NP's proofs stand (1987). Each rung carries the Not equal fleet's proved and open steps;
  beside the ladder: monotone, algebraic, proof complexity, meta-complexity, the barriers as theorems, other models.
  `build_tour_data.py` now sorts every Not equal line onto a rung (union of steps per rung) and carries three dated items
  of OpenGoat's own news; 12 plain line names added; fact F2.39 (where natural proofs bite) from search results, its
  hosts being blocked here. No refresh this time (last record 10 hours old). Checked headless on desktop 1280x900 and
  iPhone 13: no errors, no sideways scroll; usernames 0. Next (iteration 4, refresh due): chapter 3, the case for equal.
  Blocked: nothing.
- Wed Dec 23, 5:23pm PT, iteration 2 done: backlog 4. `pages/tour.html`, chapters 0–1. Chapter 0 has the rope (each
  side's pull, from `tour.json`), each side's proved, open, shown-false and dropped counts, the Dec 13 freeze, and a dated
  strip of the autumn's claims next to P vs NP with sources. Chapter 1 has one key that opens every lock wired to SAT
  (it turns on a click) against a wall that must stop every key, known or not, plus what each side's fleet aims at.
  `build_tour_data.py` takes the tug data as an optional third input for each side's pull. Checked headless on desktop
  1280x900 and iPhone 13: no errors, no sideways scroll; usernames 0. Private preview updated. Next (iteration 3):
  chapter 2, the case for not equal, with the ladder of circuit classes. Blocked: nothing.
- Wed Dec 23, 1:49pm PT: backlog 1 done. The open-record fetch finished (8,178 records, no failures); the tug data was
  rebuilt in the scratchpad on the record of 20:59 UTC (not committed; the site's copy changes only with Joel's go).
  Pull, our own strength score and not odds: Not equal 265 → 536, Equal 168 → 447. Not equal still pulls harder, but
  Equal grew faster (Not equal's lead fell from 1.58 to 1.20 times). Field: Not equal 1,092 → 3,345 open units,
  Equal 619 → 2,604. `tour/data/tour.json` rebuilt with the full titles. Usernames: 0 in all three files.
- Wed Dec 23, 12:23pm PT, iteration 1 done. Research dossier (`tour/RESEARCH.md`, 116 facts with sources) and
  storyboard (`tour/STORYBOARD.md`) written; key quotes checked against the primary posts. Big change to the plan:
  in Oct–Nov 2026 AI labs announced proofs of problems next to P vs NP (the Exponential Time Hypothesis refuted;
  VP ≠ VNP, the algebraic analogue of P ≠ NP; the matrix multiplication exponent), still being checked; P vs NP
  itself is open. Every chapter now dates these claims and says who has checked them. Review fix: general
  three-colouring is NP-complete (fact C4b), so only the fleet's restricted-family work can't settle the question.
  Next (iteration 2): page skeleton and chapters 0–1 (backlog 4). Then rebuild the tug data once the open-record
  fetch ends. Blocked: nothing.
- Wed Dec 23, 12:07pm PT, iteration 1 (in progress). Refreshed OpenGoat's record (export of Dec 23, 19:54 UTC).
  What changed since Dec 12, big news first:
  - Nothing settles P vs NP, and there's no breakthrough flag. The unit maps of Equal and Not equal last changed on
    Dec 13 at 15:16 UTC and have stood still since. The fleet now reports larger theorems, papers and daily news (Dec 23:
    sum-of-squares bounds for a parity puzzle on dense networks; a limit on matchgate gadgets for three-colouring).
    OpenGoat has added a second cause, rare diseases.
  - Totals: lemmas 244,311 → 367,674; checked 180,920 → 277,489; refuted 40,661 → 44,196.
  - Not equal: 12,332 → 19,786 units; proved 10,133 → 14,793; open 1,092 → 3,345; refuted 74 → 181.
  - Equal: 13,224 → 21,264 units; proved 8,977 → 14,152; open 619 → 2,604; refuted 516 → 1,131.
  - Fewer agents at work: 146 → 77 in the last hour; checks per hour 260 → 83.
  Done: `pipeline/update_v2.sh` (the v2 refresh; open records cached by reference; the first full fetch, 6,616 changed
  records, runs in the background for about two hours); `pipeline/build_tour_data.py` and `tour/data/tour.json`
  (backlog 3, first pass: 72 Equal lines and 80 Not equal lines; Equal's attempts were refuted six times as often as Not
  equal's, 1,131 against 181); a stripped snapshot. Next: the research dossier (running), the tug data rebuild once the
  fetch ends, plain-English names for the leading lines.
- Wed Dec 23, 11:58am PT: plan written; scheduled task set up (5:17am, 11:17am, 5:17pm and 11:17pm PT).
  First iteration starts now with backlog items 1 and 2.
