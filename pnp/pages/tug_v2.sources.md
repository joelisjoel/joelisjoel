# Tug of war page: sources and marks

- `live.json`: our own readings of OpenGoat's public totals per side (`snapshots/side_series.json`, `pipeline/build_tug_live.py`).
- `tug_v2.json`: OpenGoat's record of Dec 12, 2026, scored by `pipeline/build_tug_v2.py`. `tug_hist.json`: the replay from Dec 7.

- The side map last changed on December 13, 2026 (15:16 UTC): the file reference in `head.json` at data.pequalnp.com hasn't changed since.
- Scores (`pipeline/build_tug_v2.py`): strength is 0 to 1. Reach is 1 if a lemma's statement names P vs NP, otherwise up to 0.7 by how many
  open lemmas build on it.

## What each mark shows

The rope (live):

- Knot, left to right: Not equal's share of the tasks the two sides have settled since the first reading. The amber stem is the exact place.
- Rope: a plain scale from "all Equal" to "all Not equal", with a tick at each tenth and longer ones at the ends and the half.
- Dot: one settled task. Its color is its side. Every dot has the same size and the same area around it.
- Block of dots, height: the hours between two of our readings. Newest is at the top.
- Block of dots, width: that side's tasks settled per hour in those hours.
- A dot's place inside its block: layout only, carries no data. We know how many settled between two readings, not when each one did.
- Middle lane: the clock. Times are our readings. With more than one day, a line marks each day's last reading (Pacific) and the numbers are the tasks settled since the line below it.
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
- Truth's block: one square per re-checked result, in the record's order, down then across. Pale is checked, amber is not. The block's shape is layout only.
- Knot on the field: each side's share of the total pull on Dec 12.
- Dashed line: the middle of the field, equal pull.
- Motion in the replay: a lemma moving from one zone to the next, at the time its status changed. Birth times are estimated.
- Amber ring: the lemma you picked.
