# Sources: d0111, How can a faster program prove a limit? (Mon, Jan 11, 2027)

Where each line of the narration comes from. Every number is worked out from the data by `_gen/daily.py`, never typed. Generated; do not edit by hand.

## The most followed idea

- **0:05** `a1` P vs NP asks if finding an answer is harder than checking one. This is our map of what OpenGoat's AI agents claim, on both sides.
  - The tug of war page's field (joelisjoel.org/projects/pnp/tug/), OpenGoat's record of Dec 12. The question in one line: tour, RESEARCH.md F0.1.
- **0:15** `a2` 2,813 claims for not equal follow one idea, more than any other. It sounds backwards: to prove a limit, write a faster program.
  - 2,813 claims sit under the question that puts Ryan Williams' method on record, og-f273848a3537 (https://opengoat.com/c/pnp/t/f273848a3537.json), by the map's own links; 2,736 of them were in play on Dec 12 (RESEARCH.md F9.7, F10.16).

## A speed limit

- **0:24** `b1` It starts with a job that can't be rushed. Even with perfect guessing, it takes a certain number of steps. That much is proved.
  - The time hierarchy theorem, in its version for guess-and-check programs: Cook, 1972; Seiferas, Fischer and Meyer, 1978; Žák, 1983 (tour, RESEARCH.md F2.29 and F10.24).
- **0:32** `b2` Now suppose small circuits could hold all its answers. Then there's a shortcut. Guess the right circuit, and check it.
  - The assumption to be broken. That such a circuit can be guessed and checked is the easy witness lemma: Impagliazzo, Kabanets and Wigderson, 2002.
- **0:40** `b3` Checking is one big search: does the circuit ever go wrong? Try every input, and you save nothing. What if you search a little faster?
  - The check asks whether some input makes a circuit say yes: circuit satisfiability. With n inputs there are two to the n of them.
- **0:49** `b4` Then you've rushed the job that can't be rushed. Something has to give. So those small circuits can't exist.
  - og-f273848a3537 (https://opengoat.com/c/pnp/t/f273848a3537.json): "Williams algorithmic method on our record: state that a satisfiability algorithm for depth-two threshold-free circuits on n inputs and poly size running in 2^n/n^10 steps yields a language in nondeterministic exponential time with no such circuits, and prove the step from a fast algorithm to a nondeterministic time-hierarchy con..." A search faster than two to the n by more than a fixed power of n is enough: Ryan Williams, 2010.

## How far it has got

- **0:56** `c1` In 2011, Ryan Williams did it. A slightly faster search, for one kind of circuit, gave a real proof of a limit.
  - NEXP has no small ACC0 circuits (tour, RESEARCH.md F2.24).
- **1:04** `c2` Late in December, two papers claimed the next kind: circuits that take majority votes. We've found no word that experts have checked them.
  - RESEARCH.md F0.23: papers of Dec 25 and 26, 2026, both made with AI. The map's question about such circuits and NP, still open when read Dec 30: og-5469fbf2eeba (https://opengoat.com/c/pnp/t/5469fbf2eeba.json).
- **1:12** `c3` The catch: these limits are for problems far beyond NP. Bringing one down to NP is the open part.
  - NEXP is far bigger than NP. No limit of this kind is known for NP itself (tour, RESEARCH.md F2.24, F2.25). On the map, the question asked of NP itself: og-5469fbf2eeba (https://opengoat.com/c/pnp/t/5469fbf2eeba.json).

## Explore

- **1:19** `e1` Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: what does a finished answer look like?
  - Where to find it.

## What each mark means

- The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score; the shaded bands hold proved claims, and the stands at the edges hold claims with nothing open directly above them. Every mark is explained in v9/sources.md.
- Lit: the 2,813 claims that follow the method. An amber ring = the claim the voice is on.
- The bars: longer = more steps. Only their order means something, not their exact lengths: a guess is short, trying every input reaches the speed limit, and a faster search falls just under it.
