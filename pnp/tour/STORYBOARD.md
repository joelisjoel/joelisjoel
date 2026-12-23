# P vs NP guided tour: storyboard

The draft in `PLAN.md`, corrected against `RESEARCH.md` (Dec 23, 2026). Fact ids (F2.17 …) point
there. `[record: …]` marks where OpenGoat's record goes; the data step fills it. Items from OpenGoat's
own news are described as OpenGoat's report, never as outside fact.

Standing rules for every chapter: no count of lemmas proves either side; every outside claim links to
its source; AI-lab claims from autumn 2026 are dated and say who has checked them.

## What changed from the draft

1. **The neighbourhood moved.** In Oct–Nov 2026 AI labs announced proofs of old problems next to
   P vs NP: the Exponential Time Hypothesis refuted (a push toward Equal, F0.7) and VP ≠ VNP, the
   algebraic P ≠ NP (a push toward Not equal, F0.10). P vs NP itself is untouched (F0.1). Chapters 0,
   2, 3, 5 and 6 now say so.
2. **"No line is close" needs a second clause.** No line has a proof or a known route to one. But since
   Nov 25, 2026 one leading expert says he feels a proof of P ≠ NP "is not far" (F5.2), while another
   expects none in his lifetime (F5.3). The tour should give both, not one verdict.
3. **The ladder's rungs are not all alike.** ACC0 is proved only for NEXP and NQP, classes far bigger
   than NP (F2.24). Monotone bounds don't carry over to ordinary circuits (F2.22). Draw both as partial.
   General circuits: best 3.1n gates (F2.27); formulas: about n³ (F2.26).
4. **Dates.** Natural proofs: 1994 conference, 1997 journal (F2.17). Algebrization: 2008 conference,
   2009 journal (F2.18). The 2019 poll ran in 2018: 124 people, 88% Not equal, 12% Equal (F2.1).
5. **"Thousands" of NP-complete problems** is "tens of thousands" (F1.6).
6. **Cryptography** rests on specific problems such as factoring and elliptic curves, not on NP-complete
   ones (F2.11, F2.13). The autumn-2026 breaks of specific schemes (F0.17) say nothing about P vs NP;
   don't use them as evidence for either side.
7. **Equal side**: add Vardi's "protest vote" and Viola (F3.9–F3.11). Name Lipton only through
   Gasarch's label (F3.10); I couldn't read his own words. Add the one known no-go for a family of
   Equal attempts: no small linear program for the travelling-salesman polytope (F3.16).
8. **Some of OpenGoat's Equal work can't reach P = NP alone.** Three-colouring in general is NP-complete
   (C4b), so the fleet's goal of one fast rule for every network would settle the question. But the
   sub-effort on graphs with no long induced path can't: that family is not known to be NP-hard for any
   path length (C4). Matchgate methods face known limits (F3.14). Say so where they appear.
