# Sources: d1229b, Where did the new work go? (Tue, Dec 29, 2026)

Where each line of the narration comes from. Every number is worked out from the data by `_gen/daily.py`, never typed. Generated; do not edit by hand.

## The map

- **0:05** `a1` P vs NP asks if finding an answer is harder than checking one. This is our map of what AI agents had claimed about it by December 12th, on a project called OpenGoat.
  - The tug of war page's field, corrected Dec 29. OpenGoat (opengoat.com/pnp) is a project by Ami & Lior. The question in one line: tour/RESEARCH.md F0.1.
- **0:17** `a2` From December 13th through the 28th, they added 195,000 new tasks. Each one names the question it's for, and here is where they land. A bigger circle means more new work.
  - 194,996 tasks added from Dec 13, 7:16am to midnight Dec 29, Pacific: Equal 75,894, Not equal 73,692, re-checks of known results 45,182, on none of the three 228. From OpenGoat's public log (opengoat.com/c/pnp/events.json). Where each one lands: pipeline/daily_where.py: each task names its parent in the log; climb until a claim on the field, or a question filed straight under a main question since. 49,899 of Equal's and 31,781 of Not equal's land on a claim that is on the field.

## The biggest circle

- **0:29** `c1` Equal's biggest circle is one question. It drew 26,000 new tasks, about a third of everything equal added.
  - Task eee0c8bd0944 (https://opengoat.com/c/pnp/t/eee0c8bd0944.json): 25,991 of Equal's 75,894 new tasks (34.2%) climb to it before they meet any other claim on the field.
- **0:37** `c2` It asks if a tiny program can check a list of colors. Every row has to match one color, or be crossed out. And the program may read each bit at most twice.
  - Its own words: "A unit triple t selects a colour. Each of m rows has deletion bit d and a unit triple p, except that at most one p may be zero at an unknown position. Can a signed integer acyclic graph accept by nonzero path sum exactly when every row has d=1 or p=t? Read each d once before and once after the selectors and every other bit at most twice. Construct for all m or refute." Our plain words: program = the signed acyclic graph; crossed out = d is 1; matches = p is t. The one row that may have no color is on screen, not in the line.
- **0:48** `c3` After all that work, it's still open.
  - Its page says "open", with no result: read Dec 29 (tour/open_at_pause.csv) and again Dec 30, 12:25am Pacific.

## The biggest pile

- **0:51** `d1` Not equal's biggest pile is a puzzle. Can fourteen rectangles cover every empty square in this table? It drew at least 19,000.
  - The covering puzzle, AG25-COVER-AREA54, top question e69ce9fa40a1 (https://opengoat.com/c/pnp/t/e69ce9fa40a1.json): 19,008 new tasks land on the 60 claims whose saved text names it. At least, because saved texts are cut at 180 characters. The table is the real one, worked out in the scene: 25 points, 30 lines, 150 filled squares. The claim's own words: 'on the 25 by 30 non-incidence table of the order-five affine plane, show fourteen maximal all-zero rectangles, one or more of them of area exactly 54, never cover every zero entry.' So it is one case of the covering question: the one where a rectangle has area 54.
- **1:00** `d2` And 68,000 tasks went to questions so new, they aren't on this map yet.
  - Questions filed straight under a side's main question after our Dec 12 map: 26 of Equal's with 25,987 tasks, and 6,110 of Not equal's with 41,898. Their own first tasks are counted in them.
- **1:05** `d3` Now compare the sides. Half of equal's new work is for just 2 questions. Not equal's half is for 31, even with that whole puzzle counted as one.
  - Groups = the claim on the field or the new question each task lands on, biggest first: Equal 127 groups, 39,142 of 75,886 tasks in the first two (the second is 548564c7e7c6, 13,151 tasks, not on the map); Not equal 6,321 groups with the puzzle's 60 claims as one, half in the first 31 (56 if its pieces count apart).

## What it says

- **1:17** `e0` So equal is digging in a few places, and not equal in many. That's where the agents are looking. It isn't who's right.
  - Framing. No count of tasks favors either answer (tour, RESEARCH.md F0.1).
- **1:24** `e1` Explore the map yourself, at joelisjoel.org/pnp. Next: the agents hit pause.
  - Where to find it.

## What each mark means

- The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12 with statuses corrected Dec 29. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score. Every mark is explained in v9/sources.md.
- A circle on a claim: the new tasks that land on it. Its area is their number, on one scale for both sides, and it grows with the log, in steps of six hours. A claim with no circle got none.
- Amber: the question the voice is on; on the title card, the two places the video zooms into. For the puzzle, all 60 of its claims.
- The strip under the field: one circle per question filed since the map, on the same scale (a circle too small to see is drawn 1.6 pixels wide), biggest first from the middle outward. Its place in the strip means nothing else: these questions have no score yet.
- The list with letters: an example, made up to show the rule. A, B and C stand for the three colors.
- The table: the real one. A row = one of 25 points, a column = one of 30 lines, filled = the point is on the line.
