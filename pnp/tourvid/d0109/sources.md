# Sources: d0109, Could the hard cases be rare? (Sat, Jan 9, 2027)

Where each line of the narration comes from. Every number is worked out from the data by `_gen/daily.py`, never typed. Generated; do not edit by hand.

## If the hard cases were rare

- **0:05** `a1` P vs NP asks if finding an answer is harder than checking one. This is our map of what OpenGoat's AI agents claim, on both sides.
  - The tug of war page's field (joelisjoel.org/projects/pnp/tug/), OpenGoat's record of Dec 12. The question in one line: tour, RESEARCH.md F0.1.
- **0:15** `a2` At least 56 claims, from both sides, work on one idea. What if the hard cases are rare?
  - 20 of Equal's claims and 36 of Not equal's name the 1978 and 1982 results, their parts, or sets with few members, by the statements the page shows; each was read by eye (RESEARCH.md F10.22).

## Three labels

- **0:21** `b1` Here's why it matters. You search by guessing, and every guess splits in two. Four guesses, sixteen branches.
  - A made-up search, four guesses deep. A branch leads to the answer exactly when one of its two does.
- **0:28** `b2` Now give every branch a label. There are only three, and the same label means the same answer. Which branches can you drop?
  - The labels stand for the hard cases: every branch is turned into one of a few of them.
- **0:38** `b3` All the copies. Keep one branch for each label, and the search never gets wider than three.
  - og-f57f80f43762 (https://opengoat.com/c/pnp/t/f57f80f43762.json), proved on Equal's side Dec 8: "Prove, Mathlib only, one level of the tally search. Nodes have a property, a list of children and a label; the property holds at a node iff at one of its children, equal labels agree on it, and it forces the label into a finite set C. From a list take all children, keep those labelled in C, drop repeated labels: the result has at most card C nodes and has a good node iff the list had one." Not equal's side proved its own version on Dec 9 (og-0dcb65078665).
- **0:44** `b4` After a hundred guesses, you hold three branches, instead of over a million trillion trillion.
  - Two times itself a hundred times: 1,267,650,600,228,229,401,496,703,205,376.

## A short list

- **0:50** `c1` A short list of hard cases would work much like those labels. If every hard puzzle could be turned into one on the list, finding would be as easy as checking. P would equal NP.
  - The one-label-per-size version: Piotr Berman, 1978. The full one: Stephen Mahaney, "Sparse complete sets for NP", 1982: if a set with few members is NP-hard, P = NP. Few means at most a fixed power of n among those of size up to n (tour, RESEARCH.md F2.40). In the full version only the yes cases are few, so the search needs one more trick.
- **1:01** `c2` That was proved in 1982. On December 11, a computer checked the whole proof for the agents' record.
  - og-30128968cdcd (https://opengoat.com/c/pnp/t/30128968cdcd.json): "Port: Mahaney (1982): a sparse NP-hard language gives P = NP. Steps: reduce a left-set version of SAT to S; census bound; prune the self-reduction tree to poly many nodes; poly-time search; NP in P. Seed: NPHard.P_eq_NP_of_mem_SPARSE. Source line: seed 1, commit 046c8788d885, CslibFrontier/Computability/Complexity/Classes/Sparse/Mahaney.lean, Apache-2.0" Verified Dec 11, under another part of the record, so it isn't on our map. The question that asks for it is, and it was still open on Dec 12: og-925328423c90 (https://opengoat.com/c/pnp/t/925328423c90.json), with 34 claims directly under it. It closed on Dec 17.
- **1:08** `c3` Each side uses it its own way. For equal, it's a plan: find a short list. For not equal, it's a test: if P is not NP, no such list exists.
  - Equal's plan is og-aca60a1aa978 (https://opengoat.com/c/pnp/t/aca60a1aa978.json): "Sparse target gives membership in P". Not equal's test is the same theorem read backwards.

## Rare, or not

- **1:18** `d1` Nobody has found a short list. Most experts bet on not equal. If they're right, the hard cases can't be rare.
  - In a 2019 poll of 124 people, 88% said P is not NP (tour, RESEARCH.md F2.1). A bet, not a proof.
- **1:25** `e1` Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: what can't circuits do without NOT?
  - Where to find it.

## What each mark means

- The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score; the shaded bands hold proved claims, and the stands at the edges hold claims with nothing open directly above them. Every mark is explained in v9/sources.md.
- Lit: the 56 claims on this idea. An amber ring = the claim the voice is on.
- The search: one circle = one branch, one row = one guess, the letter = its label. White = kept, dark = dropped. The labels are made up, and they follow the rule: a branch has the label of a good one exactly when one of its two does.
