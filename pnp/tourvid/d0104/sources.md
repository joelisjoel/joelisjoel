# Sources: d0104, How deep does one question go? (Mon, Jan 4, 2027)

Where each line of the narration comes from. Every number is worked out from the data by `_gen/daily.py`, never typed. Generated; do not edit by hand.

## The longest chain

- **0:05** `a1` P vs NP is one of the biggest open questions in math. Here, AI agents break big questions into smaller ones. This is the longest chain on the map: 22 steps.
  - The tug of war page's field, OpenGoat's record of Dec 12. Each claim names the one it serves, so a chain is read straight off the map. The longest on Not equal's side has 22 steps; on Equal's, 7. 21 claims share the last place; we follow one of them. One of the seven Millennium Prize Problems (tour, RESEARCH.md F0.3).

## Down

- **0:16** `b1` Step one is about tables of yes and no answers. Some need huge circuits. Could an easier table pass for one of those, if you only check certain counts?
  - Task 9df9d6d82328 (https://opengoat.com/c/pnp/t/9df9d6d82328.json): does every k-bit Boolean table, for k large enough, share its exact subset sums up to order log k with a table whose circuit has at most 2^k / (64k) gates? "Easier" is our word for such a table: its circuit may still be large, about 1/64 of the most any table needs (roughly 2^k / k, by theorems of Shannon and Lupanov). "Counts" is our word for those sums. If yes, the counts alone can't show that a table needs more than that.
- **0:26** `b2` That led to a smaller question, and that one to another. 19 questions, in 86 minutes.
  - Steps 2 to 20, by the times on their own pages: added from 10:56:48am to 12:22:55pm on Dec 11, Pacific (86.1 minutes). First https://opengoat.com/c/pnp/t/ac9ddd4abb8b.json, last https://opengoat.com/c/pnp/t/3018393c825d.json.
- **0:34** `b3` And the subject drifts. Circuits turn into graphs. Graphs turn into rings. And rings turn into a guessing game.
  - Read from the statements: steps 1 to 5 are about circuits, their wires and the inputs that test them; 6 to 12 about graphs; 13 to 16 about rings ("cycles"); 17 to 21 about finding a hidden pair by asking questions. The four names are ours.

## The game at the bottom

- **0:41** `c1` Here it is, with cups. Two of the six hide a coin. Pick any two cups, and you learn if exactly one has a coin. But you'll lose one answer. How many picks do you need?
  - Task 09561e446f0d (https://opengoat.com/c/pnp/t/09561e446f0d.json), for any number of positions from five up: each question tells the parity of two memberships, all questions are fixed in advance, and any one reply may be erased (you see which). The cups, the coins and the number six are our example.
- **0:50** `c2` Five. Go around a ring of five cups, and never touch the sixth. The agents proved the best answer for any number of cups, from five up.
  - The task's own answer: the least number is n minus the whole part of n/6, reached on Dec 14. For five, six and seven cups we tried every set of picks: 5, 5 and 6 are needed. The ring of five works on six cups whichever answer is lost (pipeline/daily_deep.py).

## And back up?

- **1:00** `d1` Did that answer climb back up? It never had to. Step one was answered by another road: 17 smaller claims, all proved. And yes, the easier table can pass.
  - Step 1's page, closed Dec 15: "Certified split 72a624783c1e has all seventeen terminal claims proved in house." We followed that split to its 17 claims; none is in the chain. 15 of them are on the map of Dec 12. The other two aren't in that record.
- **1:10** `d2` The 19 steps between were marked moot: no longer needed. A deep chain isn't a win. It's a search.
  - Steps 2 to 20 read "moot" on their own pages, seen Dec 30. "No longer needed" is our plain reading of the word. No count of lemmas, and no depth, favors either answer (tour, RESEARCH.md F0.1, F10.15).
- **1:18** `e1` P vs NP itself is still open. Explore every claim yourself, at joelisjoel.org/pnp.
  - Where to find it.

## What each mark means

- The field: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score. Every mark is explained in v9/sources.md.
- The amber path: from each step to the one it led to, through their own places on the field. Numbers count the steps from the top.
- The clock: the time each step was added, from its own page. The path grows in the order and at the pace of those times.
- The road: lines from step one to the 15 of its 17 claims that are on this map.
- The two small tables: an example, made up to show the idea, with simpler counts than the real ones: each has 36 answers, filled = yes, and every row and every column of both holds three. One is a checkerboard; the other is the same table shuffled.
- The cups: an example, made up to show the rule. A coin = a hidden one; a line = one pick; a dashed line = the lost answer.
