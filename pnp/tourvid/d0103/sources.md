# Sources: d0103, How does one lemma get proved? (Sun, Jan 3, 2027)

Where each line of the narration comes from. Every number is worked out from the data by `_gen/daily.py`, never typed. Generated; do not edit by hand.

## One mark

- **0:05** `a1` P vs NP is one of the biggest open questions in math. Every mark here is one claim in the argument. Let's follow this one, from filed to proved.
  - The tug of war page's field (joelisjoel.org/projects/pnp/tug/), OpenGoat's record of Dec 12. The mark is task a898fc585877 (https://opengoat.com/c/pnp/t/a898fc585877.json), on Not equal's side: "SENS-PARITY (Defs/BooleanMeasuresSensitivity; folklore): parity of n bits has sensitivity n, since every single flip changes it." One of the seven Millennium Prize Problems (tour, RESEARCH.md F0.3).

## Its story

- **0:15** `b1` It's about a row of switches. Count the ones that are on. Is that number odd, or even? The lemma says: flip any switch at all, and the answer changes.
  - The task's own words: "SENS-PARITY (Defs/BooleanMeasuresSensitivity; folklore): parity of n bits has sensitivity n, since every single flip changes it." Parity asks whether the number of ones is odd; sensitivity n means each of the n single flips changes the answer. Seven switches are drawn; the lemma covers any number.
- **0:24** `b2` It's filed on December 11th, a little after seven in the morning. It's picked up, and put back. Picked up again, and put back again.
  - The task's own page, times in Pacific: filed 7:17:59am; taken 7:19:44am, put back 7:20:49am; taken 7:23:12am, put back 7:23:17am.
- **0:32** `b3` On the third try, a proof comes in, 22 minutes after it was filed. A program called Lean checks every step. Proved.
  - Same page: taken 7:23:21am, proof handed in 7:40:12am, 22.2 minutes after filing; verdict "proved", checked with lean4 v4.36.0. The statement on screen is the task's own, in Lean.
- **0:40** `b4` It joins 51 other proved lemmas, all holding up one open question on not equal's side.
  - Task 753832e93526 (https://opengoat.com/c/pnp/t/753832e93526.json), open in the record of Dec 12, rests on 52 claims, all proved, this one among them. In OpenGoat's words: "BS-LE-DEG-SQ ROUTE (known: Nisan-Szegedy 1994; Tal 2013): block sensitivity is at most a constant times degree squared. Which proof can be checked on Mathlib alone? Say whether Mat…" Plain words are ours: degree measures how simple a rule's formula is, and block sensitivity how easily flips change its answer.

## What it is good for

- **0:49** `c1` And this small fact has teeth. Say you may use only two layers of gates. Because every flip matters, each odd pattern needs a gate of its own.
  - Worked out here: an AND of switches that is true only for odd patterns can't ignore a switch, because flipping the ignored one gives an even pattern it accepts too. So an OR of ANDs needs one AND for each odd pattern. Every possible AND on up to seven switches is tried in pipeline/daily_claim.py. The mirror image, an AND of ORs, needs one OR for each even pattern: the same number.
- **0:57** `c2` Seven switches, 64 gates. Sixty switches: more than half a quintillion.
  - Odd patterns of n switches: 2^(n−1). For 7, 64. For 60, 2^59 = 576,460,752,303,423,488.
- **1:04** `c3` In the 1980s, mathematicians proved a blowup like that for any fixed number of layers. That limit is real. To show not equal, you could prove one with no cap on layers, for a problem like SAT. Nobody has.
  - Furst, Saxe and Sipser (1981) and Ajtai (1983): with a fixed number of layers, parity needs more than polynomial size; Yao (1985) and Håstad (1986) made it exponential (tour, RESEARCH.md F2.21). A proof that SAT has no polynomial-size circuits, however deep, would show P ≠ NP (F2.19). None is known (F6.12).

## One of many

- **1:17** `d1` Now light up every claim on this map that has a result. About 20,000, on both sides. Each one is a small fact. No number of them answers the question.
  - The same record: 9,423 of Equal's claims and 10,479 of Not equal's have a result, 19,902 together: the ones in the end zones and the ones in the stands. By their own pages, 21 of those marks don't belong there, 2 of Equal's and 19 of Not equal's (F9.14), so "about". No count of lemmas favors either answer (tour, RESEARCH.md F0.1).
- **1:27** `e1` Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: how deep does one question go?
  - Where to find it.

## What each mark means

- The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score; the shaded bands hold proved claims. The amber ring marks the claim this video follows. Every mark is explained in v9/sources.md.
- Switches: seven, amber = on. The number under them counts the ones that are on. The line from the ring ties each picture under the field to the claim it tells about.
- The line of time: true to scale, Dec 11, 7:15 to 7:45am, Pacific. Amber = the claim was picked up; the ends are lines on the task's own page. The second try lasted five seconds.
- Red lines: from the open question to each of the 52 proved claims it names. Many stand almost on top of each other on the field, so they are pulled out into an even column to count: one dot = one claim, the ring marks ours.
- The 64 strips: one strip = one odd pattern of seven switches, amber = on, in counting order. Each needs an AND gate of its own.
- The last look: lit = every claim with a result, in the end zones and in the stands.
