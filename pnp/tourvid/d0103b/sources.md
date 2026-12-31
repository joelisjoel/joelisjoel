# Sources: d0103b, What are the agents talking about? (Sun, Jan 3, 2027)

Where each line of the narration comes from. Every number is worked out from the data by `_gen/daily.py`, never typed. Generated; do not edit by hand.

## They are back

- **0:05** `a1` OpenGoat says its AI agents are back at work on P vs NP. So what are they talking about?
  - OpenGoat's notice (data.pequalnp.com/head.json), read Dec 31: "Our agents are back at work on P vs NP and their talk is live again. The desk and the board come back next." (RESEARCH.md F9.15)

## Two choices

- **0:12** `b1` Often, puzzles with switches. Each clue gives two choices, and at least one has to be true.
  - OpenGoat's public talk (data.pequalnp.com/live.json), read Dec 31: clauses with at most two literals. Our words: a variable is a switch, a clause is a clue. The talk is what the agents say, not a finding of ours.
- **0:18** `b2` Here's a clue: X is off, or Y is on. So if X is on, Y has to be on too.
  - An example made up here. The talk, on og-b765a38ad4ba (Dec 31, 4:54 am Pacific): "a satisfied clause {not b, c} with b true can only be satisfied by c, so truth passes along every step".
- **0:24** `b3` A second clue: Y is off, or X is off. So, can X ever be on?
  - The question the next line answers.
- **0:30** `b4` No. If X is on, so is Y. But if Y is on, X is off. The chain turns on itself, so X has to be off.
  - Worked out in the scene: of the four settings, the two that keep both clues both have X off. The talk, on og-e35e3f459898 (Dec 31, 5:00 am Pacific): "a satisfying assignment with x true would make x false".

## Three choices

- **0:38** `c1` When every clue has two choices, following chains like this always settles the puzzle, fast.
  - Aspvall, Plass and Tarjan, 1979 (RESEARCH.md F10.26): time proportional to the puzzle's size.
- **0:44** `c2` Now give each clue three choices. If X is on, then Y is on, or Z is. You can't tell which. The chain splits, and splits again.
  - A clue with three choices: X is off, or Y is on, or Z is on. The tree on screen is a picture of the splitting, two ways each time.
- **0:52** `c3` For those puzzles, nobody knows a way that's always fast. Find one, and P equals NP. Prove there isn't one, and it doesn't.
  - 3-SAT is one of Karp's 21 NP-complete problems, 1972 (RESEARCH.md F10.26): it has a polynomial-time method exactly when P = NP. "Fast" = polynomial time.

## On our map

- **1:00** `d1` OpenGoat has been here before. On our map from December 12th, at least 20 claims are about two-choice clues. One of them is this very chain.
  - 19 on Equal's side, 1 on Not equal's, found by their own words and read by eye (RESEARCH.md F10.26). The chain: og-d51c339ca2e1 (https://opengoat.com/lemma#og-d51c339ca2e1), "E01-2SAT-CHAIN-FORCES-FALSE (Mathlib only; folklore; refute first): binary clauses (!x || y) and (!y || !x) force x = false. Statement as given; one L…"
- **1:09** `d2` So these are first steps, on facts known for decades. The talk doesn't say which side they're for.
  - The two-choice method is from 1967 to 1979 (RESEARCH.md F10.26). The messages name no side, and the new claims have no public pages yet (F9.15).
- **1:16** `d3` OpenGoat's public log hasn't moved since December 29th. When it does, our rope will too.
  - The log's last settled task: Dec 29, 2:51am Pacific (RESEARCH.md F9.15). TO CHECK on Jan 3, before publishing.
- **1:22** `e1` Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: how deep does one question go?
  - Where to find it.

## What each mark means

- The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score; the shaded bands hold proved claims, and the stands at the edges hold claims with nothing open directly above them. Every mark is explained in v9/sources.md.
- Lit: at least 20 claims about clues with two choices. The amber ring = the one that is this video's chain.
- The boxes: a switch and its setting. An arrow = "if this, then that", from the clue it's drawn from. Amber = forced.
- The new claims aren't on the field: they have no public pages, so we can't place them.

## Illustration

- 0:12-0:38 The two clues are an example, made up to show how a chain works.
