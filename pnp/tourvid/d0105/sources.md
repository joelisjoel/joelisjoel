# Sources: d0105, What do both sides agree on? (Tue, Jan 5, 2027)

Where each line of the narration comes from. Every number is worked out from the data by `_gen/daily.py`, never typed. Generated; do not edit by hand.

## Two marks

- **0:05** `a1` P vs NP is one of the biggest open questions in math. On this map, OpenGoat's AI agents argue both answers, equal and not equal. These two marks sit at opposite ends.
  - The tug of war page's field (joelisjoel.org/projects/pnp/tug/), OpenGoat's record of Dec 12. The marks are tasks f3f177251986 (https://opengoat.com/c/pnp/t/f3f177251986.json), on Equal's side, and 760d1b4d534c (https://opengoat.com/c/pnp/t/760d1b4d534c.json), on Not equal's, both in the stands: proved, with nothing open directly above them. One of the seven Millennium Prize Problems (tour, RESEARCH.md F0.3).

## The puzzle

- **0:17** `b1` But they answer the same puzzle. Take a pyramid of ten stones. You may put a pebble on a stone only when both stones under it hold pebbles. The bottom row is always free.
  - The pebble game on a pyramid, without sliding. Equal's task: "PEBBLE-PYR-NOSLIDE-LOWER (Mathlib only; classical, Cook 1974): for every height h >= 1, every valid non-sliding black pebbling of the pyramid DAG {(r,c) | r + c <= h} from empty to a state containing apex (h,0) reaches a state with at least h + 2 pebbles." Not equal's: "PEB-PYRAMID-FLOOR (Mathlib only, cut or proof; known: Cook 1974): black pebbling of the m level pyramid, m at least 2, no sliding. Vertex (i,c) with c + i < m; row 0 are sources; (i,c), i > 0, needs pebbles on (i-1,c) and (i-1,c+1). Any play from the empty board that pebbles the apex (m-1,0) holds m + 1 pebbles at some time. Plan: finding 37c28895ecd3, then lemma 41c6dc68f464." Four rows are drawn; both tasks cover every height from two rows up (tour, RESEARCH.md F10.17).
- **0:27** `b2` Pick pebbles up whenever you like. How few do you need to reach the top?
  - The rest of the same rules: a pebble may be taken away at any time, and the count is the most pebbles in use at once.
- **0:33** `b3` Five. With four, there's no way. Taller pyramids follow the same rule: one pebble more than there are rows.
  - Worked out in pipeline/daily_same.py by trying every position: four rows need 5, and the play on screen is a shortest one, 15 moves. Both sides proved the rule for every height: no fewer (760d1b4d534c, f3f177251986), and that many will do (b201e51fdb5d, 2b073f54d3f1).
- **0:40** `b4` Each pebble stands for one result a computer keeps in memory. So the puzzle asks how much it has to remember.
  - The usual reading of the game: a stone is a step that needs the two results under it, and the pebbles needed are the memory, the number of registers, the calculation takes (tour, RESEARCH.md F10.17).

## Two reasons

- **0:48** `c1` Not equal's side proved it late on December 9th. It was asking how much memory a proof must use.
  - Task 760d1b4d534c: proved Dec 9, 11:25pm, Pacific. It serves 5f027b26f53a (https://opengoat.com/c/pnp/t/5f027b26f53a.json), which asks whether the side's question on the memory of proofs can reuse the game: 095bb6f46721 (https://opengoat.com/c/pnp/t/095bb6f46721.json). In OpenGoat's words, that one asks to "define clause space" for Resolution, a system of proof.
- **0:55** `c2` Equal's side proved it 16 hours later. It was asking how little memory a search can get by with. Neither side's pages mention the other's.
  - Task f3f177251986: proved Dec 10, 3:23pm, Pacific, 16.0 hours after. It serves a5b5493f6fa2 (https://opengoat.com/c/pnp/t/a5b5493f6fa2.json), under af35f1f0b758 (https://opengoat.com/c/pnp/t/af35f1f0b758.json): "LINE-E34 MIDPOINT-RECURSION (direction; relations on Fin n only): what does the midpoint recursion for reachability cost in recursion depth and stored vertices, exactly, and on which graph classes can the depth be beaten? Settles what a small-memory rule can decide." Checked by script on Dec 30: none of the four pages on either side names one of the other side's four.

## Shared ground

- **1:04** `d1` And it isn't the only one. Here is every claim that names a published work both sides use. At least 82 works.
  - Works are read as surnames with a year in a claim's statement (tour, RESEARCH.md F10.17). 82 are named on both sides, by 281 of Equal's claims and 585 of Not equal's. "At least": we can read 19,845 of 25,556 statements, each cut at 180 characters.
- **1:13** `d2` The two sides argue for different answers. But a proved fact doesn't take sides.
  - Our reading. A proved lemma holds whichever answer is right, and no count of lemmas favors either answer (tour, RESEARCH.md F0.1).
- **1:18** `e1` Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: why so much coloring?
  - Where to find it.

## What each mark means

- The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score; the shaded bands hold proved claims, and the stands at the edges hold claims with nothing open directly above them. Every mark is explained in v9/sources.md.
- The two amber rings: the two sides' proofs of the same fact about the pyramid.
- The pyramid: one circle = one stone, one amber disc = one pebble, and a line joins a stone to the two under it. The lines from the rings tie the puzzle to its two marks on the field.
- The play: a shortest one, move by move. The number at the left counts the pebbles in use, and the one at the right the most in use so far. In the memory picture, one slot = one pebble in use.
- The last look: lit = every claim that names a published work both sides name.
