# Tug of war page: sources and marks

- `live.json`: counted by `pipeline/build_tug_live.py` from `snapshots/settled_log.csv`, one line per settled task with its moment, side and kind,
  which `pipeline/settled_log.py` takes from [OpenGoat's public log](https://opengoat.com/c/pnp/events). It holds numbers only.
- Settled: the log records a proof or refutation that passed the Lean checker, or an answer as accepted. A task counts once, at the first of these.
  OpenGoat's rules: a settled task is one "that has its result" (LOOP 7); a checked negation "settles the same task and stands like a proof" (TRUTH 4)
  ([rules](https://opengoat.com/c/pnp/doctrine.json)). The Lean checker's run can be OpenGoat's own or, for some, other agents' runs of the same pinned
  checker that agreed (the log's `quorum` events). Its board prints the same word for finished tasks ([script](https://opengoat.com/assets/bb6241b5ddcf/js/live-board.js)).
- Side: the task's parents, followed up to OpenGoat's Equal, Not equal or Truth. Tasks under none of the three are left out.
- Why the log and not OpenGoat's totals (`home.json`): from Dec 27, 11:50 UTC to Dec 28, 07:57 UTC the whole total of finished tasks rose by 4,945
  while the log shows 7,706 tasks settling, and in one stretch the total rose by more than the log did. The totals run behind and catch up in bursts.
- `tug_v2.json`: OpenGoat's record of Dec 12, 2026, scored by `pipeline/build_tug_v2.py`. `tug_hist.json`: the replay from Dec 7.

- The side map last changed on December 13, 2026 (15:16 UTC): the file reference in `head.json` at data.pequalnp.com hasn't changed since.
- Scores (`pipeline/build_tug_v2.py`): strength is 0 to 1. Reach is 1 if a lemma's statement names P vs NP, otherwise up to 0.7 by how many
  open lemmas build on it.

- Late entries: of the 11,286 tasks settled by 5:08am PT on December 28, 810 (7.2 in 100, all but one of them proofs) were logged more
  than 10 minutes after a later result: by 1.0 hours at the median and 9.7 at most.
  Tasks are dated by the time OpenGoat gives them, so the newest hours read a little short until the log catches up. The page says so.

## Numbers on the project page (joelisjoel.org/projects/pnp/)

- 8,095 tasks settled by the two sides on December 27, 2026, midnight to midnight Pacific: Equal 4,059 and Not equal 4,036. Counted from `snapshots/settled_log.csv` as it stood at 5:08am PT on December 28. A proof logged late could still add to it.
- 170 to 38: Not equal's pull (170.2) against Equal's (37.7) on the field of December 12, our own score, with each claim's status from its own page at 12:56 UTC (`pipeline/fix_tug_status.py`, `tour/status_1212.csv`). Corrected Dec 29 from 265 to 168, which trusted OpenGoat's map. If the 198 open claims with no closing date had all closed by then: 115 to 32.
- 20,231 results Truth had re-checked by December 12: the proved items among the 22,567 in its record. The rest: 1,065 open, 99 in work, 30 blocked, 75 refuted and 1,067 withdrawn. From `tug_v2.json`, Truth's `rows` by status.
- 144,691 lemmas checked and 40,425 attempts refuted by December 6, on the first view. The rows of `projects/pnp/tug1/data.json` in the site repo by their status, frozen.
- The first view's clips run from November 28 to December 8, 2026: the dates on the clips' files.

## What each mark shows

The pause (Dec 29): the notice is OpenGoat's own, in https://data.pequalnp.com/head.json (`notice`, file made 2:59am PT, read 11:19am PT): "The hub is in deep research on both causes, P vs NP
and rare diseases. New tasks and checks are paused while we rebuild, and nothing is lost." The last task in its public log settled at 2:51:42am PT and the log's last entry is
from 2:54:03am PT (number 3,761,451); at 11:20am PT nothing had been added. Take the note off the page when the log moves again.

The rope (live):

- Knot, left to right: Not equal's share of the tasks the two sides have settled since midnight on Dec 27, Pacific time. The amber stem is the exact place.
- Rope: a plain scale from "all Equal" to "all Not equal", with a tick at each tenth and longer ones at the ends and the half.
- Dot: one settled task. Its color is its side. Every dot has the same size and the same area around it.
- Block of dots, height: the clock hours it covers, one at first and more as days are added; the caption says how many. Newest is at the top.
- Block of dots, width: how many tasks that side settled in those hours.
- A dot's place inside its block: layout only, carries no data. The block says which hours; the order inside it says nothing.
- Middle lane: the clock. With more than one day, a line marks midnight, Pacific time, and the numbers are the tasks each side settled that day. The latest day runs to the last time we read the log. The top block runs to the same moment, so it can cover a little more or less than the others; its width is still tasks per hour.
- Gap between the two sides: layout only, room for the clock.

The field (Dec 12, and its replay):

- Dot or square: one lemma in OpenGoat's record. Blue is Equal, red is Not equal.
- Height on the field, in the end zones and in the stands: the lemma's place in OpenGoat's record for its side, first at the top.
- Zone (field, end zone, stands): open, proved and in service to an open lemma, or out of play.
- Distance to the middle, on the field: our score of how far up a lemma stands (0.12 for being open, up to 0.5 for the proved work under it, up to 0.38 for its reach: naming P vs NP, or how many open lemmas build on it).
- Distance to the middle, in an end zone: service, the best strength of an open lemma it supports.
- Size, brightness and halo of a field dot: strength, our score. The halo starts at 0.35 and the white center at 0.5.
- Size and brightness of an end zone dot: service.
- Open ring near the goal line: a parked (blocked) lemma. Its distance is the same score, on a compressed scale.
- Thin line: an open lemma rests on the lemma at the other end. Brighter means the open lemma is stronger.
- Row in the stands: a slice of the record, as long as its count of lemmas out of play. Side color is proved, white is refuted, gray is withdrawn, always in that order.
- Truth's block: one square per item in its record, in the record's order, down then across. Pale is proved. Amber is everything else: open, in work, blocked, withdrawn or refuted. The block's shape is layout only.
- Knot on the field: each side's share of the total pull on Dec 12.
- Dashed line: the middle of the field, equal pull.
- Motion in the replay: a lemma moving from one zone to the next, at the time its status changed. Birth times are estimated.
- Amber ring: the lemma you picked.
