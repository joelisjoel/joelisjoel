# P vs NP guided tour: research dossier

Checked Wed Dec 23, 2026, for the storyboard in `PLAN.md` (chapters 0–6). One fact per line, each with
its source. Facts carry an id (F0.1, F2.3 …) so `STORYBOARD.md` can point at them.

How each fact was checked:

- **[read]**: I read the source's own text (the PDF or the page itself).
- **[search]**: confirmed through web-search results that quote or summarize the source. The source's
  host could not be opened from this session (see below), so wording may differ slightly. Use these
  for facts, not for exact quotes, until someone reads the page.
- **Unconfirmed**: could not be checked; the reason is given. Don't put these on the page as fact.

This session could not open claymath.org, scottaaronson.com (the survey PDF; the blog at
scottaaronson.blog did open), cacm.acm.org (blocked by Cloudflare), quantamagazine.org, arxiv.org,
eccc.weizmann.ac.il or blog.computationalcomplexity.org. Facts from those carry [search].

A warning about recency. Between October and December 2026, AI labs announced proofs of many old open
problems next to P vs NP (section 0b). These claims are weeks old. Some carry Lean certificates; most
have not yet been checked by human experts. The page should date every such claim and say who checked
it.

---

## 0. Where it stands

### 0a. The problem and the prize

