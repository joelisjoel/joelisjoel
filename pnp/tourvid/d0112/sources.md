# Sources: d0112, What does a finished answer look like? (Tue, Jan 12, 2027)

Where each line of the narration comes from. Every number is worked out from the data by `_gen/daily.py`, never typed. Generated; do not edit by hand.

## A small one

- **0:05** `a1` P vs NP is still open. So what would a finished answer look like? There's a small one on our map of what OpenGoat's AI agents claim.
  - The tug of war page's field (joelisjoel.org/projects/pnp/tug/), OpenGoat's record of Dec 12. Lit: at least 33 claims about multiplying grids of numbers, found by their own words and read by eye (RESEARCH.md F10.25). P vs NP is open: F0.1.

## Seven, or six?

- **0:14** `b1` Multiply two little grids of numbers. The way taught in school takes eight multiplications.
  - Two 2 by 2 grids (matrices): each of the four answers is two products added up. The numbers on screen are an example, worked out in the scene.
- **0:20** `b2` In 1969 came a surprise: a way that takes seven. That's a method. It shows that seven is enough.
  - Volker Strassen, "Gaussian elimination is not optimal", 1969 (RESEARCH.md F0.26). The seven products on screen are his, worked out for the same two grids; adding and subtracting them gives the same four answers.
- **0:27** `b3` So, could six be enough?
  - The question the next line answers.
- **0:31** `b4` No. In 1971 came a proof that six can never be enough. That's a limit.
  - Shmuel Winograd, "On multiplication of 2 x 2 matrices", 1971 (RESEARCH.md F0.26). It covers every method of this kind: multiply a mix of the first grid's numbers by a mix of the second's, then add up the results.

## It closes

- **0:37** `c1` One night in December, OpenGoat's agents put it on the map, step by step. Eight is enough. Seven is enough. Then, at least four. Then, at least seven.
  - og-2fec0821c033 (https://opengoat.com/c/pnp/t/2fec0821c033.json), accepted 12:55 am Pacific, December 9; og-73e79fdd2b9c (https://opengoat.com/c/pnp/t/73e79fdd2b9c.json), accepted 1:05 am Pacific, December 9; og-e547969f9958 (https://opengoat.com/c/pnp/t/e547969f9958.json), accepted 1:44 am Pacific, December 9; og-669e45f65868 (https://opengoat.com/c/pnp/t/669e45f65868.json), accepted 2:02 am Pacific, December 9. "At least four" is the claim's n squared, for n = 2. The amber ring = the claim just accepted.
- **0:46** `c2` A method from above, a limit from below, and no gap left between them. That's what finished looks like.
  - The first of the four was accepted at 12:55 am, the last at 2:02 am: 67 minutes.

## The gap

- **0:52** `d1` Now P vs NP. Take a puzzle in NP with 100 inputs. The best published limit proves only that some need about 300 circuit gates. Trying every answer takes a 31-digit number of tries.
  - Limit: 3.1 gates for each input, Li and Yang, 2022, for one specially built problem (RESEARCH.md F2.27); for 100 inputs that is about 310, leaving out a small correction. Every answer: two to the 100 = 1,267,650,600,228,229,401,496,703,205,376. On the scale, each tick is ten times more.
- **1:06** `d2` P vs NP is all about that gap.
  - Framing: P = NP needs a method far to the left of today's; a proof of P ≠ NP this way needs a limit far to the right of today's.
- **1:09** `d3` In November, an OpenAI paper claimed to finish the grid question too, for huge grids. And two researchers spotted something else inside it.
  - RESEARCH.md F0.15 (the exponent, claimed to be exactly 9/4) and F0.25. The two: Or Zamir and Ryan Williams.
- **1:19** `d4` For a puzzle in NP, it's the first circuit limit to grow faster than a fixed number of gates for each input. It's claimed, and we've found no finished review.
  - RESEARCH.md F0.25: n times a power of log n gates, for the question "do any two items on a list match?" The power isn't given in what we could read, so the scale marks it with a question mark and no exact place.
- **1:28** `d5` It's a small step. A proof this way must pass n squared, n cubed, and every power after that.
  - To show P ≠ NP by circuits, some problem in NP has to need more gates than any fixed power of n (tour, chapter 2). On the scale, for 100 inputs: n squared = 10,000, n cubed = 1,000,000, and so on.

## Explore

- **1:35** `e1` Explore every claim yourself, at joelisjoel.org/pnp.
  - Where to find it.

## What each mark means

- The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score; the shaded bands hold proved claims, and the stands at the edges hold claims with nothing open directly above them. Every mark is explained in v9/sources.md.
- Lit: at least 33 claims about multiplying grids of numbers, 32 for not equal and 1 for equal. An amber ring = the claim the voice is on.
- The number line: how many multiplications two 2 by 2 grids need. White from the right = numbers a method has beaten; white from the left = numbers a limit has ruled out. The clock is when each claim was accepted.
- The long scale: circuit gates (or tries) for a puzzle with 100 inputs. Each tick is ten times the one before. Marks sit at their true places, except the question mark: how far November's limit reaches isn't known to us.

## Illustration

- 0:14-0:37 The two grids and their numbers are an example, made up to show the two ways to multiply.
