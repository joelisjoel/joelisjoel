# Sources: d0107, Do we already have the fastest program? (Thu, Jan 7, 2027)

Where each line of the narration comes from. Every number is worked out from the data by `_gen/daily.py`, never typed. Generated; do not edit by hand.

## A strange idea

- **0:05** `a1` P vs NP asks if finding an answer is harder than checking one. OpenGoat's AI agents argue both sides, and this is our map of their claims. One idea on equal's side is very strange.
  - The tug of war page's field (joelisjoel.org/projects/pnp/tug/), OpenGoat's record of Dec 12. The question in one line: tour, RESEARCH.md F0.1.
- **0:18** `a2` We found 147 claims on it. In 1973, Leonid Levin described one program that runs every program there is.
  - The claims lit at the tour's stop for 1973: the two branches of Equal's side that build Levin's search, da695d0c1bcf and 2c639dce1764 (tour, RESEARCH.md F10.5 and F10.16). Levin, "Universal sequential search problems", Problemy Peredachi Informatsii 9(3), 1973 (F1.4, F3.13).

## Taking turns

- **0:27** `b1` Put every program in a list, and go in rounds. Round one: one step for program one. Each new round doubles everyone's steps, and lets one more program in.
  - The schedule the agents used, og-1d25ca23019d (https://opengoat.com/c/pnp/t/1d25ca23019d.json): "DOVE-COST (Mathlib only): the dovetail where phase i runs code j for 2^(i-j) steps, for every j <= i, spends fewer than 2^(k+2) simulated steps over phases 0..k." Their count starts at zero; ours starts at one. Every round starts each program over.
- **0:36** `b2` Say program three can solve your puzzle, in four steps. Which round gets there?
  - An example, made up to show the rule. Program three gets one step in round three, two in round four, four in round five.
- **0:43** `b3` Round five. That took 57 steps, not four. Wrong programs can't fool it, because every answer gets checked.
  - 1 + 3 + 7 + 15 + 31 = 57: every square on screen is one step (pipeline/daily_levin.py). Checking a proposed coloring is fast; so is checking a proposed answer to any problem in NP (tour, RESEARCH.md F0.1).
- **0:51** `b4` The agents proved the rule. For program three, the wait is never more than 32 times as long, however big the puzzle.
  - og-3b37748057eb (https://opengoat.com/c/pnp/t/3b37748057eb.json), proved: "DOVE-REACH (Mathlib only): for code j and run time t there is a phase k >= j whose budget 2^(k-j) covers t+1 steps while 2^(k+2), the whole dovetail cost through k, stays below 8 * 2^j * (t+1)." Program three is their j = 2, so 8 x 2^2 = 32; we also tried every number of steps up to 4,999. This counts the steps of the programs that are run. Switching between them and checking answers adds more: the agents' full bound for one machine is a polynomial, C x (t + 1)^2 x (length + 1)^d, og-a143dbeef2d8 (https://opengoat.com/c/pnp/t/a143dbeef2d8.json).

## The catch

- **0:58** `c1` So if any program on the list is fast, this one is too. If P equals NP, the winning program is already written.
  - og-a143dbeef2d8 (https://opengoat.com/c/pnp/t/a143dbeef2d8.json), settled by its 4 parts, all proved: one machine keeps up with every program that finds colorings, up to a polynomial. og-1a879e3eaca3 (https://opengoat.com/c/pnp/t/1a879e3eaca3.json), proved: if one machine finds a coloring in polynomial time whenever there is one, and three-coloring is NP-hard, then P = NP. Fast means polynomial time, on puzzles that have an answer (tour, RESEARCH.md F3.13 and F10.5).
- **1:06** `c2` Here's the catch. Each place down the list doubles the wait. Ten places down, it's about a thousand times longer.
  - From the same rule: program number n waits at least about 4 x 2^(n-1) times its own steps, and always under twice that. Ten places is 2^10 = 1,024. Number 10: 2,048. Number 20: 2,097,152. Number 30: 2,147,483,648.
- **1:13** `c3` If the fast one is number one hundred, the wait is over two million trillion trillion times as long. And in a list of everything you can write in zeros and ones, number one hundred has just six digits.
  - 4 x 2^99 = 2,535,301,200,456,458,802,993,406,410,752. The list of all strings of 0 and 1, shortest first (0, 1, 00, 01, ...; tour, RESEARCH.md F4.6): number 100 is 100101. Most strings on such a list aren't working programs. The agents number their programs in their own way; the doubling is the same.

## What is left

- **1:26** `d1` So nobody runs it. But that number doesn't grow with the puzzle, and in theory, that still counts as fast.
  - Gasarch calls the program that follows from P = NP this way "completely impractical" (tour, RESEARCH.md F3.13). Polynomial time ignores a fixed multiple.
- **1:33** `d2` Levin's idea is proven. Whether any fast program is on the list is not. That's P vs NP.
  - The agents' own closing note, og-2c639dce1764 (https://opengoat.com/c/pnp/t/2c639dce1764.json): "P = NP now rests on one named machine; the open step is a polynomial bound for any finder." They mark the result as known. P vs NP is open (tour, RESEARCH.md F0.1).
- **1:40** `e1` Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: what would a magic helper change?
  - Where to find it.

## What each mark means

- The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score; the shaded bands hold proved claims, and the stands at the edges hold claims with nothing open directly above them. Every mark is explained in v9/sources.md.
- Lit: the 147 claims on Levin's idea. An amber ring = the claim the voice is on.
- The squares: one square = one step, one row = one round, and the number in a square is the program that takes that step. Amber = program three. The rows are the schedule itself, five rounds, 57 squares.
- The bars: how many times longer the wait is, at least about, on a scale where each tick is ten times the last.
