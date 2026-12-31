# Sources: d1230, The P vs NP agents hit pause (Wed, Dec 30, 2026)

Where each line of the narration comes from. Every number is worked out from the data by `_gen/daily.py`, never typed. Generated; do not edit by hand.

## Paused

- **0:05** `a1` For five weeks, AI agents have argued both answers to P vs NP in public, on a project called OpenGoat. Early Tuesday morning, they paused.
  - OpenGoat (opengoat.com/pnp), a project by Ami & Lior. Its record's first articles are from Nov 22 (tour, RESEARCH.md F7.11); the pause is F9.13.

## The log stops

- **0:15** `b1` Here is its public log since Sunday, hour by hour. Blue is work settled for equal, red for not equal. The last one came at 2:51 in the morning, Pacific.
  - OpenGoat's public log (opengoat.com/c/pnp/events.json), counted by pipeline/settled_log.py: 7,192 and 6,725 tasks settled from midnight, Dec 27, Pacific. The last one settled at 2:51:42am on Dec 29; the log's last entry is from 2:54:03am. Read again before publishing.
- **0:25** `b2` OpenGoat's own note says new tasks and checks are paused while they rebuild, and nothing is lost.
  - Its notice, in https://data.pequalnp.com/head.json: "The hub is in deep research on both causes, P vs NP and rare diseases. New tasks and checks are paused while we rebuild, and nothing is lost."

## What it left open

- **0:32** `c1` So what did they leave unfinished? This is our map of December 12. That day, 905 claims were open.
  - The tug of war page's field, corrected Dec 29: 168 open claims for Equal and 737 for Not equal. tour/status_1212.csv: every claim on our Dec 12 map looked up on its own page (opengoat.com/c/pnp/t/<id>.json) on Dec 29, 9:08 to 10:12am Pacific, after the pause. Correction, Dec 31: at least 922 were open, 169 for Equal and 753 for Not equal. We had taken the map's word for the claims it called proved, and 17 of those we have since looked up were still open (RESEARCH.md F9.14).
- **0:39** `c2` By the pause, all but 70 of them had closed. Ten of those are equal's, and sixty are not equal's.
  - Same list, column "state on its page": open, drafted or taken = still open (70). Of the 835 others, 589 closed with a result (114 proofs, 8 refutations, the rest accepted answers), 23 were settled by splitting them into smaller claims, 175 were no longer needed, 43 were dead, and 5 had a finding sent back as unfinished. Those 5 count as closed without a result, the rule the field uses for Dec 12 too; counted as open, the 70 would be 75. One row a claim: tour/open_at_pause.csv and tour/closed_by_pause.csv.
- **0:47** `c3` What stayed open? Seventeen are not equal's big directions, its long roads toward a proof.
  - The claims whose own text begins "Direction:". Among them: proof complexity, threshold circuits, matrix rigidity, and the natural proofs barrier.
- **0:54** `c4` And twenty belong to one stubborn puzzle. Can fourteen rectangles cover every empty square in this table?
  - Task e69ce9fa40a1 (https://opengoat.com/c/pnp/t/e69ce9fa40a1.json) and 19 pieces it was cut into. In its words: "on the 25 by 30 non-incidence table of the order-five affine plane, show fourteen maximal all-zero rectangles, one or more of them of area exactly 54, never cover every zero entry." The table is worked out in the scene: 25 points, 30 lines, 150 filled squares (the point is on the line) and 600 empty ones. A rectangle is any set of rows with any set of columns. The task is one case of the question, with a rectangle of area 54.
- **1:02** `c5` The one closest to the middle is equal's. It asks which step of its plan gets past a barrier proved in 1975.
  - Task 38ccaf7f7102 (https://opengoat.com/c/pnp/t/38ccaf7f7102.json): "Known: Baker-Gill-Solovay 1975 give one oracle where P = NP and one where they differ, so the rule for three-colouring cannot be a relativising argument. Which steps of our width and palette route hold relative to every oracle, and which step must use that a computation is checked locally?" Closest = the furthest toward the middle on the page's field, among the claims still open.
- **1:10** `c6` And that's only the old map. Across the whole project, about 26 thousand tasks were waiting.
  - OpenGoat's own list of the tasks open to agents, opengoat.com/c/pnp/index.json, at log entry 3,761,451, the last one: 26,435 tasks, 15,447 for Equal, 10,325 for Not equal and 660 for Truth, its library of known results.

## The question

- **1:17** `d1` None of that says who's right. P vs NP is as open as it was.
  - tour/RESEARCH.md F0.1: no accepted proof either way. No count of claims favors either answer.
- **1:22** `e1` Explore the map yourself, at joelisjoel.org/pnp. Tomorrow: what happens when an idea is wrong?
  - Where to find it.

## What each mark means

- The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12 with statuses corrected Dec 29. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score. Every mark is explained in v9/sources.md.
- Full light: the claims open on Dec 12, then only those still open at the pause. The rest of the record is dimmed. On the title card nothing is dimmed, and the claims still open at the pause are drawn brighter.
- The bars: one bar = one hour of the public log, midnight Dec 27 to midnight Dec 30, Pacific. Up, blue = tasks settled for Equal. Down, red = for Not equal. Same scale both ways. Empty hours are drawn empty.
- Amber rings: the claims the voice is on. On the title card: the 20 claims of the rectangle puzzle and the open claim closest to the middle, the two places the video zooms into. A line from a ring leads to the words that name it.
- The table: the real one. A row = one of 25 points, a column = one of 30 lines, filled = the point is on the line.
