# Sources: d1231, What happens when an idea is wrong? (Thu, Dec 31, 2026)

Where each line of the narration comes from. Every number is worked out from the data by `_gen/daily.py`, never typed. Generated; do not edit by hand.

## One white mark

- **0:05** `a1` P vs NP is unsolved, and OpenGoat's AI agents argue both answers, one small claim at a time. White marks are claims shown false. Let's see what happened to this one.
  - The tug of war page's field, OpenGoat's record of Dec 12. The mark is task 036e8472afd6 (https://opengoat.com/c/pnp/t/036e8472afd6.json), on Equal's side, refuted. P vs NP is open (tour, RESEARCH.md F0.1).

## The idea

- **0:16** `b1` It's about coloring a ring. You have three colors, and neighbors can't match. And at each dot, one color is banned: green or white.
  - The task's own words: "For every k : Nat (odd cycle length L = 2k+3) and every leaf colouring t : Fin L -> {0,1} in ZMod 3, prove the odd cycle C_L has a proper 3-colouring avoiding t iff t is not constant." Plain words and the colors' names are ours: 0 is green, 1 is white, 2 is violet.
- **0:24** `b2` Ban green everywhere, and two colors are left. Go around three dots, and two neighbors clash. But mix the bans, and it works. That's the claim, for any odd ring.
  - Same task: the ring can be colored exactly when the bans are not all the same, for every ring of 2k + 3 dots. An odd ring can't be colored with two colors.
- **0:34** `b3` We tried every way to ban green or white on rings of three, five and seven dots. All 168 fit the claim. The idea looks right.
  - Tried in full by pipeline/daily_slip.py: 2^3 + 2^5 + 2^7 = 168 patterns; 162 can be colored, and the 6 that can't are the ones with every ban the same. This checks three sizes, not every ring.

## The slip

- **0:45** `c1` But in under eight minutes, it was refuted, because of how it was typed. Here is what it meant. And here is what it says, with one pair of brackets missing.
  - Filed Dec 11, 8:52:38pm, refuted Dec 11, 9:00:12pm, Pacific: 7.6 minutes. The formal statement, in Lean: "∀ (k : ℕ) (t : Fin (2 * k + 3) → ZMod 3), (∀ i, t i = 0 ∨ t i = 1) → (∃ u : Fin (2 * k + 3) → ZMod 3, (∀ i, u i ≠ t i) ∧ ∀ i j : Fin (2 * k + 3), (i.val + 1) % (2 * k + 3) = j.val → u i ≠ u j) ↔ (∃ i j : Fin (2 * k + 3), t i ≠ t j)" In Lean, an arrow binds tighter than "if and only if", so "A → B ↔ M" is read as "(A → B) ↔ M".
- **0:53** `c2` So Lean, the program that checks the proofs, read it another way. Now try banning violet everywhere. The rule only speaks about green and white, and in logic, a rule that never applies counts as true.
  - Lean's grouping, tried on every pattern of three bans on rings of 3, 5 and 7 dots (2,457 in all): it fails on exactly one pattern of each size, violet everywhere. An implication with a false premise is true.
- **1:05** `c3` But the bans aren't mixed. One side is true, the other is false, and they had to match. One case is enough. The claim is out.
  - The two sides of the "if and only if" differ, so the statement as typed is false. That is the only kind of case that breaks it: with green and white bans it holds, and with mixed bans both sides are true.

## What happens next

- **1:14** `d1` It happens to famous results, too. At least 13 refuted claims on our map restate published ones. Even a marriage theorem from 1935 failed as typed: it forgot the case with nobody to marry.
  - Refuted claims of the Dec 12 field whose own descriptions name the published result they restate, read one by one: 2f9d6c5340a1, 67f28b324449, 40dea0ac756d, a392a67baa0e, f41f90883c46, 592869832f28, ff8d70742d05, 2279c7768a7f, aef732d8c1ea, b65ccd9a4298, 15105666610f, 01c0625b58bc, 9361a541f527. Philip Hall's theorem is task 67f28b324449 (https://opengoat.com/c/pnp/t/67f28b324449.json): "PC-GPHP-HALL-MATCHING (Mathlib only; known: Hall 1935): finite Hall Marriage Theorem on bipartite G : Fin m -> Finset (Fin n): if every subset T of S has |T| <= |T.biUnion G|, then there exists f : Fin m -> Fin n injective on S with f i in G i for all i in S." Tried in full for up to three people and two partners: as typed it fails only when there are people and no partners at all, because it still asks for a partner's name for each.
- **1:27** `d2` Nine minutes later, a sister claim about the same rings was proved. Soon after midnight, the question behind them both had an answer.
  - Both claims were filed under task 8c4575600fe8 (https://opengoat.com/c/pnp/t/8c4575600fe8.json). Sister claim 37865ddd8e0d (https://opengoat.com/c/pnp/t/37865ddd8e0d.json), proved Dec 11, 9:09:06pm: "For every r >= 1 on the odd sunlet C_{2r+1}, pin leaves i >= r to 0 and set leaf i < r to (if x i then 0 else 1) in ZMod 3; prove extension holds iff x is not all ones." The question was closed Dec 12, 12:15:52am: "Verified f5d2006f5af8 proves the requested affine block construction for every order and fixed r≥5. Feed it to de791277db23 to test higher-degree covers."
- **1:36** `d3` And most white marks aren't slips at all. 460 of the 604 come from one small question, asked case by case. The agents filed both answers every time, so one of the two had to be false.
  - On the Dec 12 field 604 claims are refuted, both sides together. 460 of them, all on Equal's side, answer one question: is a relation exactly the 0/1 points of its hull modulo a number? It was asked about 438 cases, and every case was filed both ways, as "exactly" and as "not exactly". Each of the 460 pairs that were worked through gave one claim proved and one refuted (all of their pages read: pipeline/build_counts.py, tour/RESEARCH.md F10.10).
- **1:49** `e1` Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: what did 2026 add up to?
  - Where to find it.

## What each mark means

- The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal, white = shown false. The amber ring marks the claim this video follows. Every mark is explained in v9/sources.md.
- The ring: one dot = one place to color; a line = two neighbors. The small crossed-out dot beside each place is its banned color. Every coloring shown is found by trying all of them. An amber line = two neighbors with the same color.
- The 168 small rings: one for each way to ban green or white on 3, 5 and 7 dots, in counting order, each drawn in a coloring that works. Hollow = no coloring works: the six with every ban the same.
- The brackets: amber = the pair that was missing, and the pair Lean puts in its place.
- Lit marks (d1): the 13 refuted claims that restate a published result.
- Lines (d2): from the question to the claims filed under it. Times are the tasks' own, Pacific.
- Lit marks (d3): every refuted claim on the map, then the ones from the question filed both ways. The two framed marks are one pair, the statement on the card and its opposite, in their own places in the stands. The card uses their own words.
- The title card: amber = the claim this video follows, and the block of white marks that come from the question filed both ways.
