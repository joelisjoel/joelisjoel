# Where the visualization's numbers come from

The page: `pages/viz.html` and `pages/viz.js`, published at joelisjoel.org/projects/pnp/viz/ by `pipeline/site_viz.py`.

- **The claims:** OpenGoat's public record of P vs NP, as of Dec 12, 2026 (12:56 UTC). `pipeline/build_viz.py` turns it into `viz.json` (open claims, lines, counts) and `ids.json` (the results' ids).
- **What became of them:** each open claim's own page on opengoat.com, read Dec 29 to 31: `tour/viz_outcomes_1212.json` (id, state, kind, recorded breakdowns and the first words of its statement).
- **The line names** are ours: `tour/viz_names.json`.
- **The test of the rule** and its limits: F9.16 in `tour/RESEARCH.md`.
- **The tour's outside facts:** F0.3 (the prize), F0.10 and F0.11 (the claimed proofs on the permanent), F2.24 (Williams' method) in `tour/RESEARCH.md`, each with its source.

## The page's numbers

All are printed by `pipeline/build_viz.py` when it builds the page's data.

- Results on the map: 9421 for P = NP (9,421), 10460 for P ≠ NP (10,460). Not drawn: 4753 (4,753) refuted or withdrawn: 522 and 3,112 on Equal's side, 86 and 1,033 on Not equal's.
- Open claims: 922, which is 169 on Equal's side and 753 on Not equal's.
- Lines of attack: 21 and 119, so 140. We named 35: 15 for P = NP and 20 for P ≠ NP. Each of the other 105 has fewer claims, open plus results, than any named line on its side.
- Got a result by Dec 29, by layers of unproved work: 1 layer, 457 of 616 (74%); 2 layers, 112 of 167 (67%); 3 or 4, 43 of 93 (46%); 5 or more, 9 of 46 (20%).
- The deepest group without its biggest line (24 of the 46): 8 of 22 (36%).
- Recorded breakdowns: 75 claims, 3 on Equal's side and 72 on Not equal's; 6 of them have more than one way.
- Unfinished pieces a claim needs, and how often it got a result: none, 457 of 616 (74%); one, 104 of 153 (68%); two or more, 60 of 153 (39%).
- Pull: 12.87 for Equal, 77.58 for Not equal. The prize's place is (77.58 − 12.87) / (77.58 + 12.87) = 0.715, on a scale from −1 (all the pull on Equal's side) through 0 (the dashed middle line) to 1 (all on Not equal's).

## What each mark shows

- Square: one claim with a result. Blue is Equal's side, red is Not equal's.
- Block of squares: the results under one line of attack, stacked outward from the base ring. Every square is the same size on both sides, so a block's area is its count.
- Dim block: results with no open claim left above them. Half stand at each end of the side; the split is layout only.
- A square's place inside its block: in the order of the open claims they sit under, then the record's order.
- Dot: one open claim. With a white center, it is the head of a line: no open claim is above it.
- Distance from a dot to the prize: its layers of unproved work, on a log scale. One layer is the outer ring; more layers stand nearer.
- Brightness of a dot: the share of claims that deep that had a result by Dec 29.
- Thin line: a claim and the open claim it came out of.
- String: one line of attack. Its width is the share of claims as deep as its head that had a result by Dec 29, and it brightens with that share. In gold, it belongs to the claim you tapped.
- A line's slice of the ring: wider with more open claims and results. The widest is in the middle, and the rest alternate above and below, so up and down carries no other meaning.
- The prize, left to right: where the two sides' pulls balance. A side's pull is the sum of its strings' shares.
- Dashed line: the middle, where equal pulls would put the prize.
- The prize's size and glow: layout only.
- Dotted rings (stop 3 of the tour): 1, 2, 3 and 5 layers.
- Percentages up the middle: the share for 1, 2, 3 or 4, and 5 or more layers.
- Motion at the start: the prize goes from the middle to where the pulls balance. It isn't history.
