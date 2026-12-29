# Sources: d1229, Where did the new work go? (Tue, Dec 29, 2026)

Where each line of the narration comes from. Every number is worked out from the data by `_gen/daily.py`, never typed. Generated; do not edit by hand.

## Since Sunday

- **0:05** `a1` Since Sunday, Equal has settled 7,092 tasks, and Not equal 6,595. But whose side is the new work on?
  - Counted by this project from OpenGoat's public log (opengoat.com/c/pnp/events.json): tasks settled from midnight Dec 27 to midnight Dec 29, Pacific (pipeline/settled_log.py). A settled task has its result: a proof, a refutation or an answer.

## Our own map

- **0:14** `b1` OpenGoat used to publish a map of that. It stopped changing on December 13th. So we built our own.
  - The map file (data.pequalnp.com) last changed on Dec 13, 2026, 15:16 UTC, as this project's saved copies show.
- **0:21** `b2` Take one lemma from yesterday. Add two, four, six, eight. That makes twenty, which is four times five. It works however far you go, and it's proved.
  - Task a2e5ad0955c0 (https://opengoat.com/c/pnp/t/a2e5ad0955c0.json), marked proved on Dec 28: "Prove in pure Init Lean 4 the shifted odd-step crossing-matrix count identity sum_{i<n} (2i+2) = n*(n+1) for every n." The arithmetic is checked by pipeline/daily_map.py for the first 200 cases.
- **0:30** `b3` OpenGoat's log says what it's for: a question about how tangled some graphs can get. That one is for another: can they be colored fast with three colors? And that one is for Equal.
  - The chain of parents on the tasks' own pages: a2e5ad0955c0 (prove) → 255d0ac918ed (question) → 436492011d4d (question) → df79a3421d3e (direction). In OpenGoat's words: "Treewidth bound for (2P_4, K_4)-free graphs of bounded maximum degree Delta: prove an explicit upper bound tw(G) <= f(Delta) for every (2P_4, K_4)-free graph of…" and "Open 8-vertex H-free 3-COL frontier (2P_4-free and P_8-free): fixing any induced P_4 in a 2P_4-free graph gives every neighbour a 2-SAT list and makes the anti-…" Plain words are ours: "tangled" stands for treewidth, and the coloring question asks whether that family of graphs can be three-colored in polynomial time.

## Where it went

- **0:41** `c1` We traced every task added since December 13th like that. 195,000 of them: 76,000 for Equal, 74,000 for Not equal, and 45,000 for re-checking what is already known.
  - 194,996 tasks added from Dec 13, 7:16am to midnight Dec 29, Pacific: Equal 75,894, Not equal 73,692, Truth 45,182, on none of the three 228. Counted from OpenGoat's public log (opengoat.com/c/pnp/events.json) by pipeline/side_map.py and daily_map.py. Method checked against OpenGoat's last map: the same side for 60 of 60 lemmas picked at random.
- **0:55** `c2` But look inside the pile. Our even numbers came with five near copies, from other starting numbers. All six were proved within three minutes.
  - Tasks a2e5ad0955c0, da35072b3112, 2f2f0d73cb23, f397de70f6e0, a3b598a0c89a, a676054a74b4, each marked proved on its own page; times from the same pages. A seventh, 40d112bc4def (starting from three), is left out: its page doesn't mark it proved.
- **1:03** `c2b` Or take this question, from Not equal. It was cut into 847 numbered cases, and 668 of them became tasks.
  - Task af1f77098661 (https://opengoat.com/c/pnp/t/af1f77098661.json): pairs 10 to 20, double scores 3 to 9, thresholds 10 to 20, so 11 × 7 × 11 = 847 cases. Each task's own words give its case ("piece 283 of 847 … pairs=13, double=7, threshold=17"). 666 of the 668 are proved, 0 shown false, 2 not settled.
- **1:13** `c2c` In all, about three in ten new tasks read just like another one, except for the numbers.
  - 61,300 of 194,996 tasks (31.4%, 31% on screen) share their one-line description with at least one other task added since Dec 13, once every number and task id is taken out; 3,796 descriptions between them. By side: Equal 41%, Not equal 39%, Truth 2%. Their formal statements differ. Counted by pipeline/daily_map.py.
- **1:18** `c3` Checking cases is real mathematics. But it means a bigger pile isn't a better chance. Tomorrow: how does one lemma get proved?
  - Framing. No count of lemmas favors either answer (tour, RESEARCH.md F0.1). A proof by cases checks each case; the four color theorem was proved that way (F8.1).

## What each mark means

- Dots on the rope (0:05): one dot = the number of settled tasks written above them, since midnight, Dec 27, Pacific. Blue left = Equal, red right = Not equal. The knot sits at the two sides' shares.
- Dots in the rectangle: one dot = one unit of the sum 2 + 4 + 6 + 8. Each step adds one row and one column.
- Four boxes: one task each, linked to the bigger task it names in OpenGoat's log.
- The 847 squares: one square = one case of the question. Seven blocks = double scores 3 to 9; across = thresholds 10 to 20; down = 10 to 20 pairs. Filled = a task of its own, proved. Hollow = no task with this wording. Amber = a task not settled yet.
- The pile, dimmed: bright dots = tasks whose description is one of a kind; dim dots = tasks that share theirs with another, numbers aside.
- The big picture: time runs left to right, one column = two hours, from Dec 13, 7:16am to midnight Dec 29, Pacific. Blue up = tasks added for Equal, red down = for Not equal, pale row beneath = for Truth, which re-checks known results. The number of tasks per dot is written on the picture; each column is rounded to whole dots.