9. **OpenGoat's map of small units stopped changing on Dec 13, 2026 (15:16 UTC).** Since then the fleet
   reports larger theorems, papers and daily news, and it has started a second cause, on rare diseases.
   (OpenGoat's own report.)

---

## 0. Where it stands

**Point.** P vs NP is open; the tug of war shows where OpenGoat's fleet has pulled, not who is right.

**Narration.**
1. Can every problem whose answer is easy to check also be solved fast? That is P vs NP.
2. It has been open since 1971. A proof either way wins a million dollars.
3. This fall, AI systems posted proofs of old problems right next to it. Not this one.
4. Here is a public attempt: OpenGoat's fleet of AI agents, with every proof checked by Lean.
5. The rope shows how much each side has built. It is not a score.

**Picture.** The tug of war as it is today, with the knot at midfield. Beside it, a thin dated strip of
autumn-2026 claims: "Oct: fast-SAT conjecture (ETH) refuted" on the Equal side, "Nov 23: VP ≠ VNP" on
the Not equal side, each tagged "Lean-checked; experts still reading."

**Facts.** F0.1, F0.3, F0.7, F0.10, F0.11, F0.18, F1.2.

**Record.** [record: today's tug numbers, both sides, proved/open/refuted]
[record: map frozen since Dec 13, 15:16 UTC; larger theorems, papers and news since; second cause on
rare diseases started]

---

## 1. Two kinds of proof

**Point.** Proving Equal means building one fast method; proving Not equal means ruling out every
method there could ever be.

**Narration.**
1. Some problems are fast to solve. Others are only fast to check, like packing boxes or scheduling
   flights: a good answer is easy to verify, hard to find.
2. In 1971 Stephen Cook found a problem, SAT, that every checkable problem can be turned into.
3. A year later Richard Karp showed 21 famous problems are just as hard. Today there are tens of
   thousands.
4. So one fast method for SAT, proved right on every input, would show P = NP.
5. Showing P ≠ NP is different. You must prove that no program at all is fast, including ones
   nobody has imagined.

**Picture.** One key, against a wall that has to stop every key. The key turns one lock (SAT); the
lock is wired to tens of thousands of others, which open with it.

**Facts.** F1.1–F1.8, F0.4.

**Record.** [record: OpenGoat's two top targets as stated in Lean, one per side]

---

## 2. The case for not equal

**Point.** Most experts believe P ≠ NP for strong reasons, but proving it means getting past three
known barriers, and the circuit ladder shows how far proofs have climbed.

**Narration.**
1. Ask the experts. In 2018, 88% of 124 people polled said P ≠ NP. Of those known to have worked on
   it, 99% did.
2. Their reasons: fifty years of failed searches for a fast method. Tens of thousands of hard problems
   that never cross into the easy side.
3. As Scott Aaronson puts it, it's as if an invisible electric fence keeps them apart.
4. Yet a proof must get past three barriers: relativization (1975), natural proofs (1994) and
   algebrization (2008). Each rules out a whole style of argument.
5. So researchers climb a ladder of weaker kinds of circuits. The low rungs are proved. The rungs
   that matter are still open.
6. In November 2026, AI systems posted a proof of the algebraic version, VP ≠ VNP. Experts are still
   checking it, and it doesn't settle P vs NP.

**Picture.** The ladder of circuit classes, bottom to top. Proved: AC0 (1981–86), AC0[p] (1987).
Partly proved, drawn hatched: monotone circuits (1985; doesn't carry over to ordinary circuits) and
ACC0 (2011 and 2018; proved only for problems far harder than NP). Open: TC0, formulas (NC1, best about
n³), general circuits P/poly (best 3.1n gates). A dotted side rail, "algebraic circuits", with VP ≠ VNP
marked "claimed Nov 2026, Lean-checked". Three barrier bars across the ladder, labelled in one line
each. The fleet's Not equal work sits on the rungs it targets.

**Facts.** F2.1, F2.2, F2.6–F2.8, F1.6, F2.11, F2.14–F2.27, F0.10–F0.14.

**Record.** [record: Not equal units by rung (AC0, monotone, AC0[p], ACC0, TC0, formulas, P/poly,
algebraic, proof complexity), proved/open counts]
OpenGoat's own news, Dec 16–23, to place on the ladder: formula-size work (a ceiling on a classic
method that compares inputs differing in one spot, likely Khrapchenko's, Dec 21; exact formula sizes
for small functions); an algebraic note that the permanent's Hessian is always singular in some
modular arithmetic, so a 2004 argument (likely Mignon–Ressayre's) needs repair there (Dec 18; see C3
for the known repair).

---

## 3. The case for equal

**Point.** Surprises have happened before, and some fast methods are known to exist that nobody can
write down; that keeps P = NP alive for a minority of serious experts.

**Narration.**
1. Experts have been surprised before. Linear programming fell in 1979. Primes in 2002. Graph
   isomorphism came close in 2015.
2. Graph minors show something stranger: for whole families of problems, a fast test is proved to
   exist, but nobody knows how to write it.
3. Donald Knuth thinks P = NP may be true in just this way, a fast method that exists but that humans
   will never know.
4. And if P = NP, a program you could write today already solves SAT fast. We just couldn't prove it.
5. This fall AI labs claimed the biggest surprise in decades: a way to solve SAT faster than most
   experts thought possible. It is still nowhere near fast enough.
6. Equal attempts can be killed outright. One input that breaks the method is enough.

**Picture.** The fleet's named Equal lines (`LINE-E01 EXACT-3SAT` … `LINE-E46 QUERY-MEASURES`) as
paths running from the Equal end zone toward the knot. Proved steps solid, open ones dotted, refuted
ones ending in a red ×. A faint "surprises" timeline under them: 1979, 2002, 2015–17, Oct 2026. Lines
that cannot reach P = NP alone (restricted graph families) end at a fence marked "not known NP-hard".

**Facts.** F3.1–F3.17, F0.7–F0.9, F2.4, F2.1 (12% Equal).

**Record.** [record: Equal named lines, proved/open/refuted counts; 18 were open on Dec 12]
OpenGoat's own news, Dec 16–23: a fast rule for three-colouring graphs with no long induced path,
built one graph family at a time (see C4: this class isn't known to be NP-hard, so it can't decide
P vs NP alone, though a rule for every network would: C4b); a limit on matchgate gadgets: three bits per side keep at most seven colours apart
(Dec 23; see F3.14).

---

## 4. How the styles differ

**Point.** Equal wins in one stroke and dies by a counterexample; Not equal climbs rung by rung and
stalls at barriers, and the two meet where fast algorithms become lower bounds.

**Narration.**
1. An Equal attempt is a machine you can test. One bad input, and it's dead.
2. A Not equal attempt is an argument about all machines. It rarely dies; it stalls at a barrier.
3. That's why many experts think: if P = NP, we might learn it tomorrow. If not, we're in for the long
   haul.
4. The two styles also meet. Ryan Williams turned faster algorithms into proofs of hardness.
5. This fall both styles moved at once: a faster SAT method on one side, VP ≠ VNP on the other.

**Picture.** Side by side. Left, Equal: a single bolt toward the knot, with refuted attempts as broken
bolts on the ground. Right, Not equal: a staircase with barrier bars across it. A bridge between them
labelled "faster algorithms ⇒ lower bounds (Williams, 2010–11)".

**Facts.** F4.1–F4.5, F1.8, F2.28, F3.16, F0.7, F0.10.

**Record.** [record: each side's proved, refuted and withdrawn counts, with how Equal units died
(counterexample, slowness, other) and how Not equal units stalled]

---

## 5. The champion lines

**Point.** Experts name a handful of lines that could one day succeed; none has a proof or a known
route to one, and experts now disagree sharply on how soon one might come.

**Narration.**
1. Here are the lines experts take most seriously, and what each still has to beat.
2. Not one of them is close to a proof today. None has a known path to the end.
3. But the mood changed this fall. Scott Aaronson now feels a proof of P ≠ NP "is not far."
4. Lance Fortnow doesn't expect one in his lifetime, by people or machines.
5. Polls give no clear answer either. In 2018, two thirds of those asked guessed it would be solved
   by 2100; among experts, just over half.

**Picture.** One lane per line, each ending at the barrier it must beat. A marker shows the best
result so far. Expert quotes appear as cards beside the lanes. The fleet's own position on each lane
comes from the record.

| Line | What it would prove | Best result so far | Barrier it must beat | Experts' view | Where the fleet stands |
|---|---|---|---|---|---|
| **Williams' algorithmic method** (faster SAT for circuits gives lower bounds) | NEXP ⊄ P/poly, then smaller classes; P ≠ NP at the end | NQP ⊄ ACC0 (Murray–Williams 2018), after NEXP ⊄ ACC0 (2011) (F2.24, F2.28) | Needs much faster satisfiability for stronger circuits; NEXP ⊄ P/poly still open (F6.1) | Lipton, 2012: "the best chance" (F5.4); Aaronson, 2011: a "weak hint about the scale" needed (F5.1) | [record: units on algorithm-to-lower-bound bridges] |
| **Hardness magnification and meta-complexity** | NP ⊄ P/poly from barely-superlinear bounds on MCSP | Magnification theorems (2018–19); one-way functions tied to Kolmogorov complexity (2020) (F2.30, F2.32) | The locality barrier (2020) and natural proofs (F2.31, F2.17) | Aaronson calls meta-complexity central (F5.15, wording unconfirmed) | [record: MCSP and meta-complexity units] |
| **Geometric complexity theory** | Permanent vs determinant, then P ≠ NP | Occurrence obstructions ruled out (2016); VP ≠ VNP reached in 2026 without GCT (F2.34, F0.14) | The 2016 no-go results; deep open problems in representation theory | Mulmuley, 2012: "The technique will be GCT" (F5.5); about 100 years by his estimate (F2.35, unconfirmed in his words); Gowers doubts "some magic bullet from algebraic geometry" (F5.6) | [record: algebraic units] |
| **Algebraic circuits (VP vs VNP), then Boolean** | VP ≠ VNP; then a Boolean version, which would approach P ≠ NP | VP ≠ VNP claimed Nov 23, 2026, by two AI labs, Lean-checked, human review under way (F0.10, F0.11) | No known implication from VP ≠ VNP to P ≠ NP (F0.13) | Fortnow: "for now, the most important computational complexity result of the year" (F0.12); Aaronson raised his P ≠ NP confidence from 95% to 96% (F2.15) | [record: permanent/determinant units, incl. OpenGoat's Dec 18 Hessian note] |
| **Proof complexity** | NP ≠ coNP, and so P ≠ NP | Exponential bounds for bounded-depth Frege (1993–95) (F2.37) | Bounded-depth Frege with mod-p gates, Frege, Extended Frege: all open (F2.38) | No expert quote found that ranks it; see F2.36 for why it counts | [record: proof-complexity units] OpenGoat reports, Dec 18–23: sum-of-squares degree laws for parity on dense graphs; exponential size for proofs built from read-once branching programs; a proof system needing growing memory to show Hex can't end in a draw; exponential size for a fixed-degree Nullstellensatz-style refutation of three-colouring (compare C5) |
| **Direct circuit and formula bounds** | NP ⊄ P/poly by brute strength | 3.1n gates (2022); about n³ for formulas (F2.26, F2.27) | Natural proofs (F2.17) | Gowers, 2012: a direct attack "is still the best way to go" (F5.6) | [record: formula and circuit units] OpenGoat reports a ceiling on a classic one-spot method (likely Khrapchenko's, C2) and exact sizes for small functions (Dec 21) |
| **Equal: faster SAT** | P = NP only if it reaches polynomial time | 3-SAT in 2^O(n log log n / √log n), claimed Oct 2026, refuting ETH (F0.7) | The "electric fence" of tens of thousands of problems (F2.8); still superpolynomial | Aaronson lowered his P ≠ NP confidence from 97% to 95% (F2.15) | [record: Equal named lines with the most proved support] |
| **Equal: exists but unknown** (Knuth's view) | P = NP without a usable algorithm | Graph minors: proved-to-exist tests nobody can write (F3.6) | No argument of this kind is known for SAT | Knuth: "such a proof will almost surely be nonconstructive" (F3.7); Vardi: "we are only at the beginning" (F3.9) | [record: Equal lines of this kind, if any] |

**Facts.** F5.1–F5.15, F2.28–F2.38, F0.7–F0.14, F3.6–F3.9, F2.15.

**Record.** [record: per line, proved/open/refuted/withdrawn counts and the fleet's most recent step]
[record: communication complexity units (Dec 17), and rectangle-cover and rank units (Dec 21–22): OpenGoat
reports small cases of a "famous open question" on splitting low-rank 0/1 matrices into all-ones
blocks, probably the log-rank conjecture (C1); place as side work, not a main line]

---

## 6. What would change the picture

**Point.** A few specific results would truly move the question; here is what to watch, in the
outside world and in the record.

**Narration.**
1. Watch for these: NEXP without small circuits. NP without ACC0 circuits. Any strong bound for
   Frege proofs.
2. Watch whether experts confirm VP ≠ VNP, and whether its method works for ordinary circuits.
3. On the Equal side, watch for SAT methods faster still, or any NP-complete problem in polynomial
   time.
4. In the record, watch for new proved steps on these lines, refutations, and anything stated in Lean
   about P vs NP itself.
5. Until a proof is checked, the question stays open. No count of steps settles it.

**Picture.** A watch list of six cards, each with its line, what would count, and its status today
(open / claimed / checked). Cards from the record update daily.

**Facts.** F6.1–F6.7, F0.1, F0.11, F0.19, F0.20.

**Record.** [record: daily changes on watched lines; new targets; second cause (rare diseases) noted
as separate]
