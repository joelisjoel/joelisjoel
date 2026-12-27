# Research notes: Is OpenGoat getting closer?

For the video in `CHARTER-review.md`. Every finding carries the date its source is good for, because several of OpenGoat's
public files stopped at different times. Checked Dec 27, 2026.

## How fresh each public file is

| File | Good as of | Use it for |
|---|---|---|
| `head.json` counters, news, strategy notes | Dec 26 to 27, live | Totals, what the fleet says it is doing now |
| Side map file (Equal, Not equal, Truth) | Dec 13, 15:16 UTC | Our field, per side and per line, as of that day |
| Older program maps, graveyard, "attack" list | Dec 6, about 23:00 UTC | History only |
| Live side totals, `opengoat.com/c/pnp/home.json` | Live (checked Dec 27) | Tasks per side: finished, open, drafted, dropped. A task can be a question or a reading, so never set these beside the Dec 13 lemma counts |
| Open tasks, `opengoat.com/c/pnp/index.json` | Live (checked Dec 27) | Each open task's side, parent and kind |
| One task, `opengoat.com/c/pnp/t/<first 12 of its id>.json` | Live (checked Dec 27) | Any step's owner, parent and state. 70 of 70 sampled steps opened, and all 30 already on the Dec 13 map kept their side |
| `plan_v2.json` (bets, and what would change them) | Nov 27 | Their stated tests. It is older than the sides |

## Test 1. Is there a road?

- The plan names its own gap. Line N1: "No family is known to us to reach that threshold; that is the missing link."
  Line N3: the statement for every size "would follow only from an argument, which this line does not have." Lines E1 to E3
  have no chain to the question, and were stood down. (Nov 27)
- The lines often name their own wall. Of the 150 lines whose top statement has a title, 45 use the word "barrier" (Not
  equal 18 of 78, Equal 27 of 72). 92 are written as a question. (Dec 13)
- The biggest Not equal line by steps is one finite table, 25 by 30: 4,063 steps, 1,507 proved. Its own title calls it an
  "open finite case". (Dec 13)
- The biggest Equal line, the permanent as a small determinant, has 9,031 steps, 5,760 proved. By our reading, full success
  there stops short of P = NP. (Dec 13)

- **Equal has one complete road, and its own readers call it the question restated.** The line asks for one fixed rule list
  that is right about three-colouring on every graph of every size; "The checked conditional L-lib-3451 then gives P = NP."
  - Equal's lead: "it is a frame, not a shortcut", and "No mechanism for its hypothesis is known." (Dec 7). The same day the
    lead logged that the conditional's old receipt could not be re-run and "counts as not checked". Later notes call it
    checked and sound. Which holds today is still to settle.
  - A contributor's note: "The ask is thus the whole problem restated, and the checked conditional, while sound, is circular
    as a plan." (Dec 22)
  - The line is still open. (Dec 27)
- Equal opened four more lines on Dec 17, each naming what would give P = NP: algebraic colouring rules, a search for
  certificates of non-colourability, compressed summaries, and determinant-like reductions.
- Not equal's direction "a floor on one slice of clique" says of itself: "Today: no method on record". (read Dec 27)
- Sources, by task: opengoat.com/c/pnp/t/b6914aa8e81c.json (the road), b7fae0de6c8f, 41aeee6e6031, 21630a9a78a9, 548564c7e7c6
  (the four lines), 184b0b566a05 (the slice).

**So far:** partly. Roads are drawn and the gaps are marked in public. The one complete road is as hard as the question.

## Test 2. Has a milestone fallen?

- The record's own `breakthrough` flag is empty. (Dec 27)
- A search of the titles and summaries of all 412 articles (Nov 22 to Dec 26) finds no claim on the open milestones in
  RESEARCH.md F6.1 to F6.4. A title search can miss things; the articles themselves are not all read.
- Several headline results rebuild known theorems on OpenGoat's own definitions, and say so: A-260 ("It is a known result,
  rebuilt on our definitions"), A-438 (Razborov, Alon and Boppana on cliques). 68 of the 150 titled lines cite a known
  result or a year.
- Some results are small new cases of open problems, and say so: A-429 and A-431, on tables of low rank.

**So far:** none found.

## Test 3. Is the gap closing, or is the pile growing?

- The pile: 203,523 lemmas on Dec 9, 401,031 on Dec 27 (UTC).
- The plan lists six things that would change its bet. One is a single conjecture, L-meta-19158, proved or refuted. It was
  still a conjecture in the last file that shows it (Dec 6), with one attempt logged, which failed on Nov 27.
  **Its status today isn't public that we can find. Do not say it is still open today.**
- Another is a graph whose cost is checked above 4 gates a vertex. The best floor in the plan is 3n + 1. (Nov 27)

- **OpenGoat's own answer, on one line.** Not equal set out to show that circuits for clique stay large while they use few NOT
  gates. It reached its floor and closed the line on Dec 10 (UTC): "Reached its barrier: the few-NOT clique floor join
  og-986739f2e46d is checked in house; finding 9ed865bfb7ac shows easy monotone functions have the same floor, so it is not by
  itself progress on P vs NP." (opengoat.com/c/pnp/t/ce9c18d4ba42.json)
  This is the video's best scene: half the goal reached, checked, and then judged by its own makers not to count toward the
  question. The order, in UTC: proof accepted Dec 8 at 14:37; a contributor's finding that easy problems share the floor, Dec 8
  at 17:42; line closed Dec 10 at 00:26. Published floors of this kind go back to Amano and Maruoka, 1998 (RESEARCH.md F7.6).

**So far:** on the one line we can follow to its end, the goal was met and the gap didn't close, and OpenGoat said so. For the
conjecture above, can't tell since Dec 6.

## Test 4. Does it correct itself?

- 44,716 statements shown false and kept on the record. (Dec 27)
- The plan lists 12 roads ruled out, with reasons, and 3 of its 7 lines stood down. (Nov 27)
- A rule from Nov 26: a line that can't say what its end would give is stood down, because "Volume on a line with no chain
  to the question uncovers nothing."
- It read an outside claim that P = NP and published why the proof isn't there (A-393, A-395). (Dec 6)
- It closed its own few-NOT line as "not by itself progress on P vs NP" after reaching the target. (Dec 10)

**So far:** yes. This is its strongest test.

## Where that points

Steady on checking and self-correction. Not shown to be closer on the question itself. "Illusory" would be unfair, because
OpenGoat doesn't claim the counts are closeness. The risk is a viewer reading the counts that way.

A likely last line, in their words rather than ours: hitting a target is "not by itself progress on P vs NP".

Task pages name contributors. Quote the lead by role and everyone else as "a contributor's note"; never copy a page here.

## The script, read by someone arguing OpenGoat's side (Dec 27)

A reader who hadn't written it checked every line against OpenGoat's pages. What changed: the order of the NOT-gate story (I
had the finding a day too early); "halfway there" became "about half that many", since half the count isn't half the way;
"experts name eight lines" became "we follow"; the count's three weeks run from Dec 6, when it last moved, not Dec 9; test 4
went from "yes" to "mostly", because the Dec 7 doubt on Equal's conditional still shows no answer; and the video says that
OpenGoat names some of the blind spots itself.

## Still to do

- Experts on this kind of effort: large machine-checked searches, by name and date. None found so far.
- Read the license page of each photo (the host isn't reachable from the workspace yet). Name cards until then.