- F0.1 P vs NP is still open: no accepted proof either way, as of Dec 23, 2026. I found no claimed
  proof from a credible source. Aaronson listed it (Oct 7, 2026) among the problems missing from the
  AI labs' results: "P≠NP isn't there, nor even P=BPP or NEXP⊄P/poly." [read]
  [Aaronson, "The Mathocalypse", Oct 7, 2026](https://scottaaronson.blog/?p=10169)
- F0.2 Rumors of an AI proof of P = BQP (a quantum cousin) in early December were false: OpenAI denied
  them. [read] [Aaronson, "BQP lives another day!", Dec 5, 2026](https://scottaaronson.blog/?p=10454)
- F0.3 The Clay Mathematics Institute named P vs NP one of seven Millennium Prize Problems. It
  announced them on May 24, 2000, at the Collège de France in Paris, with $1 million for each.
  [search] [Clay: Millennium Problems](https://www.claymath.org/millennium-problems/)
- F0.4 Clay's official problem description is by Stephen Cook. [search]
  [Cook, "The P versus NP Problem" (Clay PDF)](https://www.claymath.org/wp-content/uploads/2022/06/pvsnp.pdf)
- F0.5 Unconfirmed: how Clay treats the autumn-2026 AI claims on other Millennium Problems (section 0b).
  I could not open claymath.org.

### 0b. Autumn 2026: AI settles neighbouring problems (claims, with dates)

- F0.6 On Oct 6, 2026, OpenAI released hundreds of results from an internal model (Aaronson counts
  372, later 376 papers). They include a proof of the Unique Games Conjecture, L = BPL, and an Ω(n³)
  lower bound on the determinantal complexity of the permanent. Some have Lean certificates. Aaronson:
  "it also appears that no human has understood just about any of these proofs yet." [read]
  [Aaronson, Oct 7, 2026](https://scottaaronson.blog/?p=10169)
- F0.7 OpenAI and Anthropic each posted preprints in late October 2026 claiming to refute the
  Exponential Time Hypothesis (ETH): 3-SAT in time 2^O(n log log n / √log n), which is faster than
  2^(εn) for every ε > 0. Still far from polynomial. [search]
  [arXiv 2610.41622, on the crossover points of the Anthropic algorithm](https://arxiv.org/pdf/2610.41622);
  Aaronson mentions "OpenAI's and Anthropic's recent refutation of the Exponential Time Hypothesis"
  [read] [Aaronson, Nov 24, 2026](https://scottaaronson.blog/?p=10362)
- F0.8 One secondary source says the new 3-SAT bound beats brute force only past about 10^10,000
  variables. Unconfirmed: I found it only in secondary coverage, not in the preprints. [search]
  [letsdatascience.com](https://letsdatascience.com/blog/ai-proof-exponential-time-hypothesis-how-to-check)
- F0.9 On Oct 5, 2026, Virginia Vassilevska Williams and Josh Alman posted 3SUM in O(n^1.9992) and
  all-pairs shortest paths in O(n^2.9995), with the key idea from an Anthropic model. Both broke
  half-century-old conjectures. [read] [Aaronson, Oct 7, 2026](https://scottaaronson.blog/?p=10169)
- F0.10 On Nov 23, 2026, Anthropic, then OpenAI hours later, posted proofs of Valiant's conjecture
  VP ≠ VNP: the permanent has no polynomial-size algebraic circuits. Anthropic's bound is
  exp(Ω(log^(4/3) n)), OpenAI's exp(Ω(log^(5/4) n)); both hold over fields of characteristic other
  than 2; both come with Lean. [read]
  [Aaronson, "I've been drinking wine in my kitchen", Nov 24, 2026](https://scottaaronson.blog/?p=10362)
- F0.11 Anthropic's repository says no human mathematician has checked the proof, and that Lean does
  not check that the formal statement means what is claimed. [search]
  [aiweekly.co](https://aiweekly.co/alerts/anthropic-posts-claude-written-vp-vnp-proof-unverified);
  [Harvard SEAS](https://seas.harvard.edu/news/47-year-old-math-problem-was-solved-ai) says the result
  was still being verified by human mathematicians [search]
- F0.12 Quanta: Lance Fortnow called VP ≠ VNP "for now, the most important computational complexity
  result of the year." Quanta adds that whether it has implications for P vs NP "remains open."
  [search] [Quanta, "Dual proofs of the longstanding VP versus VNP conjecture"](https://www.quantamagazine.org/updates/transformation/dual-proofs-of-the-longstanding-vp-versus-vnp-conjecture/)
- F0.13 VP ≠ VNP does not imply P ≠ NP. The known link runs the other way: VP = VNP over a suitable
  field would give P/poly = NP/poly; "no implication in the other direction is known" (as the
  Anthropic paper reportedly says). [search]
  [aiweekly.co summary of the paper](https://aiweekly.co/alerts/anthropic-posts-claude-written-vp-vnp-proof-unverified)
- F0.14 Aaronson: both VP ≠ VNP proofs use a "compression" step and then diagonalization, which "should
  let these arguments evade the infamous natural proofs barrier." They do not use Mulmuley's GCT.
  [read] [Aaronson, Nov 24, 2026](https://scottaaronson.blog/?p=10362)
- F0.15 OpenAI claims the matrix multiplication exponent ω is exactly 9/4: an upper bound (Oct 6) and
  a matching lower bound (Nov 25). Aaronson: "I never expected this challenge to be all that much
  easier than P ≠ NP." [read]
  [Aaronson, Nov 25, 2026](https://scottaaronson.blog/?p=10379)
- F0.16 On Nov 20, 2026, Levent Alpöge announced a Lean proof of the Generalized Riemann Hypothesis made
  with Anthropic models (17.4 million lines of Lean). Aaronson later added that the Lean community
  verified it independently. [read]
  [Aaronson, Nov 20, 2026](https://scottaaronson.blog/?p=10344)
- F0.17 AI-found attacks reached cryptography: a quasi-polynomial quantum algorithm for low-rank
  Module-LWE (Anthropic, Nov 30), then a joint OpenAI–Anthropic statement (Dec 5) that they found new
  weaknesses in deployed cryptography, likely elliptic curves. None of this touches an NP-complete
  problem. [read] [Aaronson, Nov 30](https://scottaaronson.blog/?p=10405);
  [Aaronson, Dec 5](https://scottaaronson.blog/?p=10454)

### 0c. OpenGoat

- F0.18 OpenGoat calls itself an open lab for frontier problems; on P vs NP "our AI agents are working
  on it in public right now," and its task card reads "Prove or refute P = NP in Lean." [read]
  [opengoat.com/pnp](https://opengoat.com/pnp); Lean: [lean-lang.org](https://lean-lang.org/)
- F0.19 Fortnow (June 10, 2026) doubted that a P vs NP proof would come from a formal approach in
  Lean, since complexity theory is messy to formalize; commenters disagreed. [search]
  [Fortnow, "Respect the P v NP Problem"](https://blog.computationalcomplexity.org/2026/06/respect-p-v-np-problem.html)
- F0.20 Aaronson (Nov 20, 2026): "so far, not one of the AI results with Lean certificates has needed
  to be retracted." [read] [Aaronson, Nov 20, 2026](https://scottaaronson.blog/?p=10344)
- F0.21 OpenGoat's own plan says hard small cases are "cut into pieces small enough for one proof file" (its
  line N3, "next", status read Nov 26, 2026). The record names such pieces in their titles: "piece k of n of a
  certified cut (depth d): prove the formal statement shown with this task, which is narrower than the task the cut
  began at", and the task rests on its pieces (its depends_on). Chapter 0's "What each rope is made of" counts
  them from the record (build_tour_data.py, strands); the covering puzzle's own statement says "linear programs
  fail on it, so it may park for a certified cut". Covering a table's zeros with all-zero rectangles is a
  communication-complexity question (C1). [read, record] [OpenGoat's plan, data.pequalnp.com/data/plan_v2.95b8a1e85377.json](https://data.pequalnp.com/data/plan_v2.95b8a1e85377.json)
- F0.22 What October's result would do for lower bounds, and where its review stands (looked up Dec 30, 2026). Quanta, Dec 21: "On October 26, OpenAI and
  Anthropic separately presented 3SAT algorithms that run in subexponential time." OpenAI said the work would be "verified and shepherded" by Russell
  Impagliazzo, Ramamohan Paturi and Ryan Williams; I found no report that this review is finished. Later preprints treat the result as true ("ETH is Dead,
  Long Live SH", "After ETH"). OpenAI's preprint applies it to Williams' Theorem 6.1: if ETH is false, E^NP has no linear-size circuits; it says it
  doesn't claim a superpolynomial bound for NP. [search]
  [Quanta](https://www.quantamagazine.org/disproof-of-a-flagship-hypothesis-leaves-computer-scientists-reeling-20261221/);
  [OpenAI's preprint, Oct 25](https://files.mathhelm.org/files/733/The-Exponential-Time-Hypothesis-is-False-October-25-2026.pdf);
  [arXiv 2611.02650](https://arxiv.org/pdf/2611.02650); [arXiv 2612.03668](https://arxiv.org/pdf/2612.03668)
- F0.23 **A new circuit bound, claimed in the last days of December 2026** (looked up Dec 30, Dec 31 and again Jan 1, 11:20pm PT: still no expert check). Two papers, both made with AI. JetBrains Research, "AI Complexity Notes", about Dec 25: NSUBEXP ⊄ NC1.
  Shiva Kintali, Dec 26: NEXP ⊄ TC0 and NSUBEXP ⊄ NC1, both nonuniform; the paper's own note says it "is verified using AI tools". Lean versions followed on Dec 27, by Yan Ru Pei.
  I found no expert who says they have checked either. If right, it passes Williams' 2011 bound, NEXP ⊄ ACC0 (F2.24), and takes the rung F2.25 calls open. It says nothing about NP itself. [search]
  Scott Aaronson, Dec 26: "Yet another astounding advance in this age of wonders", and "more like a further advance in Ryan Williams' lower bounds via algorithms program". [read, comment 118]
  On the map: `og-5469fbf2eeba`, open Dec 30, asks about NP and TC0, with 86 claims directly under it.
  [Kintali, ePrint 2026/3653](https://eprint.iacr.org/2026/3653); [Aaronson's comment](https://scottaaronson.blog/?p=10506#comment-2047501)
- F0.24 The Computational Complexity blog (Lance Fortnow and William Gasarch), "2026 Complexity Year in Review", Dec 16: its result of the year is VP ≠ VNP, by Claude (Anthropic) and ChatGPT (OpenAI). It
  lists the refutation of ETH among the year's results, with the unique games conjecture and L = RL = BPL. So two leading experts write of October's and November's results as done. We still say
  "claimed", because we've found no word of a finished check by people, and we say this next to it. [search]
  [the review](https://blog.computationalcomplexity.org/2026/12/2026-complexity-year-in-review.html)
- F0.25 **The first limit on ordinary circuits that grows faster than a straight line, claimed** (looked up Dec 31 and Jan 1, no finished review; we missed it in November). OpenAI's preprint of Nov 24, 2026, "The matrix
  multiplication exponent is nine fourths", has a step (its Theorem 2.2) that gives a lower bound of n·(log n)^c gates, for some constant c > 0, on general Boolean circuits for element distinctness:
  do any two items on a list match? Or Zamir (Tel Aviv University) pointed it out on X on Nov 25, and called it "probably bigger than their entire list of theorems". Ryan Williams (MIT) lists a manuscript of
  December 2026, "A Simpler Superlinear Circuit Lower Bound for Linear Space", which calls it the first superlinear circuit lower bound for a function in P, and proves one of the same size for another
  problem by a shorter road. Reports say the Lean files cover part of the matrix result and not this step, and I found no peer review. So: "claimed", with Williams' own description next to it. It is far
  below n squared, and P ≠ NP needs more than every polynomial. It doesn't answer P vs NP. [search]
  [Williams' manuscript](https://people.csail.mit.edu/rrw/ai-findings/superlinear-circuits-simpler.pdf); [his list](https://people.csail.mit.edu/rrw/ai-findings.html); [Zamir's post](https://x.com/OREAXEAX/status/2125396378734199075)
- F0.26 **Multiplying small grids.** Two 2 by 2 grids of numbers: the school way takes 8 multiplications, Strassen (1969) 7, and Winograd (1971) showed 6 can't do it, so 7 is exact. Two 3 by 3 grids: 23 are enough
  (Laderman, 1976), and at least 19 are needed over every kind of number (Bläser, 2003). Preprints of 2026 claim more for special kinds: 23 exactly when every entry is 0 or 1 and 1 + 1 = 0 (arXiv 2610.11823), and at
  least 22 for methods with whole-number constants (arXiv 2610.01639). For grids of every size: OpenAI's preprints claim the exponent is exactly 9/4 (F0.15); 2.371339 was the best before. [search]
  [the 0-and-1 case](https://arxiv.org/pdf/2610.11823); [whole-number constants](https://arxiv.org/pdf/2610.01639); [an exposition of the 9/4 method](https://arxiv.org/pdf/2611.09716)

---

## 1. Two kinds of proof

- F1.1 P: the problems a computer can solve in a number of steps bounded by a fixed power of the input
  size ("polynomial time"). NP: the problems where a proposed answer can be checked in polynomial time.
  [search] [Cook's Clay description](https://www.claymath.org/wp-content/uploads/2022/06/pvsnp.pdf);
  definitions of NTIME and nondeterminism also in
  [Williams, SIGACT News column 71, 2011](https://www.cs.umd.edu/users/gasarch/TOPICS/ryan/survey.pdf) [read]
- F1.2 SAT asks whether a logical formula can be made true by some setting of its variables. Stephen
  Cook proved SAT NP-complete in "The complexity of theorem-proving procedures," STOC 1971, pp. 151–158.
  [search] [Cook 1971 (UMD copy)](https://www.cs.umd.edu/~gasarch/COURSES/452/F14/cookpaper.pdf)
- F1.3 NP-complete means: in NP, and every NP problem can be translated into it in polynomial time.
  So a fast method for one NP-complete problem gives fast methods for all of NP. [search]
  [Cook–Levin theorem (Wikipedia)](https://en.wikipedia.org/wiki/Cook%E2%80%93Levin_theorem)
- F1.4 Leonid Levin found the same idea independently: "Universal sequential search problems,"
  Problemy Peredachi Informatsii 9(3), 1973. [search]
  [Math-Net.Ru](https://www.mathnet.ru/eng/ppi914)
- F1.5 Richard Karp showed 21 well-known problems NP-complete: "Reducibility among combinatorial
  problems," in *Complexity of Computer Computations*, Plenum, 1972, pp. 85–103. [search]
  [Springer](https://link.springer.com/doi/10.1007/978-1-4684-2001-2_9)
- F1.6 Tens of thousands of problems are now known to be NP-complete, "from theorem proving to graph
  coloring to airline scheduling … to winning at Super Mario Bros." [read]
  [Aaronson, "The Scientific Case for P≠NP", Mar 7, 2014](https://scottaaronson.blog/?p=1720)
- F1.7 Asymmetry: P = NP needs one algorithm, proved correct and fast on every input. P ≠ NP needs a
  statement about every possible algorithm. Fortnow (2026): we have no way to handle general
  polynomial-time algorithms except by simulating them, and relativization shows simulation and
  diagonalization won't settle P vs NP. [search]
  [Fortnow, June 10, 2026](https://blog.computationalcomplexity.org/2026/06/respect-p-v-np-problem.html)
- F1.8 Aaronson's "Bayesian argument": failing to prove P ≠ NP is weak evidence, "because lower bounds
  are harder to prove than upper bounds." [read]
  [Aaronson, "Reasons to believe", Sept 4, 2006](https://scottaaronson.blog/?p=122)
- F1.9 Primes: a question where finding caught up with checking. Vaughan Pratt, "Every prime has a succinct certificate," SIAM Journal on Computing 4(3), 1975:
  every prime has a short proof that is quick to check. The first test that is sure, fast on every number, and proved so without assuming anything came in
  2002 (F3.4). Before it there were quick tests with a small chance of error, and one that is sure only if a form of the Riemann hypothesis holds. [search]
  [Primality certificate](https://en.wikipedia.org/wiki/Primality_certificate); [AKS primality test](https://en.wikipedia.org/wiki/AKS_primality_test)
- F1.10 What P = NP would mean for proofs, Aaronson in a comment of July 22, 2015: "you could always find formal proofs in time polynomial in the length of the
  proofs", rather than exponential. [read] [comment 12](https://scottaaronson.blog/?p=2408)

---

## 2. The case for not equal

### 2a. What experts believe (Gasarch's polls) [all read]

Sources: [2002 poll, SIGACT News Complexity Theory Column 36](https://www.cs.umd.edu/~gasarch/papers/poll.pdf);
[2012 poll, Column 74](https://www.cs.umd.edu/~gasarch/papers/poll2012.pdf);
[2019 poll, "The Third P =? NP Poll", Column 100, SIGACT News 50(1), March 2019](https://www.cs.umd.edu/users/gasarch/papers/poll3.pdf).

| Poll | Respondents | P ≠ NP | P = NP | Other answers |
|---|---|---|---|---|
| 2002 (asked 2001) | 100 | 61 (61%) | 9 (9%) | independent 4, don't know 22, other 4 |
| 2012 (asked 2011) | 152 | 126 (83%) | 12 (printed as 9%; 12 of 152 is 7.9%) | independent 5, don't care 5, others 3 |
| 2019 (asked 2018) | 124 | 109 (88%) | 15 (12%) | none |

- F2.1 The table above. Gasarch calls the percentages approximate. In 2019 everyone chose Equal or Not
  equal; the survey form may explain the missing "other" answers.
- F2.2 2019, those Gasarch counts as experts (people known to have thought seriously about it): 99% say
  P ≠ NP, 1% say P = NP. Everyone else: 87% and 13%.
- F2.3 2012, the 21 award winners (Turing, Fields, Gödel, Knuth Prize and others): 17 said P ≠ NP,
  2 said P = NP, 2 didn't know.
- F2.4 2019, asked of those who believe P ≠ NP: if three sages announced it was solved without saying
  which way, 72 of 89 (80%) would guess P ≠ NP and 17 (20%) P = NP.
- F2.5 2019: 90.9% (90 of 99) think SAT does not have polynomial-size circuits.
- F2.6 Lance Fortnow, 2019 poll: "People that think P=NP are like people who think Elvis is still
  alive."

### 2b. Arguments

- F2.7 Aaronson's ten reasons (2006) include: no subexponential algorithm for an NP-complete problem
  after half a century; industry wants one and hasn't found one; known fast algorithms rely on special
  structure; and the "philosophical" argument: if P = NP, "Everyone who could appreciate a symphony
  would be Mozart; everyone who could follow a step-by-step argument would be Gauss." [read]
  [Aaronson, Sept 4, 2006](https://scottaaronson.blog/?p=122)
- F2.8 The "invisible electric fence": for many problems the best algorithm and the best hardness proof
  meet at exactly the same threshold (Set Cover: greedy gets within ln n, and doing better is
  NP-hard). "the P≠NP hypothesis has passed severe tests that it had no good reason to pass were it
  false." [read] [Aaronson, Mar 7, 2014](https://scottaaronson.blog/?p=1720)
- F2.9 Fortnow (2009) describes the world if P = NP as utopian and says complexity theorists believe
  "such a beautiful world cannot exist." [search]
  [Fortnow, "The Status of the P versus NP Problem", CACM 52(9), Sept 2009, pp. 78–86](https://cacm.acm.org/research/the-status-of-the-p-versus-np-problem/)
- F2.10 Boaz Barak (2012 poll), agreeing with Aaronson: in fields like physics, P ≠ NP "would have
  already been declared a law of nature." [read] [2012 poll](https://www.cs.umd.edu/~gasarch/papers/poll2012.pdf)
- F2.11 Cryptography: if one-way functions exist then P ≠ NP; P ≠ NP alone does not give one-way
  functions. Public-key cryptography is not proven secure; it rests on such assumptions. [search]
  [Goldreich, "On the complexity of cryptography"](https://www.wisdom.weizmann.ac.il/~oded/PDF/cc-cry.pdf);
  [Cambridge lecture notes](https://www.cl.cam.ac.uk/teaching/1920/Complexity/lecture9.pdf)
- F2.12 Impagliazzo's "five worlds" (1995) sort the possibilities: Algorithmica (P = NP or close),
  Heuristica, Pessiland, Minicrypt and Cryptomania (full public-key cryptography). [search]
  [Impagliazzo, "A personal view of average-case complexity"](https://www.cs.columbia.edu/~tal/3261/Impagliazzo5worlds.pdf)
- F2.13 Cryptography mostly rests on specific problems (factoring, elliptic curves, lattices), not on
  NP-complete ones. The autumn-2026 attacks (F0.17) hit those specific problems; they say nothing
  about P vs NP. [read] [Aaronson, Dec 5, 2026](https://scottaaronson.blog/?p=10454)
- F2.14 Failed proofs: Gerhard Woeginger's P-versus-NP page listed 116 claimed proofs (both directions)
  when it stopped in 2016. [search] [Woeginger's page](https://www.win.tue.nl/~gwoegi/P-versus-NP.htm);
  [Wikipedia on Woeginger](https://en.wikipedia.org/wiki/Gerhard_J._Woeginger)
- F2.15 New in 2026: VP ≠ VNP (F0.10), the algebraic analogue of P ≠ NP, "considered a 'warmup' to
  proving P≠NP since the late 1970s." Aaronson had lowered his confidence in P ≠ NP from 97% to 95%
  after the ETH refutation (F0.7), and raised it to 96% after VP ≠ VNP. [read]
  [Aaronson, Nov 24, 2026](https://scottaaronson.blog/?p=10362)

### 2c. The three barriers

- F2.16 **Relativization** (Baker, Gill, Solovay, "Relativizations of the P =? NP question," SIAM J.
  Comput. 4(4):431–442, 1975): there are imagined worlds with a free "oracle" where P = NP, and others
  where P ≠ NP. So no argument that works the same in every such world can settle the question.
  [search] [SIAM listing](https://www.scilit.net/publications/465bd6e25769de9154ce750a4b3bb6ba);
  [MIT lecture notes](https://ocw.mit.edu/courses/18-405j-advanced-complexity-theory-spring-2016/95da3f6c4aebf07a34e6dca91861f1c7_MIT18_405JS16_Relativ.pdf)
- F2.41 The three authors are Theodore Baker, John Gill and Robert Solovay (F2.16; the paper, December 1975).
  [search] [the paper](https://cse.ucdenver.edu/~cscialtman/complexity/Relativizations%20of%20the%20P=NP%20Question%20(Original).pdf)
- F2.17 **Natural proofs** (Razborov, Rudich, "Natural proofs," STOC 1994, pp. 204–213; JCSS 55(1):24–35,
  1997; Gödel Prize 2007): if strong pseudorandom functions exist, as cryptographers believe, then no
  proof that works by finding an easy-to-test property shared by most functions can show that NP lacks
  small circuits. [search] [2007 Gödel Prize citation](https://www.2016.sigact.hosting.acm.org/Prizes/Godel/2007.html)
- F2.18 **Algebrization** (Aaronson, Wigderson, "Algebrization: a new barrier in complexity theory,"
  STOC 2008, pp. 731–740; ACM TOCT 1(1), 2009): even the algebraic tricks that proved IP = PSPACE can't
  settle P vs NP; a proof needs techniques that go beyond them. [search]
  [ECCC TR08-005](https://eccc.weizmann.ac.il/report/2008/005);
  [Crossref, TOCT](https://api.crossref.org/works/10.1145%2F1490270.1490272)

- F2.39 **Where natural proofs bite on the ladder.** Naor and Reingold (1997) built pseudorandom functions
  computable by TC0 circuits, secure if factoring is as hard as believed. So, by Razborov–Rudich (F2.17), a
  natural property useful against TC0 (or anything above it) would break them: natural proofs can't climb
  past TC0 unless factoring is easier than believed. The tour draws the barrier line between ACC0 and TC0.
  [search; the hosts were blocked from this session, so not read]
  [Williams, CS294 notes on natural proofs](https://people.csail.mit.edu/rrw/cs294-2018/natural-proofs.txt);
  [Williams, "Natural proofs versus derandomization," arXiv 1212.1891](https://arxiv.org/abs/1212.1891)

### 2d. The circuit ladder

A circuit is a fixed wiring of AND, OR and NOT gates for one input size. Definitions of AC0, AC0[m],
ACC and P/poly, in this order of strength: [Williams 2011 column](https://www.cs.umd.edu/users/gasarch/TOPICS/ryan/survey.pdf) [read].

- F2.19 **P/poly is the top rung.** P ⊆ P/poly, so proving NP ⊄ P/poly ("SAT has no polynomial-size
  circuits") would prove P ≠ NP; it is "only stronger than P ≠ NP." [read]
  [Williams 2011](https://www.cs.umd.edu/users/gasarch/TOPICS/ryan/survey.pdf)
- F2.20 Karp–Lipton (1980): if NP had polynomial-size circuits, the polynomial hierarchy would
  collapse to its second level, which most experts doubt. [search]
  [Karp–Lipton theorem (Wikipedia)](https://en.wikipedia.org/wiki/Karp%E2%80%93Lipton_theorem)
- F2.21 **AC0 (proved).** Constant depth, unlimited fan-in. Parity (is the number of 1s odd?) needs
  more than polynomial size: Furst, Saxe, Sipser (FOCS 1981; Math. Systems Theory 17:13–27, 1984) and
  independently Ajtai (Annals of Pure and Applied Logic 24:1–48, 1983). Yao (1985) and Håstad
  (STOC 1986, pp. 6–20; thesis 1987) made it exponential, about 2^(n^(1/(d−1))) at depth d. [read for
  the history] [Williams 2011](https://www.cs.umd.edu/users/gasarch/TOPICS/ryan/survey.pdf);
  [search for details] [Springer, FSS](https://link.springer.com/doi/10.1007/BF01744431),
  [Håstad's paper](https://people.kth.se/~johanh/largesmalldepth.pdf)
- F2.22 **Monotone circuits (proved).** Circuits without NOT gates. Razborov (1985) showed that
  finding a clique needs more than polynomial size there (Doklady AN SSSR 281(4):798–801); Alon and
  Boppana (1987) made it exponential. These bounds do not carry over to ordinary circuits. [search]
  [Math-Net.Ru](https://www.mathnet.ru/eng/dan9192);
  [Alon–Boppana](https://web.math.princeton.edu/~nalon/PDFS/Publications/The%20monotone%20circuit%20complexity%20of%20Boolean%20functions.pdf)
- F2.40 **Mahaney's theorem** (Stephen R. Mahaney, "Sparse complete sets for NP: solution of a conjecture of Berman and Hartmanis,"
  J. Comput. Syst. Sci. 25(2):130–143, October 1982): if an NP-hard set is sparse, P = NP. Sparse means that few of its inputs have a yes
  answer: at most a fixed power of n among those of length up to n. The theorem holds for NP-hard sets, not only NP-complete ones.
  [search] [Wikipedia](https://en.wikipedia.org/wiki/Mahaney%27s_theorem); [Grochow's short proof, arXiv 1610.05825](https://arxiv.org/abs/1610.05825)
- F2.23 **AC0[p] (proved).** Add counting-mod-p gates for a prime p. Razborov (1987): majority needs
  exponential size with mod-2 gates; Smolensky (STOC 1987, pp. 77–82): counting mod q needs exponential
  size with mod-p gates, for different primes p, q. [read]
  [Williams 2011](https://www.cs.umd.edu/users/gasarch/TOPICS/ryan/survey.pdf)
- F2.24 **ACC0 (proved, but only for huge problems).** Any fixed modulus, even 6. Williams (CCC 2011;
  J. ACM 61(1), 2014) proved NEXP has no polynomial-size ACC0 circuits. Murray and Williams (STOC 2018;
  SICOMP 2020) brought it down to NQP (nondeterministic quasi-polynomial time), even with a layer of
  threshold gates. NEXP and NQP are far larger than NP; NP ⊄ ACC0 is still open. [read for 2011]
  [Williams 2011](https://www.cs.umd.edu/users/gasarch/TOPICS/ryan/survey.pdf); [search]
  [J. ACM DOI](https://www.doi.org/10.1145/2559903), [Murray–Williams, ECCC TR17-188](https://eccc.weizmann.ac.il/report/2017/188/)
- F2.25 **TC0 (open; a bound for NEXP claimed Dec 26, 2026, F0.23).** Add majority (threshold) gates. Even NEXP vs depth-two threshold circuits is
  "a major frontier." [search] [Chen, arXiv 1805.10698](https://arxiv.org/abs/1805.10698)
- F2.26 **Formulas, the NC1 rung (open).** The best lower bound for an explicit function's formula size
  is about n³ (Andreev's function; Håstad 1998, Tal 2014). [search]
  [Filmus, Meir, Tal, ITCS 2021](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.ITCS.2021.89)
- F2.27 **General circuits (open).** The best lower bound for an explicit function in P is 3.1n − o(n)
  gates (Li and Yang, STOC 2022, pp. 1180–1193), up from 3n (Blum, 1984). Linear, not superpolynomial.
  [search] [Li–Yang, ECCC TR21-023](https://eccc.weizmann.ac.il/report/2021/023/).
  An October 2026 preprint claims 3.5n − o(n), and later pages cite a 4n revision (F6.11). [search]
  In November 2026 a limit that grows faster than any straight line was claimed (F0.25).
  Always say for which problems. This limit is for one in P, so also for one in NP, and P vs NP needs one in NP; Williams' manuscript says explicit limits "for P or NP stayed linear" until now. [search]
  Without that, "best" and "first" are false: Kannan (1982) showed that some much harder problems need more than n to the k gates, for every k.
  [arXiv 2611.30887, which cites it](https://arxiv.org/pdf/2611.30887)

### 2e. The other champion programs (details for chapter 5)

- F2.28 **Williams' algorithmic method.** If satisfiability of polynomial-size circuits can be decided
  faster than brute force by a superpolynomial factor (2^n / s(n)), then NEXP ⊄ P/poly ("Improving
  exhaustive search implies superpolynomial lower bounds," STOC 2010; SICOMP 42(3), 2013). [search]
  [Williams' preprint](https://people.csail.mit.edu/rrw/improved-algs-lbs2.pdf).
  In his words: "In order to separate NEXP from a circuit class C, we need only design faster
  satisfiability algorithms for C-circuits." [read]
  [Williams 2011](https://www.cs.umd.edu/users/gasarch/TOPICS/ryan/survey.pdf)
- F2.29 The ACC0 proof rests on a time hierarchy theorem, which Aaronson calls the "original"
  non-naturalizing technique; Williams later wrote it is not completely settled whether the proof is
  "truly" non-naturalizing. [search]
  [Aaronson, "State of circuit lower bounds now slightly less humiliating"](https://scottaaronson.blog/?p=472);
  [Williams, arXiv 1401.2444](https://arxiv.org/pdf/1401.2444)
- F2.30 **Hardness magnification.** Oliveira and Santhanam (FOCS 2018, ECCC TR18-139): for some natural
  problems, barely non-trivial lower bounds would imply superpolynomial ones. Oliveira, Pich and
  Santhanam (CCC 2019): if a gap version of MCSP (the Minimum Circuit Size Problem) needs circuits of
  size N^(1+ε), then NP ⊄ P/poly. McKay, Murray and Williams (STOC 2019) extended this. [search]
  [ECCC TR18-139](https://eccc.weizmann.ac.il/report/2018/139/);
  [Oliveira–Pich–Santhanam, Theory of Computing](https://zesty2.cs.uchicago.edu/articles/v017a011/v017a011.pdf);
  [McKay–Murray–Williams](https://people.csail.mit.edu/rrw/MCSP-MKTP-stoc19.pdf)
- F2.31 **The locality barrier** (Chen, Hirahara, Oliveira, Pich, Rajgopal, Santhanam, "Beyond natural
  proofs: hardness magnification and locality," ITCS 2020; J. ACM 69(4), 2022): the problems that
  magnification needs do have small circuits with small "oracle" gates, and known lower-bound methods
  work just as well against those, so they can't be pushed through magnification directly. [search]
  [Dagstuhl](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.ITCS.2020.70)
- F2.32 **Meta-complexity**: the study of how hard it is to tell how hard a problem is. Whether MCSP is
  NP-hard is open. Liu and Pass (2020) showed one-way functions exist exactly when a time-bounded
  Kolmogorov-complexity problem is mildly hard on average. [search]
  [Quanta, Aug 17, 2023](https://www.quantamagazine.org/complexity-theorys-50-year-journey-to-the-limits-of-knowledge-20230817/);
  [Hirahara, ECCC TR23-037](https://eccc.weizmann.ac.il/report/2023/037/download)
- F2.33 **Geometric complexity theory (GCT).** Mulmuley and Sohoni, "Geometric complexity theory I,"
  SIAM J. Comput. 31(2):496–526, 2001: attack permanent vs determinant (and P vs NP) with algebraic
  geometry and representation theory. [search]
  [OpenAlex](https://api.openalex.org/works/doi:10.1137%2FS009753970038715X)
- F2.34 GCT no-go results: the simplest kind of obstruction ("occurrence obstructions") cannot work.
  Ikenmeyer and Panova, Adv. Math. 319:40–66, 2017 (FOCS 2016); Bürgisser, Ikenmeyer, Panova, "No
  occurrence obstructions in geometric complexity theory," J. AMS 32:163–193, 2019 (FOCS 2016). Other
  obstructions remain possible. [search]
  [J. AMS](https://www.ams.org/journals/jams/2019-32-01/S0894-0347-2018-00908-7/);
  [arXiv 1512.03798](https://www.arxiv.org/pdf/1512.03798)
- F2.35 Mulmuley's time estimate: about 100 years, if the program works at all. Unconfirmed in his own
  words: Wikipedia attributes it to Fortnow's 2009 CACM article, which I could not open. [search]
  [Geometric complexity theory (Wikipedia)](https://en.wikipedia.org/wiki/Geometric_complexity_theory)
- F2.36 **Proof complexity.** Cook and Reckhow (J. Symbolic Logic 44(1):36–50, 1979): NP = coNP exactly
  when some proof system gives every tautology a polynomial-size proof. P = NP would give NP = coNP,
  so superpolynomial lower bounds for every proof system would prove P ≠ NP. [search]
  [Cook–Reckhow (Cook's page)](https://www.cs.utoronto.ca/~sacook/homepage/cook_reckhow.pdf)
- F2.37 Proved: resolution needs exponential size to prove the pigeonhole principle (Haken, TCS
  39:297–308, 1985). Bounded-depth Frege: superpolynomial (Ajtai, 1988), then exponential (Pitassi,
  Beame, Impagliazzo 1993; Krajíček, Pudlák, Woods 1995). [search]
  [Haken](https://ftp.math.utah.edu/pub/tex/bib/idx/tcs1985/39/2/297_308.html);
  [Beame et al.](https://collaborate.princeton.edu/en/publications/bounded-depth-frege-lower-bounds-for-weaker-pigeonhole-principles/)
- F2.38 Open: bounded-depth Frege with mod-p gates (open "for more than three decades"), Frege, and
  Extended Frege; no superpolynomial lower bounds are known for Frege. [search]
  [ITCS 2026 paper](https://drops.dagstuhl.de/storage/00lipics/lipics-vol362-itcs2026/LIPIcs.ITCS.2026.99/LIPIcs.ITCS.2026.99.pdf);
  [Pitassi–Tzameret survey](https://www.cs.toronto.edu/~toni/Courses/ProofComp2017/Papers/siglog.pdf)

---

## 3. The case for equal

- F3.1 The field's intuitions have been wrong before: most theorists once believed NL ≠ coNL, that IP
  could not contain PSPACE, and that PP and PH were incomparable; Immerman–Szelepcsényi, Shamir and Toda
  proved otherwise. [read]
  [Hemaspaandra's introduction to the 2012 poll](https://www.cs.umd.edu/~gasarch/papers/poll2012.pdf)
- F3.2 Hemaspaandra recalls being told, Hemaspaandra believes by John Hopcroft, that even if you work all week on
  proving P ≠ NP, you should keep Friday afternoon for trying to prove P = NP. [read] (same source)
- F3.3 Linear programming: Khachiyan's ellipsoid method put it in polynomial time ("A polynomial
  algorithm in linear programming," Doklady AN SSSR 244:1093–1096, February 1979). It is slow in
  practice. [search] [Waterloo survey](https://math.uwaterloo.ca/~cswamy/courses/co759/approx-material/ellipsoid-survey.pdf).
  Unconfirmed: front-page New York Times coverage in 1979 (a CWI document says so; I did not find the
  article).
- F3.4 Primality: Agrawal, Kayal and Saxena, "PRIMES is in P," preprint Aug 6, 2002; Annals of
  Mathematics 160(2):781–793, 2004; Gödel Prize 2006. [search]
  [Annals](https://annals.math.princeton.edu/2004/160-2/p12)
- F3.5 Graph isomorphism: Babai posted a quasi-polynomial algorithm on Dec 11, 2015 (arXiv 1512.03547).
  On Jan 4, 2017 he withdrew the quasi-polynomial claim after Harald Helfgott found an error; on Jan 9 he
  announced a fix, which Helfgott confirmed. [search]
  [Quanta, Jan 14, 2017](https://www.quantamagazine.org/graph-isomorphism-vanquished-again-20170114/);
  [arXiv](https://arxiv.org/abs/1512.03547v2)
- F3.6 Graph minors (Robertson–Seymour): every family of graphs closed under taking minors is defined
  by finitely many forbidden minors, and each can be tested in polynomial time. So each such family
  has a polynomial-time test, but for most families nobody knows the forbidden list, so nobody can
  write the test down. [search]
  [Non-constructive algorithm existence proofs (Wikipedia)](https://en.wikipedia.org/wiki/Non-constructive_algorithm_existence_proofs).
  Fellows and Langston showed that no algorithm can compute the list from a membership test alone.
  [search] [Dinneen et al.](https://www.cs.auckland.ac.nz/~mjd/vacs/cddfl2000.pdf)
- F3.7 Knuth (2014): he has "come to believe that P = NP," in the sense that some number M and some
  algorithm solve every n-bit NP problem in n^M steps; but "such a proof will almost surely be
  nonconstructive," and "Although I think M probably exists, I also think human beings will never know
  such a value." He says graph minors "tipped the balance" for him. [read]
  [Twenty Questions for Donald Knuth, InformIT, May 20, 2014, question 17](https://www.informit.com/articles/article.aspx?p=2213858&seqNum=17)
- F3.8 Knuth (2019 poll): "P=?NP is only a question about the existence of a polynomial time algorithm,
  not about the knowledge of one." On SAT circuits: "YES, but I am doubtful that anybody will ever know
  what those circuits are." [read] [2019 poll](https://www.cs.umd.edu/users/gasarch/papers/poll3.pdf)
- F3.9 Moshe Vardi (2012 poll) put nontrivial odds on P = NP as "essentially a 'protest vote'": the main
  argument for P ≠ NP, lack of progress on exhaustive search, "is a very weak argument. The space of
  algorithms is very large and we are only at the beginning of its exploration." [read]
  [2012 poll](https://www.cs.umd.edu/~gasarch/papers/poll2012.pdf)
- F3.10 Gasarch (2019) lists Vardi, Knuth, Richard Lipton and Emanuele Viola as "serious people who
  think P=NP." [read] [2019 poll](https://www.cs.umd.edu/users/gasarch/papers/poll3.pdf)
- F3.11 Viola blogged "I believe P=NP" (Feb 16, 2018); Fortnow replied that Viola uses an argument like
  Lipton's: past surprises suggest the conventional view could be wrong. [search]
  [Viola's post](https://emanueleviola.wordpress.com/2018/02/16/i-believe-pnp/);
  [Fortnow, "NP is Hard", Feb 22, 2018](https://blog.computationalcomplexity.org/2018/02/np-is-hard.html)
- F3.12 Lipton is described as a professor "who thinks P=NP" in an AMS blog post. Unconfirmed in his own
  words: I could not open his blog. [search]
  [AMS Blog on Math Blogs](https://blogs.ams.org/blogonmathblogs/wp-json/wp/v2/posts/705)
- F3.13 Levin's universal search: if P = NP, a program you can write today decides SAT in polynomial
  time (correct on all but finitely many inputs, and any formula it gets wrong is unsatisfiable). We
  just could not prove its running time, and it is "completely impractical." [read]
  [Gasarch, "If P=NP Then There Is a Program For SAT"](https://www.cs.umd.edu/users/gasarch/BLOGPAPERS/pnpconst.pdf);
  [search] Levin's optimal search algorithms run in polynomial time if and only if P = NP:
  [Cook–Levin theorem (Wikipedia)](https://en.wikipedia.org/wiki/Cook%E2%80%93Levin_theorem)
- F3.14 Holographic algorithms (Valiant) found "accidental" polynomial algorithms for problems that look
  hard, using matchgates. Valiant's question whether they can solve NP- or #P-complete problems is open;
  Cai and Lu showed limits (bases collapse). [search]
  [Cai–Lu, bases collapse](https://pages.cs.wisc.edu/~jyc/papers/bases-collapse.pdf);
  [Holographic algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Holographic_algorithm)
- F3.15 New in 2026, the biggest surprises on the algorithm side in decades: ETH refuted (F0.7); 3SUM
  and all-pairs shortest paths faster than believed possible (F0.9); and a deterministic linear-time
  minimum spanning tree algorithm whose main ideas "were entirely generated by AI" (Khanna, Putterman,
  Song, Nov 2026). None is a polynomial algorithm for an NP-complete problem. [read]
  [Aaronson, Oct 7](https://scottaaronson.blog/?p=10169); [Aaronson, Nov 24](https://scottaaronson.blog/?p=10362)
- F3.16 A whole family of P = NP attempts is ruled out: no polynomial-size linear program describes the
  travelling-salesman polytope (Yannakakis 1988/1991 for symmetric programs; Fiorini, Massar, Pokutta,
  Tiwary, de Wolf, STOC 2012, J. ACM 62(2), 2015 for all). Many claimed P = NP proofs were programs of
  this kind. [search] [arXiv 1111.0837](https://arxiv.org/abs/1111.0837);
  Woeginger's list records Yannakakis's refutation of one such attempt
  [Woeginger's page](https://www.win.tue.nl/~gwoegi/P-versus-NP.htm)
- F3.17 The 2019 poll's comment that P = NP "could be known tomorrow – some algorithmic trick or math
  theorem (think Graph Minor Theorem) just pops." [read]
  [2019 poll](https://www.cs.umd.edu/users/gasarch/papers/poll3.pdf)

---

## 4. How the styles differ

- F4.1 Gasarch (2019) says most people hold three views at once: P ≠ NP; if P = NP it could be known
  tomorrow; if P ≠ NP "we are in for the long haul." [read]
  [2019 poll](https://www.cs.umd.edu/users/gasarch/papers/poll3.pdf)
- F4.2 An Equal attempt can be refuted by a counterexample (an input where it fails or runs slowly) or
  by a no-go theorem for its method (F3.16). A Not equal attempt is judged against the barriers
  (F2.16–F2.18, F2.31). [synthesis of the sources cited there]
- F4.3 Aaronson: "lower bounds are harder to prove than upper bounds" (F1.8), and "ultimate barriers to
  lower bounds, also known as 'algorithms.'" [read]
  [Aaronson, Nov 25, 2026](https://scottaaronson.blog/?p=10379)
- F4.4 The two styles meet: Williams' method turns faster algorithms into lower bounds (F2.28), and
  Aaronson's survey calls this "ironic complexity theory"; its abstract says the works of Williams and
  Mulmuley "hint at a duality between impossibility proofs and algorithms." [read]
  [Aaronson, Jan 3, 2017, on his survey](https://scottaaronson.blog/?p=3095)
- F4.5 Both styles moved in autumn 2026: algorithms (ETH refuted, F0.7) and lower bounds (VP ≠ VNP,
  F0.10; ω ≥ 9/4, F0.15). [read, as cited]
- F4.6 A program is a finite string of symbols, stored as zeros and ones, so every program has a place in the list of all such strings, shortest first: 0, 1, 00, 01, 10, 11,
  000, and so on. The list has no end. Levin's search (F3.13) runs through a list like it. P = NP asks for one program on the list that solves an NP-complete problem in polynomial
  time; P ≠ NP says none does (F1.7). Most strings on the list are not working programs. [textbook]


---

## 5. The champion lines: what experts say

- F5.1 Aaronson (2011 poll answers): Mulmuley's GCT is "the only approach out there that even tries to
  grapple with the biggest barrier we know," the fact that many nontrivial problems (matching, linear
  programming) are in P; he suspects the right path diverges from GCT early. Williams' ACC0 result
  gives "a weak hint about the scale of the techniques that would be needed." His uncertainty covers
  "the log of that number: decades? centuries? millennia?" [read]
  [2012 poll](https://www.cs.umd.edu/~gasarch/papers/poll2012.pdf);
  [Aaronson, June 25, 2011](https://scottaaronson.blog/?p=690)
- F5.2 Aaronson (Nov 25, 2026): "I now feel in my bones, for the first time ever, that a proof of
  P ≠ NP is not far." And on Nov 24: "Will the big one come tomorrow? Next week? Next month? In a year?
  Who the hell knows?" [read]
  [Nov 25](https://scottaaronson.blog/?p=10379); [Nov 24](https://scottaaronson.blog/?p=10362)
- F5.3 Fortnow: 2012, "It will be resolved in an unpredictably long time"; 2019, "It's a Poisson
  distribution so I'll always say 50 years in the future" [read, polls]. June 2026: we don't even have
  a viable approach, and he does not expect a proof in his lifetime, by people or machines [search]
  [Fortnow, June 10, 2026](https://blog.computationalcomplexity.org/2026/06/respect-p-v-np-problem.html).
  Unconfirmed: one search summary cites a Dec 3, 2026 post repeating this ("don't hold your
  breath"); a second search did not find it.
- F5.4 Richard Lipton (2012 poll): "The approach based on upper bounds, as used by Ryan Williams, seems
  to me to be the best chance." [read] [2012 poll](https://www.cs.umd.edu/~gasarch/papers/poll2012.pdf)
- F5.5 Ketan Mulmuley (2012 poll): "The technique will be Geometric complexity theory (GCT)." [read]
  (same source)
- F5.6 Timothy Gowers (2012 poll): a "half life" of about 30 years; "a direct attack on proving circuit
  complexity lower bounds is still the best way to go," and he doesn't expect "some magic bullet from
  algebraic geometry." [read] (same source)
- F5.7 Stephen Cook (2012 poll): "will not be resolved in the next 20 years and will need new
  techniques." Russell Impagliazzo: "I don't think we're close." [read] (same source)
- F5.8 Ryan Williams: "the problem of proving lower bounds is among the greatest scientific mysteries of
  our time." His MIT CSAIL page says mathematics is "extraordinarily far" from proving P ≠ NP. [search]
  [MIT CSAIL profile](https://www.csail.mit.edu/person/ryan-williams)
- F5.9 Avi Wigderson: "It's one of the most important intellectual problems … ever posed, and 50 years
  later we don't know how to handle it." [search]
  [CACM interview, "Exploring the theory of computing"](https://cacm.acm.org/opinion/exploring-the-theory-of-computing)
- F5.10 Alexander Razborov: unconfirmed. I found no published interview with his view on how close a
  proof is. His Natural Proofs paper (F2.17) is his best-known statement on why it is hard.
- F5.11 Aaronson's survey reportedly splits the field into "Team Yellow Books" (deep mathematics such as
  GCT) and "Team Caffeinated Alien Reductions" (Williams-style tricks), "about evenly matched."
  Unconfirmed: I saw only a blog commenter quoting it; the survey host was blocked.
  [comment on Aaronson's post](https://scottaaronson.blog/?p=3095)
- F5.12 2019 poll, when it will be solved: 84 (66%) say before 2100, 40 (34%) after; the largest bin is
  2020–2029 with 26 (22%); 11 (9%) say never. Experts: 55% before 2100. [read]
  [2019 poll](https://www.cs.umd.edu/users/gasarch/papers/poll3.pdf)
- F5.13 2019 poll, by what technique: 93 guessed. About 40 said new or hard math (63 in 2012). GCT was
  alluded to by 8 (11 in 2012): algebraic geometry 6. "New Math" 16, "No idea" 8. [read] (same source)
- F5.14 Peter Shor (2019): "I think nobody can see more than 30 years in the future." [read] (same
  source)
- F5.15 Quanta's 2023 article on meta-complexity reports Aaronson calling it central to the field.
  [search; exact words unconfirmed]
  [Quanta, Aug 17, 2023](https://www.quantamagazine.org/complexity-theorys-50-year-journey-to-the-limits-of-knowledge-20230817/)

---

## 6. What would change the picture

Milestones the sources name as open (as of the dates given), each a real step on its line:

- F6.1 NEXP ⊄ P/poly: open as of Oct 7, 2026 (F0.1). [read]
- F6.2 NP ⊄ ACC0, or any superpolynomial TC0 lower bound for NEXP (F2.24, F2.25). [read/search]
  The second half was claimed on Dec 26, 2026, and not checked by experts as far as we know (F0.23).
- F6.3 Superpolynomial lower bounds for Frege or Extended Frege proofs (F2.38). [search]
- F6.4 Is MCSP NP-hard? (F2.32). [search]
- F6.5 Human checking of the VP ≠ VNP proofs, and whether their method has a Boolean version (F0.11,
  F0.13). [search]
- F6.6 On the Equal side: SAT algorithms faster than the new 2^O(n log log n / √log n) (F0.7), and
  whether any of the 2026 algorithm surprises reaches an NP-complete problem. [search]
- F6.7 Gasarch planned another poll "If P=?NP is not resolved within the next 10 years." [read]
  [2019 poll](https://www.cs.umd.edu/users/gasarch/papers/poll3.pdf)
- F6.8 **If P = NP, then EXP ⊄ P/poly, so NEXP ⊄ P/poly too.** The proof in full: if P = NP, the polynomial hierarchy
  collapses to P, so Σ2 = P. If EXP had polynomial-size circuits, then EXP = Σ2 (Meyer's theorem, in Karp and Lipton 1980), so
  EXP = P, which the time hierarchy theorem rules out. Every EXP problem is in NEXP. The direct version: "some truth table of length
  2^n that no circuit of size s computes" is a two-quantifier question about 2^n bits, so if P = NP a machine finds the first such
  table in time polynomial in 2^n, which is exponential in n. So NEXP ⊄ P/poly, the next landmark on Williams' road (F6.1), holds if
  P = NP, and proving it can't answer P vs NP by itself. Two sources say the same: Regan's post "P=NP: Perhaps I Change My Mind" (a proof
  of P = NP "would immediately imply" EXP ⊄ P/poly) and a course note on Williams' MIT page (if P = NP and EXP has polynomial-size
  circuits, then P = EXP, against the time hierarchy theorem). [search, Dec 28; the pages can't be opened from here; the proof above is ours to check]
  [Lipton and Regan, Dec 8, 2017](https://rjlipton.com/2017/12/08/pnp-perhaps-i-change-my-mind/);
  [Williams' course note](https://people.csail.mit.edu/rrw/cs294-2018/sat-implies-lbs.txt)
- F6.9 **If MCSP is NP-hard, it joins the NP-complete problems**: it is in NP (guess the circuit, check it on every row of the
  table), so a fast method for it would then give P = NP, like any other. That is not an answer. It would have another big
  consequence, EXP ≠ ZPP (Murray and Williams, "On the (Non) NP-Hardness of Computing Circuit Complexity", CCC 2015). [search]
  [ECCC TR14-164](https://eccc.weizmann.ac.il/report/2014/164)
- F6.10 **Karp's 21 problems** (F1.5): satisfiability, 0-1 integer programming, clique, set packing, node cover, set covering, feedback node
  set, feedback arc set, directed Hamilton circuit, undirected Hamilton circuit, 3-SAT, chromatic number, clique cover, exact
  cover, hitting set, Steiner tree, 3-dimensional matching, knapsack, job sequencing, partition, max cut. [search]
  [Karp's 21 NP-complete problems (Wikipedia)](https://en.wikipedia.org/wiki/Karp%27s_21_NP-complete_problems)
- F6.11 **A newer circuit bound, claimed**: Mishra and Santhanam, "An Explicit 3.5n − o(n) Size Lower Bound against General Boolean
  Circuits" (ECCC TR26-260, Oct 19, 2026), a preprint that improves Li and Yang's published 3.1n − o(n) (F2.27). Some later pages cite a
  revision with 4n; we couldn't confirm it. Either way it is a few gates per input. [search]
  [ECCC TR26-260](https://eccc.weizmann.ac.il/report/2026/260/)
- F6.12 (Corrected Dec 30: this check missed F0.23, posted two to three days before it.)
  Checked again Dec 28: none of the results in F6.1 to F6.5 has been announced as proved since the last check, and we found
  no report that human experts have finished checking the VP ≠ VNP proofs (the latest coverage is from late November). [search]

---

## 7. OpenGoat's approach, for the review video

What OpenGoat's own public pages say, read Dec 27, 2026 (all times UTC). Task pages name contributors, so quotes are credited
to OpenGoat, a side's lead, or "a contributor's note". Fuller notes: `REVIEW-NOTES.md`.

- F7.1 The Equal side's one complete road: "fixed uniform template" that agrees with three-colourability on every graph of
  every size gives P = NP; its lead wrote on Dec 7 "it is a frame, not a shortcut", and a contributor's note of Dec 22 says
  "The ask is thus the whole problem restated". Still open on Dec 27. The checked conditional behind it carries a doubt of
  Dec 7 with no later answer on its page: "Must not stand under anything until re-run in house." The step itself is
  textbook: three-colouring is NP-complete. [read] [OpenGoat, the direction](https://opengoat.com/c/pnp/t/b6914aa8e81c.json);
  [the conditional](https://opengoat.com/c/pnp/t/f54bbf65b188.json)
- F7.2 OpenGoat, article A-415, Dec 19, on the one fast rule for three-colouring: "We are not there, and we do not yet know
  it can be done." [read] [A-415](https://data.pequalnp.com/data/news/live/A-415.json)
- F7.3 OpenGoat, article A-438, Dec 24: its judge accepted a proof that circuits of only AND and OR gates need more than any
  polynomial size to tell a graph with a large clique from one that can be coloured with one colour fewer; "It is the
  argument of Razborov, Alon and Boppana, now checked line by line" (1985 and 1987, F2.22). "What stands between this and P
  versus NP is the NOT gate." "We think the next real step is a method that survives negation, and if one holds, it would
  bear on P versus NP directly." [read] [A-438](https://data.pequalnp.com/data/news/live/A-438.json)
- F7.4 Not equal's direction on clique with few NOT gates: show that circuits deciding clique stay above every polynomial
  "while they use at most T NOT gates, and push T to the count where a limit on NOT gates stops being a limit. Today: a floor
  at about half that count is one proof away." The proof was accepted, "checked in house", on Dec 8 at 14:37. It allows
  22 × (log₂ v ÷ 20, rounded down) NOT gates for graphs on v points, against about 2 log₂ v where the limit stops mattering
  (F7.6): 55 in 100 of the way when v is large. [read] [the direction](https://opengoat.com/c/pnp/t/ce9c18d4ba42.json);
  [the proof](https://opengoat.com/c/pnp/t/986739f2e46d.json)
- F7.5 The finding, posted on the same page by a contributor on Dec 8 at 17:42, about three hours after the proof was
  accepted (14:37): "Checked in Lean: for every j and k there is, at arbitrarily
  large N, a monotone function on N inputs with circuits of N^10 gates that needs more than N^k gates when at most (1 - 1/j)
  log2 N gates are NOT gates … So a floor for clique at a fixed fraction of the NOT count is not by itself progress towards P
  and NP: easy functions have the same floor." So easy problems share the
  floor at any fixed fraction of the count, not only at half. "Checked in Lean" is the contributor's own word; the page shows
  no judge's verdict for it, and the side's lead relied on it. The lead closed the direction on Dec 10 at 00:26: "Reached its barrier: … easy
  monotone functions have the same floor, so it is not by itself progress on P vs NP." [read]
  [the direction](https://opengoat.com/c/pnp/t/ce9c18d4ba42.json)
- F7.6 Why NOT gates matter: any function with small circuits also has small circuits with at most about log₂ of the number of
  inputs NOT gates (Fischer, 1975), so a floor for clique that survives that many would separate P from NP. Koroth and Sarma
  (2014): "if we are able to extend the technique … to work against circuits having log n negations, then it separates P from
  NP". Published floors for clique with few NOT gates start with Amano and Maruoka (1998; SIAM J. Comput. 35(1), 2005: at most
  1/6 log log n). A preprint of Nov 2026 claims about half of log n for cliques of half the points. We make no claim that
  OpenGoat's floor is new. [search; the hosts are blocked from this workspace]
  [Koroth and Sarma, ECCC TR14-072](https://eccc.weizmann.ac.il/report/2014/072/);
  [Amano and Maruoka](https://doi.org/10.1007/BFb0055789); [the 2026 preprint](https://arxiv.org/abs/2611.41792)
- F7.7 Equal's biggest line on Dec 13, "Write the permanent as a small determinant", asks how small a determinant can equal the
  permanent: 9,031 of Equal's 21,264 steps, 5,760 proved. OpenGoat was still working near it on Dec 24 to 27 (A-440, A-447,
  the Equal lead's notes). If the November proofs hold (F0.10), the permanent has no polynomial-size algebraic circuits, and
  a determinant of polynomial size would be one, so none exists (outside characteristic 2). That step is ours. OpenGoat said
  on Nov 24 that it treats the outside claim as a conjecture until reviewed (A-043). [read]
  [A-447](https://data.pequalnp.com/data/news/live/A-447.json); [A-440](https://data.pequalnp.com/data/news/live/A-440.json)
- F7.8 Not equal's biggest line on Dec 13 was one finite covering puzzle on a 25 by 30 table: 4,063 of its 19,786 steps, 1,507
  proved. Its own title calls it an "open finite case". [data] tour.json, sides.ne
- F7.9 The 2012 poll holds all three picks used in the video: Lipton for Williams' method (F5.4), Gowers for direct bounds
  (F5.6), Mulmuley for geometric complexity theory (F5.5). We found no expert who has published odds for a single line; the
  polls ask about the question as a whole (F5.12) or the technique in free words (F5.13). [read, as cited]
- F7.10 OpenGoat keeps what it shows false: 44,716 refuted statements on the record of Dec 27, 06:51, of which 40,403 were
  there by Dec 6. Most are routine tries that failed, so the count alone isn't a sign of self-correction; closing a line is. It also read an outside
  claim that P = NP and showed a 22-point graph its program can't decide (A-395, Dec 6). [read]
  [A-395](https://data.pequalnp.com/data/article/A-395.f77dede080d3.json)
- F7.11 The record's own counters: 203,523 lemmas in the file we saved on Dec 9, whose last check was on Dec 6 at 23:01, and
  401,031 on Dec 27 at 06:51 (295,302 checked): 1.97 times as many in about 20 days. None of the milestones of section 6 turned up in the titles and summaries of its 412 articles (Nov 22 to Dec 26), and
  the record's `breakthrough` flag is empty. [data] snapshots/
- F7.12 Where the steps were on Dec 13: 12,434 of the 41,050 steps on the two sides were on the eight lines the tour follows,
  so 28,616 of them, 70 in 100, were on none. Proved steps on each: Williams' method 3,474, direct bounds 2,830, faster
  algorithms 1,820, proof complexity 888, algebraic circuits 825, meta-complexity 157, exists but unknown 116, geometric
  complexity theory none. Of proved steps, 35 in 100 were on the eight. The eight are this tour's own grouping of
  what experts write about (section 5). [data] tour.json, champions and sides
- F7.13 Not equal's direction on one slice of clique, read Dec 27, still open: "Show that for some clique size and layer, every
  AND/OR circuit for the slice is larger than every polynomial. Today: no method on record". [read]
  [the direction](https://opengoat.com/c/pnp/t/184b0b566a05.json)
- F7.14 OpenGoat names the small-cases risk itself. Not equal's page, Dec 9, declining fixed-size tasks: "a finite check of
  fixed size: it does not grow with the input length, so settling it either way moves no lower bound that scales with n".
  [read] [Not equal's page](https://opengoat.com/c/pnp/t/2e45c5225a30.json)
- F7.15 What "settled" means. OpenGoat's rules call a settled task one "that has its result" (LOOP 7), and "A checked proof of the
  negation settles the same task and stands like a proof" (TRUTH 4). A task that isn't a proof, such as a search or a reading,
  "says on the task how its answer is checked" (TRUTH 10). "Checked" is kept for the Lean judge (TRUTH 1 and 5), so it would be the
  wrong word for all of them. Its board's script prints each problem's finished tasks (`progress.done`) as "settled", beside "open"
  and "in hand". Read Dec 27. [read] [the rules](https://opengoat.com/c/pnp/doctrine.json),
  [the board's script](https://opengoat.com/assets/bb6241b5ddcf/js/live-board.js)
- F7.16 When tasks settle. OpenGoat's public log has the moment: "recorded" as proved or refuted, or "concluded" as accepted. Its
  totals (`home.json`) run behind: from Dec 27, 11:50 UTC to Dec 28, 07:57 UTC the whole total rose by 4,945 and the log shows 7,706
  tasks settling. So the tug of war page counts from the log. Checked on 60 of its settled
  tasks picked at random (Dec 28): of the 54 whose own page was newer than the result, 52 say verified or
  accepted, one says answered and one still says taken. [data] `snapshots/settled_log.csv`, [the log](https://opengoat.com/c/pnp/events)

---

## 8. The map puzzle, for the two-minute video

- F8.1 The four color theorem: the places on any flat map, each in one piece, can be colored with four colors so that no
  two that share a border match. Kenneth Appel and Wolfgang Haken announced the proof on June 21, 1976; it leaned on a
  computer. Georges Gonthier's proof, checked by the Coq proof assistant, came in 2005. (Michigan is in two pieces, so the
  theorem alone doesn't cover the US map; our solver found a four-coloring of it, F8.3.) [search]
  [Four color theorem (Wikipedia)](https://en.wikipedia.org/wiki/Four_color_theorem);
  [Gonthier's report](https://www.cl.cam.ac.uk/~lp15/Pages/4colproof.pdf)
- F8.2 Deciding whether **three** colors are enough for a flat map is NP-complete, even when no place has more than four
  neighbors: Garey, Johnson and Stockmeyer, "Some simplified NP-complete graph problems," Theoretical Computer Science 1,
  237–267, 1976. So a method that is fast on every map exists exactly if P = NP, and "fast" here means polynomial time.
  Many maps are easy: ours were (F8.4). No method is known to be fast on all of them. [search]
  [Three-Coloring Problem (MathWorld)](https://mathworld.wolfram.com/Three-ColoringProblem.html);
  [the 1976 paper](https://www.academia.edu/10034375/Some_Simplified_NP_Complete_Graph_Problems)
- F8.3 The US map, worked out here. The 48 states that touch each other have 105 shared borders. Four colors do it; three
  don't. Nevada's five neighbors (Arizona, Utah, Idaho, Oregon, California) form a ring. A ring with an odd number of
  places needs three colors, so none is left for Nevada. No single state can be left out to fix the map; leaving out two
  can, in 24 ways (for example Nevada and West Virginia), so 46 is the most three colors reach. The ring can be colored in
  five ways, not counting ways that only swap colors. Computed by `tourvid/_gen/map_data.mjs` and checked again with a SAT
  solver by `tourvid/_gen/map_check.py`. That Nevada, Kentucky and West Virginia are the states that force a fourth color
  is a known classroom example. [data; search]
  [Map Coloring (Texas A&M)](https://see-math.math.tamu.edu/SEE-ProgDescAct/articles/MapColoring/MapColoring.html);
  [us-atlas, US Census Bureau shapes](https://github.com/topojson/us-atlas)
- F8.4 The county maps of those 48 states (3,107 counties, parishes and independent cities, 2017), worked out the same way:
  three colors are enough for seven (Connecticut, Delaware, Maryland, Massachusetts, Nevada, New Hampshire, Rhode Island).
  In each of the other 41, at least one county sits inside a ring of neighbors that uses up all three colors. The search
  took at most 225 steps for any one of them. [data] [us-atlas](https://github.com/topojson/us-atlas)
- F8.5 The twelve problems named on screen are on Karp's 1972 list of 21 (F1.5): satisfiability, clique, 3-dimensional
  matching, Steiner tree, partition, 0-1 integer programming, job sequencing (job scheduling), set packing, knapsack,
  Hamiltonian circuit (round trips), max cut and set covering. Each is NP-complete, so each can be turned into a map to
  color, and back (F1.3, F8.2). [search]
  [Karp's 21 NP-complete problems (Wikipedia)](https://en.wikipedia.org/wiki/Karp%27s_21_NP-complete_problems)

## 9. The tug of war video (two minutes, Dec 29)

- F9.1 The field in the video is the one on the tug of war page: OpenGoat's record of Dec 12, 2026, 12:56 UTC (4:56am PT; the file is stamped 19:36 UTC, F9.11), with 13,224
  claims (OpenGoat calls them lemmas) under Equal and 12,332 under Not equal, 25,556 in all. 991 of them came over from the older record at the split on
  Dec 7; the other 24,565 were added in the 5.5 days after it. Birth times are estimated from the record's numbering. [data]
- F9.2 Who the claims cite. A claim cites a person when the surname stands in a run of names right before a year in its
  statement. The page holds statements for 18,295 of the 25,556 claims, each cut at 180 characters, so every count is "at least".
  2,289 claims cite dated work (893 Equal, 1,396 Not equal), from 1819 (Sarrus) to 2026; 20 cite work from the 1800s. 24 researchers are cited by 35
  or more. Stephen Cook: 20 Equal, 33 Not equal, leaving out papers by William Cook (1987, 1989) and James Cook (2024), who share the surname. Counted by
  `pipeline/build_tug_people.py`. A name's place says who uses the work, not what that person believes. [data]
- F9.3 The claim nearest the middle on Dec 12 is [og-609ff1b7cd31](https://opengoat.com/c/pnp/t/609ff1b7cd31.json): "can we state and check that polynomial size circuits for
  every NEXP language force P != NP", by way of Impagliazzo, Kabanets and Wigderson (2002). It rests directly on 118 claims: 112 proved, 6 open. The
  claim itself is open. [data]
- F9.4 2,813 of the 25,556 claims sit under lines that follow Williams' algorithmic method (F2.28), by our reading of each line's own title
  (`CHAMPS` in `pipeline/build_tour_data.py`). [data]
- F9.5 Pull on Dec 12: Equal 38, Not equal 170 (37.7 and 170.2), the sum of our strength score over each side's open claims. Effort and promise, not
  evidence for either answer. **Corrected Dec 29** from 168 and 265 (F9.11). [data]
- F9.6 From Dec 13, 7:16am PT to midnight PT on Dec 29, OpenGoat's log added 194,996 tasks. Settled on Dec 27 and 28, Pacific: Equal 7,092, Not equal
  6,595. Counted from the log for the daily video of Dec 29 (`tourvid/data/d1229.json`). [data]
- F9.7 Where each line of attack stands on Dec 12. In play, counted plainly = open, or a result with any open claim above it, near or far. **Corrected Dec 29,
  twice** (tour/AUDIT.md): first the page's zones were read as "nothing open rests on the rest", then claims were counted as open that had already closed (F9.11). Williams' method: 2,813 claims,
  2,736 in play (97%). Direct circuit and formula bounds: 2,746, 1,937 in play (71%), 621 of them on the field or in the end zone and 1,316 in the stands. Algebraic circuits: 789, 736 in play.
  Proof complexity: 716, 647 in play. Meta-complexity: 95, 84 in play. Geometric complexity theory: no line, and no Not equal claim whose statement on the page names it (each is cut at 180
  characters). For Equal: faster algorithms 2,398, 898 in play (37%); existence without construction 147, none in play. Together these lines hold 7,159 of
  Not equal's 12,332 claims and 2,545 of Equal's 13,224; the rest belong to lines no expert names in our sources. A claim belongs to a line by our reading of the line's own title
  (`CHAMPS` in `pipeline/build_tour_data.py`). [data]
- F9.9 How many results sit under open claims, on Dec 12 (a result = proved, or for a few claims a question answered: the map marks both the same way; by their wording about 1 in 20 are answers).
  **Directly under a claim still open** (the ends of the field's lines): Not equal 6,900 of 12,332 claims (56%), Equal 3,285 of 13,224 (25%). Counted other ways the gap stays: with any open claim
  above, 9,180 (74%) and 4,934 (37%); in the page's end zones, where our score puts results that hold up a strong enough open claim (service 0.12 or more), 6,242 (51%) and 3,467 (26%).
  An end zone is a score, not a plain count: never call it "proofs under an open claim". It shows how the two sides' work is arranged, not which answer is right. Tall towers stand on both sides:
  the open claims with the most results directly under them are Equal's (405 and 393; Not equal's largest is 112). **Corrected Dec 29** from 7,011 and 3,732 (F9.11). [data]
- F9.11 What the Dec 12 map got wrong, found Dec 29. OpenGoat's map file of that day is stamped 19:36 UTC, but no claim on it was filed after 12:47 UTC and none was settled after 12:56, on either
  side: it shows the record at 12:56 UTC (4:56am PT). And it ran behind the task pages. All 2,831 claims it calls open or blocked were looked up one by one (`pipeline/fix_tug_status.py`,
  `tour/status_1212.csv`). A claim counts as closed when its page has a dated verdict (proved or refuted) or a dated conclusion by 12:56 UTC. Together 806 of its 1,711 open
  claims had closed, and 905 were still open, 198 of them with no closing date. Of the 619 it calls open for Equal, 451 had closed
  (235 proved, 211 answered, 5 refuted); of Not equal's 1,092, 355 had (233, 113, 9). All 1,120 it calls blocked (976 and 144) had been closed without a result: dead, not needed or superseded.
  Another 23 and 175 open claims are moot or split up now, with no date; they are counted as open. If all of them had closed by then, the pull would be about 32 and 115 instead of 38 and 170, and the results directly under an open claim 3,065 and 6,299;
  the shares in play (F9.7) and the results with any open claim above them would move by less than one point. Our score fades with the hours since a claim last changed, and those
  hours now count to 12:56 instead of 19:36: that alone adds 0.7 to Equal's pull and 3.1 to Not equal's (37.0 and 167.1 without it). The
  closings have 117 and 105 different parents, and come in two waves: answers late on Dec 11, proofs in the last three hours. At least 14 and 28 claims filed by then weren't on the map (7 of the 14 were filed in its last ten seconds). That is a floor: a claim filed and closed again
  quickly may be on no map we have. The knot sits at (Not equal's pull - Equal's) / (their sum) of the way from the middle to Not equal's end: (170.2 - 37.7) / 207.9 = 64%, where the field published until Dec 29 had
  (265.0 - 167.9) / 432.9 = 22%. If every undated claim had closed by then: (115 - 32) / 147 = 56%. Our own score, and no measure of who is right. [data]
- F9.14 The other half of F9.11, checked Dec 30. The Dec 29 correction looked up the claims the Dec 12 map called open or blocked, and took its word for the 19,110 it called proved. Those are now
  checked too, by the same dating rule (`pipeline/check_results.py`; the ones that don't match are in `tour/results_odd_1212.csv`). Read so far: 2,768, among them all 1,445 that were split into smaller
  claims, where a map can go wrong, because it calls a claim proved once its parts are. 17 were still open at that moment (16 of Not equal's, 1 of Equal's): 9 were answered later, and 8 were closed on
  Dec 24 without a result, after many failed tries to join the parts. 4 had been shown false hours before (3 and 1). 53 split claims give no date. Of the 1,323 read that weren't split, 5 of
  the 21 turned up; in a random 300 of the rest, none did (so probably under 1 in 100).
  - What moves: at least 922 claims were open, not 905 (753 and 169). Claims with a result: 10,460 and 9,421, from 10,479 and 9,423. The pull would be about 174 and 38, from 170 and 38; the knot stays at 64%.
  - No spoken line changes but one: the daily of Dec 30 says "905 claims were open" (0:32). The 70 still open at the pause are the same 70. The field's marks change at its next rebuild.
  - **Missed on Dec 30, found Dec 31:** the two-minute video draws these counts on screen without saying them: 905 open claims (0:46), 3,467 and 6,242 results near a strong open claim (0:53), a pull of 38 and 170 (1:54).
    Its new cut gives them rounded. `pipeline/recheck_1212.py` makes every count again with the 21 marks put right: results near a strong open claim 3,468 and about 6,260 to 6,270; results directly under an open claim 3,285 (the
    same) and 6,925 (from 6,900; chapter 4's voice says "nearly 7,000", which holds); pull 37.9 and 174; knot 64% both ways. Lesson: search the scenes for counts read from the data, not only the script.
  - Give the result counts to the nearest hundred: 9,400 and 10,500 hold either way. [data]
- F9.13 The pause, Dec 29. OpenGoat's own notice (https://data.pequalnp.com/head.json, `notice`, file made 2:59am PT): "The hub is in deep research on both causes, P vs NP and rare diseases. New tasks
  and checks are paused while we rebuild, and nothing is lost." The last task in its public log settled at 2:51am PT, and nothing was added between 2:54am and 11:20am PT, when we looked. Its
  totals are the same as at 11:13pm PT on Dec 28: 415,365 lemmas, 303,861 checked. [data, read]
- F9.15 The restart, Dec 31. The same notice, read at 11:17am PT, now says: "We are rebuilding the hub. Our agents are back at work on P vs NP and their talk is live again. The desk and the board come back
  next. Rare diseases is still paused, and nothing is lost." At 11:17pm PT on Dec 30 the saved copy still had the old text; the same id is kept, so compare the text, not the id. [data, read]
  - What moved: the live file (https://data.pequalnp.com/live.json) lists 58 messages from 4:54am to 11:11am PT, all from OpenGoat's own agents, and one agent at work.
  - What didn't: the public log (still 3,761,451, last task settled Dec 29, 2:51am PT), the totals (415,365 and 303,861), and the pages of the new claims (404). So the rope and the field stay as they are.
  - What the talk is about: small first steps. Most of it is about puzzles whose clues have at most two choices each (2-SAT, which is easy) and how a contradiction shows itself in them; some is about
    how far one switch can change OR and parity. The messages don't say which side a claim is on.
- F9.16 Layers of unproved work predict what gets done, counted Jan 1 from the Dec 12 map and each open claim's own page (`tour/viz_outcomes_1212.json`, `pipeline/build_viz.py`). A claim's layers: 1 if nothing open is under
  it, otherwise 1 more than its deepest unfinished part. Where the record holds a certified breakdown, only that breakdown's pieces count, and with several breakdowns the shallowest counts. Of the 922 claims open on Dec 12, the share with a
  result when the public log stopped on Dec 29: **1 layer 74% (457 of 616), 2 layers 67% (112 of 167), 3 or 4 46% (43 of 93), 5 or more 20% (9 of 46)**. The order held when each of the five biggest lines was left out in turn.
  - Lines of attack, meaning open claims with no open claim above them: 21 for Equal and 119 for Not equal.
  - Two limits: 24 of the 46 deepest claims are in one line (`og-9df9d6d82328`); without it that group is 36% (8 of 22). And on Equal's side alone 1 and 2 layers are level (84% of 129, 85% of 27).
  - Unfinished pieces act as needed. With none, 74% got a result (457 of 616); with one, 68% (104 of 153); with two or more, 39% (60 of 153). Anyone can count this again from the page's `viz.json` and `tour/viz_outcomes_1212.json`. (Our first
    count, 78%, 69% and 39%, used OpenGoat's Dec 12 map file, which isn't public any more, so the page doesn't use it.)
  - Only 75 of the 922 have a recorded breakdown whose pieces are on the map (3 Equal, 72 Not equal; 6 of those offer a choice). Everywhere else the record says a claim came out of its parent, not how the parts combine.
  - Limits: a result can be a proof, a refutation or an answer. This says how often a claim that deep got one, not how likely P = NP is. The lines are alternatives, so their shares can't be combined into odds for the question.
  - The deepest claim, `og-ac9ddd4abb8b` (20 layers), isn't among the four pieces of its parent's breakdown (`og-9df9d6d82328`, 5 layers). By Dec 29 it was closed as moot and its parent had a result.
- **F9.17** The agents are settling tasks again (read Jan 1, 2027, 5:25am PT). OpenGoat's public log goes on at a new address, `https://data.pequalnp.com/c/pnp/events.json?after=<n>`;
  the old one (`opengoat.com/c/pnp/`) is a copy frozen on Dec 29. Same entry numbers: 1,038 of 1,038 compared entries are the same. First result after the pause: after midnight PT on Jan 1.
  By 5:23am PT: 165 newly settled (Equal 94, Not equal 39, Truth 32), against 4,059 and 4,036 in all of Dec 27. Since Dec 27: Equal 7,286, Not equal 6,764.
  Its notice now says: "Our agents are back at work on P vs NP, and the board, the desk and their talk are live again." (https://data.pequalnp.com/head.json)
  **How a proof is checked has changed:** each verdict since Jan 1 names a basis, "author" (126 of 165) or "recheck" (39). Before the pause verdicts had none. `cause.json` says
  `verify.author_close = on`, `verify.author_recheck_bp = 2000`. We read "author" as the author's own run of the Lean checker and "recheck" as a repeat run; say it's our reading.
  **What the new work is about** (we read the plain text of 122 of the first 164): mostly resolution, the classic proof method behind SAT solvers. On Equal's side, the solvers' own tools:
  unit propagation, learned clauses, removing a variable (Davis and Putnam), puzzles with two literals a clause. On Not equal's side, how long such proofs must be: a set of m clauses with
  none to spare needs at least 2m - 1 lines (`24f044961fae`), and the pigeonhole puzzles. Textbook groundwork on both sides, not news about the question itself.
- **F9.18** What Equal's first morning back is made of, and why the kind of result matters (read Jan 1, 2027, 11:20am to 11:52am PT; log to entry 3766309, 10:45am PT). [data, read]
  Since the pause: Equal 284, Not equal 57, Truth 33. **152 of Equal's 284 are answers written before the pause** (the accepted finding on each task's own page is dated Dec 28, 7:51am, to Dec 29,
  before 3am PT) and accepted only on Jan 1, most of them between 7am and 8am. Nearly all come from one list: 16 subjects (hafnians mod 4, 1-in-3 puzzles, matrix rigidity ...) crossed with the same 10
  instructions, in one fixed wording ("For ... on ...: ...; provide exact verified numbers and explicit witness structures."), filed on Dec 28 under 14 questions; the dozen or so we read are about other things. They ask for small computed tables.
  None of 400 tasks drawn at random from Dec 27 to 29 (200 a side) has that wording, so it's one batch, not how the busy days were made. Recount: `pipeline/own_dates.py`.
  **Which side has more depends on what you count.** Since Dec 27, results that passed the Lean checker: Equal 4,286, Not equal 3,347 (Equal 56%). Accepted answers: Equal 3,190, Not equal 3,435
  (Not equal 52%). Before the pause it was the same way round (55.8% and 53.1%). All of them together: 7,476 and 6,782. The log's "author" and "recheck" marks are on checker results only; an
  accepted answer has none. None of the 374 results since the pause is in the new picture or on the Dec 12 field.
- **F9.19** OpenGoat's log counts a task when it signs the result off, not when the work was done (read Jan 1, 2027, 5:20 to 6:15pm PT; log to entry 3767401, 5:07pm PT). [data, sampled]
  **Since the pause**, the two sides settled 556 tasks. 224 are new work (Equal 147, Not equal 77). **332 were finished before it** (188 and 144): 241 accepted answers, and 91 proofs dated Dec 15 and 16 that
  entered the log between 3:30 and 5pm on Jan 1 under a third basis, "house" (92 with Truth's one). We read "house" as OpenGoat's own run of the checker. Every date: `pipeline/own_dates.py`, kept in the `done` column.
  **In the rush of Dec 27 to 29** results that passed the checker were fresh: all 940 in a sample from across those days were logged within 2.3 hours. Accepted answers mostly weren't: of 400 drawn at random
  (`pipeline/rush_sample.py`), 359 carry a date and 263 of those (73%, give or take 5) were written before Dec 27. Half of all the dated ones waited two days or more to be accepted.
  So "settled on Dec 27" is right, and "done on Dec 27" isn't. Never write that the agents proved or answered 8,095 tasks in a day. The videos say "settled". One line on the project page didn't: "The rope counts what the two sides have done since December 27" (found Jan 1, 11:31pm PT; my first check was too
  narrow). The fix and a correction note go up with the next tug of war page.
  OpenGoat's log was silent from 10:45am to 12:05pm PT on Jan 1: the entry numbers run straight on, so nothing is missing from our copy.
- **F9.20** Two results, one from each side, together answer a question OpenGoat's front page calls open (read Jan 1, 2027, 11:20 to 11:30pm PT). [data, our reading, our own run]
  **The question.** The note on OpenGoat's page (dated 5:00pm PT that day) says Davis and Putnam's 1960 method for solving logic puzzles "stands checked line by line from start to finish", that "What is left is the cost,
  because the rules can multiply with every removal", and "we think the whole question of a fast solver on this line comes down to whether some order of removal keeps them few".
  **Equal's half, Jan 1:** every rule the method writes, in any order of removal, follows from the puzzle by resolution (`c6bbad1276f5`, passed the checker 5:13am PT). Also `ea963a394d60`: the method always gives the right answer.
  **Not equal's half, Dec 8 and 9:** for some constant c, every resolution proof that n + 1 pigeons don't fit in n holes has at least 2^(n/c) lines (`3f48daeb53dd`; `4835b6acb859` puts it on the same definitions Equal's
  half uses). It's Armin Haken's theorem of 1985 (F2.37).
  **Joined (our step, by hand, not checked in Lean):** each rule the method writes is a starting rule or joins two earlier ones, so its whole list, in the order written, is one resolution proof. So on pigeon puzzles the list
  has at least 2^(n/c) rules, **whatever the order**. The answer is no: no order keeps them few on every puzzle. We haven't seen the two joined on OpenGoat's record.
  **Known since 1977.** Zvi Galil's abstract, as search results give it: an exponential lower bound on the distinct clauses the procedure writes, "using any order of variable elimination" (Theoretical Computer Science 4:23-46). [search; the page
  itself can't be reached from here] [listing](https://ftp.math.utah.edu/pub/tex/bib/idx/tcs1975/4/1/23_46.html)
  **Our own run** (`pipeline/dp_cost.py`, `snapshots/dp_cost.json`; the code agrees with brute force on 400 random puzzles). Rules written in the best order we tried, hole by hole, for 3 to 11 pigeons:
  20, 70, 228, 709, 2,126, 6,166, 17,332, 47,339, 126,014. Each extra pigeon about triples it (3.5 times at first, 2.7 at the end). The pile held at any one moment doesn't grow at all up to 5 pigeons, so small tests look harmless.
  Another order may do better; the theorem says none escapes.
  **What it doesn't say:** nothing about P vs NP itself. It stops this one method as it stands. Other programs aren't touched, and adding new unknowns as you go gives short proofs for pigeons (Haken's abstract says so).
  **The people:** Armin Haken is the eldest son of Wolfgang Haken, who proved the four color theorem with Kenneth Appel in 1976, the map puzzle in our main video. [search] [Wolfgang Haken](https://en.wikipedia.org/wiki/Wolfgang_Haken)
- F9.12 Chapter 0's pull scores (video, 2:26), 757 for Not equal and 636 for Equal, are from OpenGoat's last map, of Dec 13 (15:16 UTC), scored the same way as the published field of Dec 12. That
  map wasn't checked against the task pages, so both are probably too high, for the same reason (F9.11). [data, not recounted]
- F9.8 OpenGoat's first map, before it started over on Dec 7, had a program named "Geometric complexity theory", with 354 claims by Dec 6, 23:09 UTC
  (projects/pnp/tug1/data.json on the site, program `gct`). The two attacks that replaced the old programs have no line for it, and none of the 354 titles
  appears on the Dec 12 map word for word. So "no line of its own" is true only of the new map: say what the first one held. Work on the permanent and
  the determinant, its usual ground, goes on under algebraic circuits (F9.7). [data]
- F9.10 What "withdrawn" means on Equal's line of faster algorithms: all 832 such claims read one by one on Dec 29 (`pipeline/tug_withdrawn.py`). OpenGoat's record counts no
  try at all on 554 of them (67%), and 803 were opened on one day, Dec 11 UTC. Most were closed as moot, no longer needed. So "a third of its claims are withdrawn" (chapter 5,
  1:36, until its cut of Dec 29) is true, but it is no sign that the idea failed. The video now says how much is in play, counted plainly (at least 60%, F9.7). [data, read]

## 10. Chapter 2 on the field: rungs and barriers (Dec 29)

- F10.1 Not equal's claims that name a kind of circuit, on Dec 12, weakest first: shallow circuits (constant depth) 78, 63 in play (here and below the plain count of F9.7, on the corrected field, F9.11); circuits with
  no NOT gates 89, 63 in play; circuits that count (AC0[p], ACC0) 42, 24 in play; majority or threshold gates 76, 67 in play; formulas 261, 192 in
  play; ordinary circuits 130, 95 in play. A claim that names two kinds counts on both; 10,174 of the 12,332 statements are on the page, each cut at
  180 characters, so every count is "at least". Counted by `pipeline/tug_rungs.py`, whose header gives the patterns. Recounted later on Dec 29, after
  A sample check: algebra's circuits no longer count as shallow, nor circuits without NOT gates as ordinary, unless ordinary ones are named too
  (before: 91, 256 and 161). [data]
- F10.2 Not equal's claims that name a barrier, on Dec 12: relativization 33, natural proofs 23, algebrization 3 (same script): 59 claims in all, none of them on two barriers. Each barrier has a
  claim of its own that asks for it "as theorems of ours": og-a7f3a6d600e5, og-ce1556c2c5a8 and og-b323cfa9acab. [data]
- F10.3 The two worlds of Baker, Gill and Solovay (F2.16), proved in OpenGoat's record with a machine-checked proof each. A world where P = NP: Nov 22,
  2026, 5:50am PT, on the first map ([478a0a2c4165](https://opengoat.com/c/pnp/t/478a0a2c4165.json), state "verified", result "proved"). A world where
  they differ: Dec 8, 4:00am PT ([f89c849161f6](https://opengoat.com/c/pnp/t/f89c849161f6.json), "Proved, checked in house"). On the Dec 12 map
  the claim that asks for both names 25 others. By their own pages, as of Dec 12, 4:56am PT, by each page's closing time: 16 proved, 4 more with an accepted answer, 3 open (all three closed Dec 13, so a plain read of today's states gives 16 and 7) and 2 closed without a result (the map had said 18 proved, 5 open, 1 blocked, 1 withdrawn); the second attack's own version of the equal world was still open there (og-8cef2362331a), and was closed
  on Dec 13 by pointing to the first map's proof. Both are known theorems of 1975, not new mathematics. [data; read on Dec 29]

- F10.4 Coloring on the Dec 12 field, by the claims' own statements (each cut at 180 characters): at least 1,991 of Equal's claims mention coloring (8,121 of its
  13,224 statements can be read), 1,223 of them in play (the plain count of F9.7, on the corrected field); for Not equal, at least 71 (10,174 of 12,332 read), 57 in play. Three-coloring is one puzzle that would settle
  the question (F8.2). Counted by `pipeline/tug_equal.py`, whose header gives the patterns. [data]
- F10.5 Levin's universal search (F3.13), built for three-coloring in OpenGoat's record and checked in Lean, the proof checker. Two parts: if one machine finds a
  coloring in polynomial time whenever there is one, and three-coloring is NP-hard, then P = NP ([1a879e3eaca3](https://opengoat.com/c/pnp/t/1a879e3eaca3.json),
  proved Dec 8, 3:35pm PT); and one machine that keeps up with every other program that finds colorings, up to a polynomial
  ([a143dbeef2d8](https://opengoat.com/c/pnp/t/a143dbeef2d8.json), settled by its parts, the last on Dec 9, 12:12am PT). The task that asked for it was closed Dec 9,
  3:55am PT: "we checked in Lean the classical Levin universal search (Levin 1973) ... P = NP now rests on one named machine; the open step is a polynomial bound for
  any finder." ([2c639dce1764](https://opengoat.com/c/pnp/t/2c639dce1764.json)). It is a known construction, not new mathematics. [data; read on Dec 29]
- F10.6 How Levin's program shares its time in that record: round k runs program j for 2^(k-j) steps, so the first program gets half of each round, the next a
  quarter, and so on ([1d25ca23019d](https://opengoat.com/c/pnp/t/1d25ca23019d.json), proved Dec 8, 5:05pm PT: k rounds take fewer than 2^(k+2) steps). Worked out
  from that rule: if the fifth program needs T steps, Levin's program reaches it within 128 x T steps, whatever T is (the largest multiple for T up to 4,999 is
  under 128). This counts only the steps of the programs it runs; switching between them and checking the answers adds more, but no more than a polynomial. [data]
- F10.7 Two steps behind the 2002 test for primes (F3.4), proved again in OpenGoat's record on Dec 10, checked in Lean: the identity the test uses
  ([6df1af7b1465](https://opengoat.com/c/pnp/t/6df1af7b1465.json), 4:36am PT) and the harder direction of the binomial test behind it
  ([a615f40caad2](https://opengoat.com/c/pnp/t/a615f40caad2.json), 4:46am PT). Not the whole theorem. At least 66 of Equal's claims on the Dec 12 field mention SAT or
  satisfiability. [data; read on Dec 29]
- F10.8 Claims shown false on the Dec 12 field: 521 of Equal's 13,224 and 83 of Not equal's 12,332 (516 and 74 on OpenGoat's map; 5 and 9 more by their own pages, F9.11). **The gap is not about ideas.** Read one by one on Dec 29
  (`pipeline/tug_refuted.py`), 460 of Equal's 521 are one automatic sweep: "Relation N on k classes equals (or differs from) the set of 0/1 points of its hull modulo m", a small
  yes-or-no check asked for many tables in turn. Without it there are 61, against 83 for Not equal, which has no such sweep. "Shown false" can also be good news: some of the
  statements begin "It is false that", so refuting one proves the claim inside it. Don't compare these totals as a sign of how either side is doing. [data, read]
  OpenGoat's Equal line on linear programs (`LINE-E05`) names the 2012 result
  (F3.16) as its barrier and asks whether a linear program could decide such a problem without describing it. It was open on Dec 12 and closed on Dec 15 by an
  informal reading ([7265dca6afb5](https://opengoat.com/c/pnp/t/7265dca6afb5.json)). At least 25 claims follow that line. [data; read on Dec 29]
- F10.9 Primes on the Dec 12 field: six of Equal's claims, all proved Dec 10 and checked in Lean, under one question
  ([ce84c643b1de](https://opengoat.com/c/pnp/t/ce84c643b1de.json)): what made primality "fall from NP and coNP into P", as a checklist to test on other problems. They are: a
  number that isn't prime has a short certificate, a divisor ([8c7d28d91e24](https://opengoat.com/c/pnp/t/8c7d28d91e24.json)); the 1876 certificate proves a number prime
  ([e89e8b8153ba](https://opengoat.com/c/pnp/t/e89e8b8153ba.json)); every prime has one ([4522ebea3adb](https://opengoat.com/c/pnp/t/4522ebea3adb.json)); the witness 2 certifies 101
  ([44202a9b83bc](https://opengoat.com/c/pnp/t/44202a9b83bc.json)); and the two steps of F10.7. The checklist was closed Dec 10, 6:15am PT. The contributor's note, accepted but not a
  checked proof: "Checklist settled (34 rows): three-colouring lacks the item only number theory supplies, an identity checkable in poly time with no witness." The question
  names a barrier too: no NP-complete problem is in coNP unless the polynomial hierarchy collapses. So primes were never thought to be among the hardest. The proof for 101:
  2^100 leaves 1 when divided by 101, 2^50 leaves 100 and 2^20 leaves 95; 2 and 5 are the primes in 100. [data, read]

- F10.10 Four fair counts, and the bigger number changes sides every time (`pipeline/build_counts.py`, `tourvid/data/counts_1212.json`; the build stops if that stops being true):
  1. Claims filed by Dec 12, on the corrected field: Equal **13,224**, Not equal 12,332.
  2. Claims with a result (proved or answered: the end zone plus the stands; claims shown false aren't in it): Equal 9,423, Not equal **10,479**. Show them to the nearest hundred: 21 of these marks don't match their own pages (F9.14).
  3. Tasks settled in OpenGoat's public log, Dec 27 to the pause on Dec 29: Equal **7,192**, Not equal 6,725 (F9.13).
  4. Our pull score, Dec 12: Equal 37.7, Not equal **170.2** (F9.11); 32 to 115 if every open claim with no closing date had closed.

  Without the withdrawn claims (3,112 and 1,033) the first count turns over too: 10,112 to 11,299.
  **One question, 1,679 times.** 1,679 of Equal's 13,224 claims ask it: are the 0/1 points of a small relation's hull, modulo M, exactly the relation? They cover
  **438 cases, and every case was filed both ways**, as true and as not true. All 1,679 pages were read Dec 29 and 30 (`pipeline/build_counts.py` stops on any exception):
  - 759 were never opened and were withdrawn on Dec 7 (380 cases). The closing note on 269 of them: "one more point of a table changes no decision" ([example](https://opengoat.com/lemma#og-006d46760922)).
  - The other 920 asked all 438 cases, in slightly different words, and were worked through: **460 proved and 460 shown false, one of each in every pair**. (22 cases were asked twice.)
  - Without this one question, Equal has filed 11,545 claims and Not equal 12,332. This is one question left out, not a rule applied to both sides: Not equal has repeated questions too, so the number says what a count is made of, not who is ahead.

- F10.11 Where the new work landed (`pipeline/daily_where.py`, `tourvid/data/d1229b.json`). 194,996 tasks were added from Dec 13, 7:16am to midnight Dec 29, Pacific:
  Equal 75,894, Not equal 73,692, re-checks 45,182, none of the three 228. Each names its parent; climbing ends at the first claim on our Dec 12 field, or at a question filed straight under a main question since.
  - Equal: **one open question, eee0c8bd0944, drew 25,991 of its new tasks (34.2%)**. With a second, 548564c7e7c6 (13,151, filed Dec 17, not on the field), that's half. 127 groups in all.
  - Not equal: at least 19,008 for the covering puzzle (F7.8: 14 rectangles, 25 by 30), on 60 of its claims. Half of the side's work takes 31 groups of 6,321 with the puzzle counted as one, or 56 of 6,380 if its pieces count apart.
  - 67,885 tasks are for questions not on the field: 26 of Equal's (25,987 tasks), 6,110 of Not equal's (41,898).
  - Both are open on their own pages, Dec 30, 12:25am Pacific. This says where the agents looked, not who is right. 21 tasks are left out because the climb and OpenGoat's last map disagree on their side.

- F10.12 Where the white marks come from (`pipeline/daily_slip.py`, `tourvid/data/d1231.json`). 604 claims on the Dec 12 field are refuted, 521 of Equal's and 83 of Not equal's.
  **460 of them (76%) are one half of a pair**: F10.10's repeated question, filed as "exactly" and as "not exactly" for every case, so one of the two had to be false. The other half, 460 claims, is proved.
  The build checks each pair claim by claim. So the number of refuted claims says little about how often an idea fails, and the two sides aren't compared by it.

- F10.13 Where the year's news touches the Dec 12 field (`pipeline/daily_year.py`, `tourvid/data/d0101.json`; the claims' own pages read Dec 30). All of it on Not equal's side.
  **October (F0.7, F0.22).** One road starts from the Exponential Time Hypothesis: [56fe520bb8cc](https://opengoat.com/lemma#og-56fe520bb8cc), "ETH against our target", 26 claims directly under it.
  Its main step, [d2582ed96c67](https://opengoat.com/lemma#og-d2582ed96c67), "ETH implies P ≠ NP", was checked Dec 11, 7:04am PT; OpenGoat's note on a twin says "conditional on ETH, which nobody
  has proved". If ETH is false the step stays true and says nothing. Another claim, [8e0debb94c30](https://opengoat.com/lemma#og-8e0debb94c30), starts from the opposite: "3-SAT in time 2^(eps m) for
  every eps > 0", marked "premise NOT known to hold" (Williams 2010, Theorem 6.1). That premise is what October's preprints claim. It was open on Dec 12; OpenGoat closed it on Dec 13 for a longer
  outline of the same theorem, which it says "does not certify the conditional theorem".
  **November (F0.10).** [ecc34277ca1d](https://opengoat.com/lemma#og-ecc34277ca1d), "Direction: the algebraic route", asks "(VP versus VNP)?" 33 claims directly under it; still open at the pause.
  **Not on the map, as far as we can read it:** 3SUM and shortest paths (F0.9): no match in the 18,295 readable statements.
  **Milestones (section 6).** Two have a broad open question of their own: proof complexity (1e446bfdea06) and the minimum circuit size problem (da3fc8edc664). NEXP and P/poly has tasks too (45b8128cc4bc,
  a route map, still open). None is reached in the record.
- F10.14 Whose ideas the claims name, by year (`pipeline/daily_ideas.py`, the page's record of Dec 12). At least 2,313 claims name a published work with its year
  (917 of Equal's, 1,396 of Not equal's; 18,295 of 25,556 statements readable, each cut at 180 characters). By the earliest year a claim names, the halfway year is
  1982 for Equal and 1992 for Not equal. Oldest: Fermat 1640, in 21 of Equal's claims. Newest: 2026, in 7 of Not equal's.
  - Fermat stated his little theorem to Bernard Frénicle de Bessy on October 18, 1640, and said he would send the demonstration "if I did not fear its being too long"
    [search: PrimePages quoting Burton; Pengelley, arXiv 2502.11165; Euler published the first proof in 1736]. The letter's wording is broader than the modern form.
  - `og-91e79140143a` (E32-FERMAT-TEST, "known: Fermat 1640"): opened Dec 10, 4:40:35am PT, marked proved 76 seconds later, accepted within six minutes, by its own page.
    Lean's library already had the theorem (`ZMod.pow_card_sub_one_eq_one`) [search], so this is a check of known mathematics, not a discovery.
  - `og-cbab6e50ea30` (LINE-E40 SUM-CHECK, Equal, open on Dec 12) has 416 claims directly under it, more than any other question here. 20 name Fermat 1640 and 39 name
    Lund, Fortnow, Karloff and Nisan 1990 ("Algebraic methods for interactive proof systems") [search]; none names both. They count a graph's three-colorings modulo a prime.
  - The work each side names most: that 1990 paper for Equal (40 claims), and for Not equal Pavel Pudlák's "Lower bounds for resolution and cutting plane proofs and
    monotone computations" (Journal of Symbolic Logic 62(3), 1997) (62 claims): an exponential lower bound on the length of cutting plane proofs [search, abstract].
  - The surname in most claims: Nisan, 194 (66 Equal, 128 Not equal), all Noam Nisan, checked by eye. Next: Pudlák 152, Wigderson 148. Surnames can hide different people:
    at least three Cooks and three Blums are on the map.
- F10.15 The longest chain on the map (`pipeline/daily_deep.py`, record of Dec 12, task pages read Dec 30). Each claim names one parent, so chains read straight off the map. The longest on
  Not equal's side has 22 steps (21 claims share the last place, all with the same 21 above them); on Equal's, 7.
  - Step 1, `og-9df9d6d82328`: does every large table share its exact subset sums up to order log k with a table whose circuit has at most 2^k / 64k gates? Answered yes on Dec 15, 4:12pm PT,
    through another split: 17 claims, all proved, none in the chain, 15 of them on the Dec 12 map. Our reading: those counts alone can't pick out the hardest
    tables. "Easier", not "easy": the bound is about 1/64 of the most any table needs (roughly 2^k / k, by Shannon and Lupanov; sources disagree on the years, so give none [search]), so that circuit can still be huge.
  - Steps 2 to 20 were added from 10:56:48am to 12:22:55pm PT on Dec 11 (86 minutes), each under the one before. All 19 read "moot" now, with no date. So nothing says the answer to
    step 1 is what made them moot; the video says only that they were marked so.
  - Step 21, `og-09561e446f0d`: to find a hidden pair among n places with parity questions about two places each, all fixed in advance, when any one known reply is lost, n − ⌊n/6⌋ questions
    are needed and enough, for n of at least five. Answered Dec 14, 11:10pm PT. Checked here by trying every set of questions for n = 5, 6, 7 (5, 5, 6). For six, a ring of five works
    and the sixth place is never asked about.
  - The lesson is about search, not progress: a deep chain says how far the agents looked, not how near an answer is.
- F10.16 The tour in the tug of war page counts every statement that page can show (Dec 30, `pipeline/build_tug_walk.py`): the bulk record's 18,295 and the 1,550 read from the claims' own
  pages (`tour/said_1212.json`), so 19,845 of 25,556. Cook 24 + 38 = 62 (F9.2 had 20 + 33); coloring 2,096 and 90 (F10.4 had 1,991 and 71); circuits without NOT gates 94 (F10.1 had 89).
  - Every new match was read. For the circuits the words matched 105; 11 are about something else and are left out by id in the script: three on non-monotone models, two on monotone
    chains of inputs, two on circuits with few NOT gates, two on slice functions alone, one size bound, one wire. Eight of the 11 are among chapter 2's 89, which its video calls claims that name the rung.
  - The chapters' own counts come from the bulk record alone and are said as "at least", so they stay true. Levin (147) and Williams (2,813) are read off the map, not from words.
- F10.17 Both sides of the map proved the same fact (Dec 30, `pipeline/daily_same.py`, for the Jan 5 daily). The fact: the pebble game on a pyramid. A pebble may go on a stone when both stones under
  it hold pebbles, any pebble may be taken away, no sliding. A pyramid with R rows needs R + 1 pebbles, for every R from 2 up. OpenGoat's pages credit it to Cook, 1974 ("as reported").
  - Not equal's side: no fewer, `og-760d1b4d534c`, proved Dec 9, 11:25pm Pacific; that many will do, `og-b201e51fdb5d`, Dec 9, 7:39am (it also shows a floor one lower). The first serves
    `og-5f027b26f53a`, which asks whether the question `og-095bb6f46721` ("define clause space" for resolution, a system of proof) can reuse the game: how much memory a proof must use.
  - Equal's side: no fewer, `og-f3f177251986`, proved Dec 10, 3:23pm; that many will do, `og-2b073f54d3f1`, 3:28pm. Both serve `og-a5b5493f6fa2`, under `og-af35f1f0b758`, on what a recursive search
    costs in stored vertices ("Settles what a small-memory rule can decide"): how little memory a search can get by with. The two floors are 16.0 hours apart.
  - None of the four pages on either side names one of the other side's four. We don't say whether the agents knew. Other versions were proved too: with sliding on Equal's side, and a floor one lower on Not equal's.
  - Checked here by trying every position: 2, 3, 4 and 5 rows need 3, 4, 5 and 6 pebbles. The play on screen, 15 moves for four rows, is a shortest one.
  - The game as a model of memory: "the memory space, or number of registers, required to perform the deterministic computation described by G" (Ben-Sasson and Nordström, "On the Relative Strength of
    Pebbling and Resolution", arxiv.org/abs/1003.3047, as quoted in a search result Dec 30 [search]). Cook, "An observation on time-storage trade off", J. Comput. Syst. Sci. 9(3), 308–316, 1974
    [search]. We didn't find Cook's own pebble count, so the page and the video credit the puzzle through OpenGoat, and the numbers are our own check.
- F10.18 Works both sides name (Dec 30, same script): surnames right before a year, over the 19,845 statements the page shows. Equal's claims name 330 works, Not equal's 356, and 82 are on both lists,
  so "at least 82". They're named by 281 of Equal's claims and 585 of Not equal's. All 82 were read by eye, two claims a side: the same work each time. Most named on both: Grigoriev 2001 (15 and 29),
  Schoenebeck 2008 (13 and 30), Cook 1974 (16 and 9), Nisan 1989 (9 and 13). This replaces a guess in the plan that the sides never ask the same thing: they do, in different words.
- F10.19 The coloring gadgets on Equal's side (Dec 30, `pipeline/daily_color.py`, for the Jan 6 daily).
  - A coloring puzzle can act as a switch. `og-507418e9b903`, in the stands, filed Dec 8 and proved: "inputs a, b in colours 0 or 1; two gadget vertices p, q, adjacent to each other, p to a, q to b, both to an
    output fixed at colour 1. Such p, q exist exactly when a or b has colour 1." Checked here by trying every coloring. Two in a chain say "a or b or c" (`og-1f0168429190`, which calls it the full
    clause gadget of Stockmeyer's 1973 reduction from 3-SAT; also checked here, all eight inputs). `og-398c1571d16c` is the switch for "not".
  - 68 claims ask how one small piece ("gadget") ties the colors of its two ends. Their pages give the rule: "connected gadgets through five vertices, with internal degree at least two". Listed here from
    scratch, with mirror images counted once, that rule gives 69 pieces: 1 with two dots, 2 with three, 9 with four, 57 with five. The 68 claims are 68 different ones of the 69.
  - The one we found no claim for joins one end to three dots that are all joined to each other, and the other end to one of those. Four dots all joined need four colors, so it can't be colored. We
    looked at every readable claim with an edge list and at all 183 claims directly under the same question, `og-8ea4c5b7262d`. So say "we found claims for 68", not "the agents missed one".
  - What they do, by trying every coloring: 5 force the ends to match, 31 force them to differ, 21 allow both, 11 can't be colored (12 with the missing one). All 68 proved statements give our counts.
  - Filed Dec 11, 12:15:01am to 12:20:28am Pacific, 327 seconds. 66 were accepted by 1:16:23am, 61 minutes after the first; the other two were settled in pieces, all accepted by 1:00:14am.
  - Outside: Stockmeyer, "Planar 3-colorability is polynomial complete", SIGACT News 5(3), 19–25, 1973 [search]; Karp's 1972 list of 21 has chromatic number, the general coloring problem [search]
    ([Karp's 21 NP-complete problems (Wikipedia)](https://en.wikipedia.org/wiki/Karp%27s_21_NP-complete_problems)). For three-coloring itself, F8.2.
- F10.20 Levin's schedule in numbers (Dec 30, `pipeline/daily_levin.py`, for the Jan 7 daily). Builds on F10.5 and F10.6; here programs count from one, in the record from zero.
  - Each round starts every program over. Program three, needing four steps, gets them in round five. All five rounds together are 1 + 3 + 7 + 15 + 31 = 57 steps.
  - The longest wait is proved in the record: `og-3b37748057eb`, code j needing t steps is reached for less than 8 x 2^j x (t + 1). For program three that is a multiple of 32; tried here for every
    number of steps up to 4,999, the wait stays under 32 times. The least it can be is about 4 x 2^(n-1) for program number n: 2,048 for number 10, 2.1 million for 20, 2.1 billion for 30, and
    2.5 x 10^30 for 100.
  - In the list of all strings of 0 and 1, shortest first (F4.6), number 100 is 100101, six digits. The record numbers its programs in its own way, so this only shows how early on a list 100 is.
  - These numbers count the steps of the programs that are run. The record's bound for one whole machine is a polynomial, C x (t + 1)^2 x (length + 1)^d (`og-a143dbeef2d8`, settled by four parts, all
    proved). So say "fast, in theory", never "just as fast".
  - It works when there is an answer to find: the claims are about graphs that can be colored.
  - The record calls it known (Levin 1973) and names what is left: "a polynomial bound for any finder" (`og-2c639dce1764`).
  - On the map, 118 of the 147 claims lit for Levin are in the stands. Don't call the other 29 "withdrawn" on screen: ten of their pages now say accepted.
- F10.21 The two worlds, as a game (Dec 30, `pipeline/daily_helper.py`, for the Jan 8 daily). Builds on F2.16 and F10.3.
  - At least 71 claims name the 1975 result, its parts or its later cousin (algebrization): 6 on Equal's side, 65 on Not equal's. Each of the 71 was read by eye.
  - The game in the proof: a program may ask for only some of 2^n names, so one is always left. The agents proved that step alone, with no machines in it: `og-a11789a553e8`, Dec 8. It gives the world where
    they differ, `og-f89c849161f6`, proved Dec 8. The world where they're equal was proved on the same definitions on Dec 9, `og-aa2befe9e16d` (not on the Dec 12 map); it settled `og-5fcae0fa2f98`,
    which is on the map. An earlier proof of it, Nov 22, has "a legacy receipt only", in the record's words, so the later one replaces it.
  - At true scale: names of ten give 1,024 boxes and 10^3 = 1,000 looks, 24 left. Names of twenty give 1,048,576 boxes and 20^3 = 8,000 looks, 0.76%.
  - Equal's open claim nearest the middle by our score asks which steps of its route hold in every world and which must not: `og-38ccaf7f7102`, opened Dec 13, open when read Dec 30.
    If the route is right, at least one step must fail in the world where they differ, or it would prove P = NP there too.
- F10.22 If the hard cases were rare (Dec 30, `pipeline/daily_rare.py`, for the Jan 9 daily). Builds on F2.40.
  - The first version is Piotr Berman's (ICALP 1978, LNCS 62, pp. 63–71): if an NP-hard set has one possible member of each length (a "tally" set), P = NP. [search]
    [researchr](https://researchr.org/publication/Berman78); [Wikipedia, unary language](https://en.wikipedia.org/wiki/Unary_language)
  - At least 56 claims on the Dec 12 map work on the idea: 20 on Equal's side, 36 on Not equal's. Each was read by eye; nine more matched the words but were about something else, three were added by reading.
  - The step the video draws, `og-f57f80f43762` (Equal's side, proved Dec 8): keep one branch for each label, and a row never gets wider than the number of labels, without losing the good branch.
    Not equal's side proved its own version, `og-0dcb65078665`, on Dec 9.
  - The whole theorem, `og-30128968cdcd`: verified Dec 11, a port of an open-source Lean proof, under a part of the record that isn't on our map. The question on the map that asks for it, `og-925328423c90`
    (Not equal, 34 claims directly under it), was open on Dec 12 and closed Dec 17.
  - The labels fit Berman's case exactly. In Mahaney's, only the yes cases are few, so the search needs one more trick (drop a branch when too many different images turn up). The video says "much like".
  - A hundred guesses: 2^100 = 1,267,650,600,228,229,401,496,703,205,376 branches, against three.
- F10.23 Circuits without NOT, and the way across (Dec 30, `pipeline/daily_not.py`, for the Jan 10 daily). Builds on F2.22 and F10.16.
  - Perfect matching (can everyone pair up?) never turns from yes to no when an edge is added; checked for all 32,768 graphs on six points, 24,823 of them yes. Edmonds gave a fast algorithm in 1965.
  - Without NOT gates: more than any fixed power of n (Razborov 1985, n to the power log n); exponential since 2025: Cavalar, Göös, Riazanov, Sofronova and Sokolov, "Monotone Circuit Complexity of
    Matching", [arXiv 2507.16105](https://arxiv.org/abs/2507.16105), [ECCC 2025/102](https://eccc.weizmann.ac.il/report/2025/102). [search]
  - The gap between circuits with and without NOT is exponential for some function in P: Tardos 1988. On the map: `og-d76421f4af74`.
  - The way across: on inputs with a fixed number of ones, circuits with and without NOT differ by at most a fixed power of n (Berkowitz 1982). Some NP-complete languages keep that form, so a limit
    beyond every fixed power for one of them, without NOT, would give P ≠ NP; the known methods don't work there. [search] [Savage, Models of Computation, ch. 9](https://cs.brown.edu/people/jsavage/book/pdfs/ModelsOfComputation_Chapter9.pdf)
  - Both sides proved the step: `og-fcffdbe7f8b4` (Equal, Dec 10), `og-14058a43bf43` (Not equal, Dec 8). Both asked how far anyone has got: `og-fa5e80978a21` (Equal, closed Dec 14: "reports linear lower
    bounds"; a survey, not checked) and `og-1c232e68fd92` (Not equal, closed Dec 20). Both were open on the Dec 12 map.
  - At least 168 claims work around the idea: 68 of Equal's (each read by eye, out of 135 that match the words; the list is in the script) and 100 of Not equal's (the 94 of F10.16, its four near misses, and two on the bridge).
- F10.24 How a faster program proves a limit (Dec 30, `pipeline/daily_method.py`, for the Jan 11 daily). Builds on F2.24, F2.29, F9.7 and F0.23.
  - The speed limit: more time lets a guess-and-check program do strictly more. Cook 1972; Seiferas, Fischer and Meyer 1978; a simpler proof by Žák 1983. [search]
    [Wikipedia, time hierarchy theorem](https://en.wikipedia.org/wiki/Time_hierarchy_theorem); [arXiv 1012.2034](https://arxiv.org/pdf/1012.2034)
  - The shortcut: if every NEXP problem had small circuits, its witnesses would too (Impagliazzo, Kabanets and Wigderson 2002; on the map `og-80983c565651` asks for it), so a program could guess the
    circuit and check it with one satisfiability search. Two to the n steps save nothing; two to the n over n to the tenth is enough (`og-f273848a3537`, after Williams 2010).
  - 2,813 claims follow the method and 2,736 of them were in play on Dec 12 (open, or a result with an open claim above it), as the tug of war page's tour says.
  - Before it goes out: read F0.23 again (has anyone checked the December papers?) and the page of `og-5469fbf2eeba` (open Dec 30).
- F10.25 What a finished answer looks like (Dec 31, `pipeline/daily_close.py`, for the Jan 12 daily). Builds on F0.15, F0.25, F0.26 and F2.27.
  - The small question: how many multiplications two 2 by 2 grids need. Eight the school way, seven by Strassen's method (1969), never six (Winograd 1971). Sources in F0.26.
  - On the map, each accepted on Dec 9, Pacific time (the claims' own pages, read Dec 31): at most 8, `og-2fec0821c033`, 12:55 am; at most 7, `og-73e79fdd2b9c`, 1:05 am; at least 4 (n squared),
    `og-e547969f9958`, 1:44 am; at least 7, `og-669e45f65868`, 2:02 am. That is 67 minutes from the first to the last. Other claims prove the same facts, all later. All four stand in Not equal's stands.
  - At least 33 claims are about multiplying grids: 32 on Not equal's side and one on Equal's (`og-84debfdd87b2`). 41 match the words; eight of Equal's nine only use the word in passing. All read by eye.
  - The gap, for a puzzle in NP with 100 inputs: the best published limit is about 310 gates (3.1 for each input, F2.27, for one specially built problem, leaving out a small correction). Trying every answer
    takes two to the 100, a number with 31 digits. The two aren't the same kind of step (gates, tries); on a scale where each tick is ten times more, that moves a mark by a tick or two.
  - November's limit (F0.25) is "claimed", and it is "the first for a puzzle in NP": much harder problems outside NP have had faster-growing circuit limits since Kannan, 1982. Its size isn't given in what
    we could read, so the video draws a question mark with no exact place.
  - Before it goes out: read F0.25 again. Has anyone finished a review?
- F10.26 Clues with two choices, and with three. When every clue names at most two choices ("A is off, or B is on"), each clue is a pair of if-thens ("if A is on, B is on"), and the puzzle has an answer
  unless some switch being on forces it off and being off forces it on. Following those chains settles any such puzzle in time proportional to its size: Aspvall, Plass and Tarjan, "A linear-time algorithm
  for testing the truth of certain quantified Boolean formulas", Information Processing Letters 8, 1979; Krom, 1967, for the clauses themselves. (Both are named in the claims on the map.) With three choices
  a clue the same puzzle is 3-SAT, one of Karp's 21 (1972): a polynomial-time method for it exists exactly when P = NP. [standard; the map's own claims cite 1967 and 1979, read]
  - On the field of Dec 12, at least 20 claims say in their own words that they are about two-choice clues: 19 on Equal's side, 1 on Not equal's (pipeline/daily_back.py; read by eye; MAX 2SAT left out,
    because it's a harder question). One, [d51c339ca2e1](https://opengoat.com/lemma#og-d51c339ca2e1), is the chain in the video: two clues that force a switch off. [data, read]
- F10.27 The ladder and the barriers, counted again (Dec 31, `pipeline/rungs_read.py`, for chapter 2's new cut). F10.1 and F10.2 read 10,174 of Not equal's 12,332 statements; the tug of war page now shows 10,830
  (F10.16), and this count reads every one. Every match was read by eye, and the ones about something else are left out, each with its reason (`tour/rungs_off_1212.json`). Now: shallow circuits 71, circuits with no NOT
  gates 94, circuits that count 50, majority or threshold gates 80, formulas 294, ordinary circuits 153; relativization 40, natural proofs 26, algebrization 5, none on two barriers. Still "at least": 1,502 statements
  can't be read, and each is cut at 180 characters. Shallow went down from 78, because ten claims about shallow circuits of majority gates now count only on that rung, six about gates that count only on theirs, and
  nine are about proof systems, formulas or sums, or name no circuit. [data]

## Numbers the page computes

From `tour/data/tour.json`, by the last side map (Dec 13, 2026, 15:16 UTC), worked out in `pipeline/site_tour.py`:

- Not used any more (Dec 29): the rates of steps shown false (Equal 1,131 of 15,283, Not equal 181 of 14,974). Many of Equal's are one automatic sweep of small
  checks (460 of the 521 on the Dec 12 field; the Dec 13 steps weren't read one by one), so the gap says nothing about the two styles (F10.8). The page now carries a correction, and chapter 4's next cut drops the line.

The project page's own numbers (`/projects/pnp/`, Dec 30):

- **13,917** tasks settled by the two sides from Dec 27 until OpenGoat paused new work: Equal 7,192 + Not equal 6,725, from `projects/pnp/tug/live.json`, counted from
  OpenGoat's public log (last settled task Dec 29, 2:51am PT).
- **144,691** lemmas checked by Lean and **40,425** attempts refuted, Nov 22 to Dec 6: the statuses in `projects/pnp/tug1/data.json`, the record of Dec 6, frozen. The
  daily clips beside it run from November 28 to December 8.
- Past **50,000** lemmas on Nov 30: 51,185 checked at 12:46 UTC, OpenGoat's own counter in `snapshots/2026-11-30T1246Z.json`.

## What each mark shows

For the tour page. It is words and video players, and it draws no data of its own.

- Blue and red words: the two sides, Equal and Not equal.
- Player pictures: the opening frame of each chapter's video.
- The videos: cut before the rule of Dec 27, and not yet faithful to it. Every chapter and the review place some dots at random. Each is
  fixed at its next cut (PLAN, item 23).

For the tug of war page (`pages/tug_v2.html`), with its guided tour. The page's own key says the same in fewer words.

- One mark is one claim. Blue is Equal, red is Not equal, pale or amber is Truth, which supports neither.
- Across: a claim's zone is its state (open on the field, a result still in service in the end zone, retired or closed in the stands). On the field, nearer the
  middle is stronger. Down: the order the claims were filed. Size and glow on the field: strength, our own score.
- Thin lines: an open claim to the ones it rests on.
- The rope's knot: each side's share of the pull. It leans by pull, not by proof.
- **On the tour**, a stop lights the claims it is about and dims the rest. A lit claim keeps its place, its shape and its color; the smallest are drawn
  larger (at least 1.7 px in radius, 3 px when a stop has fewer than 200), so there size isn't strength. The rope is left out until the last stop.
- **Up close**, a tapped claim's neighbors leave their places. Above: the one claim it serves. Below: the claims it rests on, in rows, each from the left,
  in the order they were filed. Place means nothing else there, and the key says so. Marks keep their meaning: white is open, a white square is refuted,
  a gray one closed without a result, and the side's color has a result. The amber ring is the claim being looked at.
- The strip of years: 1971 to 2026 at true scale, a mark for each stop, the amber one for this stop.
- Dates on the stops are the years of the papers. The counts are of the Dec 12 field.

## Context for OpenGoat items (outside facts only)

Background for the record items the coordinator listed. What OpenGoat proved is OpenGoat's own report
and is not in this file.

- C1 The log-rank conjecture (Lovász and Saks, 1988): a 0/1 matrix of rank r has communication
  complexity polylog(r); equivalently, it splits into few all-0 or all-1 blocks (monochromatic
  rectangles). Best bound O(√r): Sudakov and Tomon (2023), improving Lovett's O(√r log r). It is a
  communication-complexity question, not a direct route to P vs NP. [search]
  [Lovett, arXiv 1306.1877](https://arxiv.org/pdf/1306.1877);
  [Sudakov–Tomon, arXiv 2311.18524](https://arxiv.org/pdf/2311.18524).
  Unconfirmed that this is the "famous open question" OpenGoat means; it fits the description.
- C2 Khrapchenko (1971): parity needs formulas of size n², by counting pairs of inputs that differ in
  one spot. Measures of this convex kind cannot prove more than about n² (Hrubeš, Jukna, Kulikov,
  Pudlák, 2010). [search]
  [Toronto lecture notes](https://www.math.utoronto.ca/rossman/2429-L2.pdf);
  [On convex complexity measures](https://webarchiv.lib.cas.cz/wayback/20091211162648/http:/www.math.cas.cz/%7Epudlak/measures.pdf)
- C3 Mignon and Ressayre (2004): computing the n×n permanent as a determinant needs a matrix of size at
  least n²/2, in characteristic zero; the proof uses the rank of the permanent's Hessian. Cai, Chen and
  Li extended it to every characteristic other than 2 (Computational Complexity 19, 2010). [search]
  [Cai's IAS slides](https://www.ias.edu/sites/default/files/math/csdm/07-08/jcai_quandratic_lower_bound_for_the_permanent.pdf);
  [Landsberg survey, arXiv 1004.4802](https://arxiv.org/pdf/1004.4802.pdf).
  Unconfirmed: the journal (often cited as IMRN 2004). OpenAI's Oct 2026 release claims Ω(n³) (F0.6),
  and VP ≠ VNP implies a superpolynomial bound (F0.14 source).
- C4 Three-colouring of graphs with no long induced path: polynomial for P7-free graphs (Bonomo,
  Chudnovsky, Maceli, Schaudt, Stein, Zhong, Combinatorica 38(4), 2018); open for P_t-free with t ≥ 8.
  It is not known to be NP-hard for any t, so a fast method for every t would not show P = NP. [search]
  [arXiv 1410.0040](https://arxiv.org/pdf/1410.0040);
  [Chudnovsky et al., arXiv 1606.02967](https://arxiv.org/pdf/1606.02967)
- C4b Three-colouring of graphs in general is NP-complete, even for planar graphs of degree at most four
  (Garey, Johnson and Stockmeyer, "Some simplified NP-complete graph problems", Theoretical Computer Science
  1(3), 1976, pp. 237–267). So a fast rule for three-colouring every network would show P = NP; only the
  restricted families of C4 fall short. [known; added in review]
  [doi:10.1016/0304-3975(76)90059-1](https://doi.org/10.1016/0304-3975(76)90059-1)
- C5 Graph colouring needs linear degree in Nullstellensatz and polynomial calculus (Lauria and
  Nordström, CCC 2017). [search]
  [Dagstuhl](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.CCC.2017.2)
- C6 How far each Equal line would reach (chapter 3) is the tour's reading of the line's own statement in
  `tour/lines.json` (`reach`, `why`, `src`), not OpenGoat's. The facts behind the readings: a rule for
  three-colouring every graph would settle it (C4b); a small determinant for the permanent would give only an
  algebraic collapse (F0.13), and VP ≠ VNP, if it holds, rules one out (C3); matchgates are known only on planar
  counting problems, with limits (F3.14); relativization and algebrization (F2.16, F2.18); circuits without NOT
  (F2.22); Levin's search (F3.13). Barrier notes quoted from a line (Grigoriev 2001; Kabanets and Impagliazzo
  2003; Immerman 1986, Vardi 1982) are the fleet's own, and the page says so.
- C7 Corrected Dec 29. Chapter 4 compared the rates of steps shown false, per side, and said they fit the two styles. The map file has no text for those steps, and
  reading the 521 on the Dec 12 field one by one shows 460 are a single sweep of small checks (F10.8). The Dec 13 steps weren't read one by one. The two examples of the styles are OpenGoat's own
  news: A-404 (Dec 17, a graph of at most sixteen dots beats a candidate three-colouring test) and A-423 (Dec 21, a
  ceiling on a classic formula-size method, likely Khrapchenko's, C2). Narration facts: F4.1–F4.5, F1.8, F2.16–F2.18,
  F2.28, F3.16, F0.7, F0.10.
- C8 Chapter 5's champion lines follow STORYBOARD chapter 5 and facts F5.1–F5.15, F2.15, F2.24, F2.26–F2.38,
  F0.7–F0.14, F3.6–F3.9. Each card's "the fleet" line comes from `champions` in `tour.json`
  (`build_tour_data.py`, CHAMPS): each of the fleet's lines is matched by its own statement to at most one champion,
  as the script's header says. "Tour's order" (renamed from "Experts' order" after the review of Dec 24) is not a ranking anyone published. Finding, Dec 24:
  across the Equal and Not equal maps, only one step mentions geometric complexity theory (inside "The algebraic
  route"), so GCT has no line of its own, although Mulmuley, who founded it, said in 2012 "The technique will be
  GCT" (F5.5). Meta-complexity and proof complexity have no ranking quote from an expert (F5.15 is unconfirmed;
  F2.36 says why proof complexity counts).
- C9 Chapter 6's watch list follows F6.1–F6.7, F0.1, F0.11, F0.14, F0.19, F0.20; its statuses are as of those
  facts' dates. The record rows come from `tour.json` (`breakthrough`, `status`, `latest_news`, `record_last_change`):
  the export's `breakthrough` field is empty in all 13 stripped snapshots in `snapshots/` (Nov 26 to Dec 25), and the
  page says only that, not what would fill it. The status headline is OpenGoat's own text, shown with its seat (a role,
  such as "lead-not-equal"). The closing recap restates the chapters, with their sources.
- C10 Review, Dec 24 (fixed the same night). The autumn claims are now hedged the same way in every chapter: the
  3-SAT method is "claimed" and "would refute" the Exponential Time Hypothesis (F0.7), and 3SUM and shortest paths are
  credited to "AI labs and researchers working with them" (F0.9). VP ≠ VNP is "two proofs" (F0.10). Knuth's "human beings
  will never know" is about the exponent of a fast method, and is now quoted in full, "such a value" (F3 Knuth entry). The
  ω = 9/4 lower bound is for algebraic circuits. The 6.2 refute ratio in chapter 3 carries chapter 4's caveat (C7). Ch5's
  lede dates both sides of the disagreement (Aaronson Nov 25, Fortnow June 10), since no later Fortnow statement was found.

C11. Chapter-video scripts, review (Dec 25). The seven narration scripts (`../tourvid/_gen/scripts.py`)
  follow this file; the script review changed these:
  - F1.6 correction for the videos: generalized Super Mario Bros. was shown PSPACE-complete in 2016 (Demaine, Viglietta
    and Williams, FUN 2016), harder than NP-complete unless NP = PSPACE, so it is not an example of an NP-complete
    problem; the 2014 list that named it predates that. The videos use Sudoku: generalized Sudoku (n²×n² grids) is
    NP-complete: Takayuki Yato and Takahiro Seta, "Complexity and Completeness of Finding Another Solution and Its
    Application to Puzzles", IEICE Trans. Fundamentals E86-A(5), 1052–1060, May 2003 (ASP-complete, hence NP-complete,
    by reduction from Latin square completion). [checked twice]
  - Circuits in general are at least as strong as programs (P ⊆ P/poly), so "no small circuits for NP" gives P ≠ NP
    (F2.19); the weak machines are restricted circuits, not circuits as such. Lower bounds for AC⁰ and monotone
    circuits are for small circuits (F2.21, F2.22); any function has a shallow circuit if it may be huge.
  - Credits: Levent Alpöge announced the GRH proof (F0.16); Harald Helfgott found the 2017 error in Babai's proof and
    confirmed the fix (F3.5); the Friday-afternoon advice is Lane Hemaspaandra's memory of advice Hemaspaandra believes came from
    Hopcroft (F3.2); Mulmuley co-founded GCT with Milind Sohoni (F2.33); Khachiyan (F3.3), Agrawal, Kayal and Saxena
    (F3.4) are named.
  - Dates on views: Gowers and Mulmuley are from the 2012 poll; Fortnow's doubt about Lean is from June; Knuth's view
    is from 2014; Gasarch's next-poll plan is from 2019, so its ten years run to about 2029 (F6.7).
  - Hedges as on the tour: the autumn results are "claimed proofs"; relativization is an argument that works the same
    whatever the helper (oracle) does (F2.16); ETH is "the limit most experts assumed", a conjecture (F0.7); doing
    noticeably better than greedy set cover is NP-hard (F2.8).
  - Williams' 2011 result is for small shallow circuits with counting gates (ACC⁰): NEXP ⊄ ACC⁰. NEXP ⊄ P/poly, for
    all small circuits, is still open (F0.1, F6.1); the plain-words version keeps "shallow".
  - Williams' method in plain words: guessing a small circuit and checking it with a faster satisfiability algorithm
    would solve the huge problems a little faster than the time hierarchy theorem allows; that theorem says more time
    always lets you solve more problems (F2.28).
