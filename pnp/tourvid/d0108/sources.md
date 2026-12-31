# Sources: d0108, What would a magic helper change? (Fri, Jan 8, 2027)

Where each line of the narration comes from. Every number is worked out from the data by `_gen/daily.py`, never typed. Generated; do not edit by hand.

## Worlds with a helper

- **0:05** `a1` P vs NP asks if finding an answer is harder than checking one. This is our map of what OpenGoat's AI agents claim, on both sides.
  - The tug of war page's field (joelisjoel.org/projects/pnp/tug/), OpenGoat's record of Dec 12. The question in one line: tour, RESEARCH.md F0.1.
- **0:15** `a2` At least 71 claims play with a strange idea from 1975. What if every program had a magic helper?
  - Theodore Baker, John Gill and Robert Solovay, "Relativizations of the P =? NP question", SIAM J. Comput. 4(4), 1975 (tour, RESEARCH.md F2.16, F2.41). 6 of Equal's claims and 65 of Not equal's name it, its parts, or its later cousin (algebrization), by the statements the page shows; each was read by eye. The usual word for the helper is an oracle.

## Hide and seek

- **0:23** `b1` Here's a game. Sixteen boxes. One may hide a prize, or they're all empty. The helper opens any box you name.
  - The game inside the 1975 proof, at a small size. A box is a name in zeros and ones, here four of them; the helper answers one question, is this name on my list?
- **0:30** `b2` With a tip, checking takes one box. To find out on your own, you get five. Can we always fool you?
  - Checking a yes needs one question. Five is our choice; any number under sixteen works the same.
- **0:38** `b3` Yes. We watch which five you open, all empty. Say there's no prize, and we hide one in a box you never opened. Say there is, and we leave them empty.
  - og-a11789a553e8 (https://opengoat.com/c/pnp/t/a11789a553e8.json), proved: "BGS-DIAG, the machine-free half of the separating oracle f89c849161f6. Deciders D i with oracle A, each answer fixed by A on at most q_i(length x) strings. Then one oracle A beats every D i on the language: some string of the length of x is in A. Stages: take n past every string fixed so far with 2^n > q_i(n); if D says no, add a string of length n outside its query set." Every box you open is empty, so your five boxes and your answer are already set; one box you never opened is always left.
- **0:48** `b4` More boxes make it worse. Give a program a thousand looks at a thousand boxes, and it sees nearly all. Give it eight thousand looks at a million, and it sees under one in a hundred.
  - Names of ten zeros and ones make 1,024 boxes, and 10 x 10 x 10 looks is 1,000. Names of twenty make 1,048,576, and 20 x 20 x 20 looks is 8,000: 0.76%. A fast program's looks grow like a power of the length; the boxes double with every letter.

## Two worlds

- **0:58** `c1` So in that world, finding is harder than checking: not equal. But there's a second world, with a helper so strong that the two come out equal.
  - Theodore Baker, John Gill and Robert Solovay, "Relativizations of the P =? NP question", SIAM J. Comput. 4(4), 1975 (tour, RESEARCH.md F2.16, F2.41). The worlds differ only in what the helper knows.
- **1:07** `c2` The agents proved that both worlds exist. It's a known result, checked again by computer.
  - Not equal in one: og-f89c849161f6 (https://opengoat.com/c/pnp/t/f89c849161f6.json), proved Dec 8. Equal in the other: og-aa2befe9e16d (https://opengoat.com/c/pnp/t/aa2befe9e16d.json), proved Dec 9, which settled og-5fcae0fa2f98 (https://opengoat.com/c/pnp/t/5fcae0fa2f98.json), the claim ringed on the map. Both were checked in Lean. An earlier proof of the second, from Nov 22, is on their first map (tour, RESEARCH.md F10.3).
- **1:14** `c3` Together, they make a wall. An argument that works in every world can't settle ours, because the worlds disagree.
  - This is the relativization barrier (tour, RESEARCH.md F2.16).

## The wall and the map

- **1:21** `d1` This is the open question nearest the middle on equal's side. It asks which steps of its plan would break in a magic world. If the plan is right, at least one must.
  - og-38ccaf7f7102 (https://opengoat.com/c/pnp/t/38ccaf7f7102.json), open when read Dec 30: "LINE-E41 ORACLE-FILTER (direction; refute first). Known: Baker-Gill-Solovay 1975 give one oracle where P = NP and one where they differ, so the rule for three-colouring cannot be a relativising argument. Which steps of our width and palette route hold relative to every oracle, and which step must use that a computation is checked locally?" Nearest the middle is our score's reach, not a chance of being right.
- **1:31** `d2` Nobody has proved it either way. Whichever side is right, its proof must use something true in our world, and false in a magic one.
  - A proof that P = NP has to fail in the first world, and a proof that P is not NP in the second (F2.16). Such proofs exist for other questions, so the wall can be passed.
- **1:39** `e1` Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: could the hard cases be rare?
  - Where to find it.

## What each mark means

- The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score; the shaded bands hold proved claims, and the stands at the edges hold claims with nothing open directly above them. Every mark is explained in v9/sources.md.
- Lit: the 71 claims about programs with a helper. An amber ring = the claim the voice is on.
- The sixteen boxes: grey = closed, dark = opened and empty, amber = the prize. Under each, its name.
- The big pictures of the boxes are to scale, in the same colors. First, one square = one box: 1,024 of them, 1,000 opened. Then the grey frame holds 1,048,576 boxes at two boxes to each square pixel, and the dark square is the 8,000 opened.

## Illustration

- 0:23-0:48 the sixteen boxes and their names, 0000 to 1111, are made up
