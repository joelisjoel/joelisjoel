# P vs NP guided tour: the case for each side

Asked Wed Dec 23: a guided tour with a deep dive into the case for P = NP, a deep dive into the case
for P ≠ NP, how the two styles of argument differ, and the leading lines of argument most likely to
succeed; also keep up with the record and keep improving the design. A scheduled task runs four
iterations a day. Each one takes the next item in the backlog, checks it, commits it and logs it at
the bottom of this file.

## Where things go

- Page: `pages/tour.html`, one file in the house style (viz 20261213a, the Tron palette), like
  `pages/tug_v2.html`. Data: `pipeline/build_tour_data.py` writes `tour.json`. Research:
  `tour/RESEARCH.md`, every claim with a source link. Storyboard: `tour/STORYBOARD.md`.
- Site: `/projects/pnp/tour/`, a new version of the P vs NP item, only after the P vs NP pages pull
  request is merged and Joel says go. Until then the site branch stays as it is.
- Preview for Joel: one private artifact, "P vs NP guided tour (preview)", republished as it improves.

## The tour (draft storyboard; the research step corrects it)

0. **Where it stands.** Open on the tug of war as it is today, numbers from today's record.
1. **Two kinds of proof.** P = NP needs one thing built: a fast method for an NP-complete problem such as
   SAT, shown right on every input. P ≠ NP needs a statement about every method there could ever be.
   Picture: one key, against a wall that has to stop every key.
2. **The case for not equal.** The evidence: decades of failed searches for fast methods, thousands of
   NP-complete problems that would all fall together, cryptography, the 2019 expert poll. The three
   barriers any proof must pass: relativization (1975), natural proofs (1994), algebrization (2008).
   Picture: the ladder of circuit classes, rungs proved (AC0, monotone circuits, AC0[p], ACC0) and rungs
   open (TC0, NC1, P/poly), with the fleet's Not equal lemmas on the rungs they work on.
3. **The case for equal.** We've been surprised before (linear programming 1979, primality 2002, graph
   isomorphism in quasi-polynomial time 2015); Knuth's view; polynomial algorithms known to exist that
   nobody can write down (graph minors); Levin's universal search. Picture: the fleet's named Equal lines
   (`LINE-E01 EXACT-3SAT` … `LINE-E46 QUERY-MEASURES`; 18 were open on Dec 12) as paths, with the attempts
   that were refuted.
4. **How the styles differ.** Build one, against rule out all. An Equal attempt dies by a counterexample;
   a Not equal attempt stalls at a barrier. Equal would win in one stroke; Not equal climbs rung by rung.
   Side by side, with each side's proved, refuted and withdrawn counts from the record.
5. **The champion lines.** For each leading line: what it would prove, its best result so far, the
   barrier it has to beat, where the fleet stands on it (proved, open, refuted, from the record), and what
   experts say, quoted with a source. Candidates to check: Williams' algorithmic method, hardness
   magnification and meta-complexity, geometric complexity theory, proof complexity; on the Equal side,
   the named lines with the most proved support. Say plainly that no line is close.
6. **What would change the picture.** What to watch in the record each day.

## Rules for every iteration

- Never say any count of lemmas proves either side. "Likely to succeed" is what experts and the record
  suggest, with sources, and says how uncertain it is.
- Every number on the page is computed from the data; every outside claim has a source in RESEARCH.md.
- No contributor usernames anywhere: say "an outside prover". No one's personal details.
- Link outside projects at first mention: OpenGoat (opengoat.com/pnp), Lean (lean-lang.org). "Ami & Lior".
  Truth is OpenGoat's in-house library, not a team.
- Pages load only their own files (CSP self); check on desktop 1280x900 and iPhone 13 before calling
  anything done.

## Backlog (in order; mark done in the log)

1. Refresh the record (RUNBOOK step 1, data dir in the scratchpad), rebuild `tug_v2.json` and
   `tug_hist.json` there, and log what changed since Dec 12. Commit only the stripped snapshot.
2. Research dossier: check every fact in the storyboard with web searches; sources in RESEARCH.md; fix
   the storyboard (STORYBOARD.md).
3. Classify the record (`build_tour_data.py`): each Equal and Not equal unit to a line of argument (the
   named `LINE-E` units and what rests on them; for Not equal, its named targets and the circuit-class
   rungs), with counts by status. The method goes in the script's header.
4. Page skeleton and chapters 0–1.
5. Chapter 2 (not equal), with the ladder.
6. Chapter 3 (equal), with the lines.
7. Chapters 4–6 (the styles, the champion lines, what to watch).
8. Full check, the private preview, screenshots to Joel.
9. Quality review, through Ops.
10. Design rounds: one purposeful motion per chapter; tour stops (spotlights) on the tug page itself; a
    link from the tug page to the tour.
11. Explainer v4 storyboard from the tour (no render shared or published before Joel's watch).
12. Rewrite RUNBOOK steps 1–7 for the tug of war (needed before the daily clips restart; they stay parked).

## Log (newest first)

- Wed Dec 23, 12:05pm PT: plan written; scheduled task set up (5:17am, 11:17am, 5:17pm and 11:17pm PT).
  First iteration starts now with backlog items 1 and 2.
