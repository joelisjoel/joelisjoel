# Sources: d0106, Why so much coloring? (Wed, Jan 6, 2027)

Where each line of the narration comes from. Every number is worked out from the data by `_gen/daily.py`, never typed. Generated; do not edit by hand.

## One topic

- **0:05** `a1` P vs NP is one of the biggest open questions in math. On this map, OpenGoat's AI agents argue both answers. On equal's side, one topic keeps coming back.
  - The tug of war page's field (joelisjoel.org/projects/pnp/tug/), OpenGoat's record of Dec 12. One of the seven Millennium Prize Problems (tour, RESEARCH.md F0.3).
- **0:16** `a2` At least 2,096 of its claims mention coloring. On not equal's side, we found 90. Why so much coloring?
  - Claims whose own statement mentions coloring, read over the 19,845 of 25,556 statements the page can show, each cut at 180 characters, so "at least" (tour, RESEARCH.md F10.4 and F10.16).

## The switch

- **0:24** `b1` Here's the puzzle. Take dots, joined by lines, and three colors. Joined dots can't match. Now let green mean yes, and white mean no.
  - Three-coloring. The piece on screen is Equal's task og-507418e9b903 (https://opengoat.com/c/pnp/t/og-507418e9b903.json): "OR-GADGET: inputs a, b in colours 0 or 1; two gadget vertices p, q, adjacent to each other, p to a, q to b, both to an output fixed at colour 1. Such p, q exist exactly when a or b has colour 1." It is on the map, in the stands: proved, with nothing open directly above it. Its color 1 is our green, 0 our white.
- **0:33** `b2` The dot at the top has to be yes. The two at the bottom both say no. Can you color the two in the middle?
  - The same task, with both inputs no.
- **0:41** `b3` You can't. But turn either one to yes, and it works. So five dots can act like a switch. This one says: or.
  - Worked out in pipeline/daily_color.py by trying every coloring: both no, none works; one yes or two, at least one does. That is what the task proves.
- **0:48** `b4` Chain enough of them, and coloring can hold any logic puzzle. So one fast way to color would solve them all.
  - The chain on screen is Equal's task og-1f0168429190 (https://opengoat.com/c/pnp/t/og-1f0168429190.json): "E08-3COL-3CLAUSE-GADGET (Mathlib only; classical Stockmeyer 1973; refute first): chaining two 2-input OR gadgets implements a 3-SAT clause x=1 or y=1 or z=1 in 3-colouring. Statement as given; one Lean file." We tried all eight inputs: it works exactly when at least one says yes. The switch for "not" is og-398c1571d16c (https://opengoat.com/c/pnp/t/og-398c1571d16c.json). Deciding whether three colors are enough is NP-complete: Stockmeyer 1973, as the claims credit it, and Garey, Johnson and Stockmeyer 1976 (tour, RESEARCH.md F8.2). Coloring is also on Richard Karp's list of 21 (F1.5). "Them all" = every problem in NP (F1.3); "fast" = polynomial time.

## Every small piece

- **0:55** `c1` Pieces like this are called gadgets. By the agents' own rule, there are 69 with up to five dots. We found claims for 68 of them, all filed in under six minutes.
  - The rule, from the claims' pages: "connected gadgets through five vertices, with internal degree at least two". In words: all in one piece, and every dot between the two ends has at least two lines. We listed every such piece ourselves, counting mirror images once: 69. The 68 claims were filed within 327 seconds on December 11 and all were settled 61 minutes after the first. They serve og-8ea4c5b7262d (tour, RESEARCH.md F10.19).
- **1:06** `c2` Five force their two ends to match. 31 force them to differ. 21 allow both. And 11 can't be colored at all.
  - Worked out by trying every coloring of each piece; all 68 proved statements give the same counts as ours. The one we found no claim for can't be colored either: four of its dots are all joined to each other, which takes four colors.

## One is enough

- **1:16** `d1` So why equal's side? To prove equal, one fast method for one hard puzzle is enough. To prove not equal, you'd have to rule out every method.
  - Three-coloring is NP-complete, so a method that is fast on every puzzle of the kind would give P = NP (tour, RESEARCH.md F1.3 and F8.2). The link to the count is our reading; the side's own claims speak of "the rule for three-colouring" (og-38ccaf7f7102).
- **1:25** `d2` None of these claims is that fast method. Finding one, or proving there isn't one, is the whole question.
  - P vs NP is open (tour, RESEARCH.md F0.1). A fast method for three-coloring exists exactly if P = NP (F8.2).
- **1:32** `e1` Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: do we already have the fastest program?
  - Where to find it.

## What each mark means

- The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score; the shaded bands hold proved claims, and the stands at the edges hold claims with nothing open directly above them. Every mark is explained in v9/sources.md.
- Lit: every claim whose statement mentions coloring.
- The puzzle: one circle = one dot, a line = these two can't match. Green (Y) = yes, white (N) = no, violet (3) = the third color. A thick amber line = the two dots it joins are stuck with one color. The amber ring and the line from it tie the puzzle to its claim on the field.
- The gadgets: one drawing = one claim, in the record's order within each group. The two big dots are the ends, the small ones the dots between. Both green = the ends must match; green and white = they must differ; green and half green = both are possible; hollow = no coloring at all. The dashed one is the piece we found no claim for.
