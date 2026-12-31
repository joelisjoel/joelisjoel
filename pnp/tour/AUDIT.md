# Audit, Dec 29: every number that could mix up a score with a count

**Why.** Three errors had one cause. The tug of war page's **end zone** is a score: proved claims whose service is 0.12 or more, which means close under a strong open claim. Texts called it
"proofs under an open claim", and called everything outside it "nothing open resting on it". Both are wrong.

**The three plain counts, on the field of Dec 12** (from `data/field_1212.json`; service above 0 is a lower bound, because the rows are rounded):

| Basis | Equal (13,224) | Not equal (12,332) |
|---|---|---|
| End zone (score, service 0.12 or more) | 3,617 | 6,267 |
| Directly under an **open** claim | 3,732 | 7,011 |
| Directly under an open or blocked claim | 3,833 | 7,043 |
| Any open or blocked claim above it, near or far | at least 5,362 | at least 9,149 |

**What was checked.** Every line said and every label drawn in the live videos (chapters 0 to 6, the two-minute video, the review, the dailies of Dec 29 and 30), the tour page, the tug of war
page and the project page's text, for "in play", "in the stands", "end zone", "service", "under", "resting", "holding" and every count.

| Where | What it says | Basis | Verdict |
|---|---|---|---|
| Chapter 4, 0:42 (voice, card, marks) and its page point | 6,267 and 3,617 "under a claim still open" | end zone | **Wrong label.** Now 7,011 and 3,732, directly under an open claim |
| Chapter 5, 0:31 | "almost nine in ten are still in play" | end zone | **Undercounts.** Plainly at least 97% |
| Chapter 5, 0:46 | "two in three are in the stands … with nothing open resting on them" | end zone | **Wrong.** At least 83% are in play |
| Chapter 5, 1:38 | "almost none are still in play" (existence, 6 of 147) | end zone | Holds plainly too: at least 8 of 147 (5%) |
| Chapter 5, 1:48 (chart) | bright = in play | end zone | **Undercounts.** Redrawn with the plain count |
| Chapter 5's page point | 88%, 35% and 37% in play | end zone | **Undercounts.** Now at least 97%, 83% and 60% |
| Two-minute video, 0:53 (label) | 3,617 and 6,267 "proved, holding up open claims" | end zone | **Wrong label.** At least 5,362 and 9,149 |
| Project page, the field's description | "Proved lemmas that open work still rests on hold the end zones. The rest …" | end zone | **Loose.** Now "close under a strong open one" |
| Two-minute video, 0:55 | rests on 118 others, all but six proved | direct, from the record | Right |
| Chapters 2 and 3 | "round = in play, square = in the stands", in the source notes only | the page's zones | Now names the zones |
| Chapter 2 | how many of each rung are in play, in the research notes only (F10.1) | the page's zones | Not shown or said; the note now names the zones |
| Review, 0:44 | about 3,500 and 2,800 "proved steps" | all proved steps, Dec 13 | Right |
| Chapters 0, 1 and 6, and the live rope | proved, checked and settled counts | OpenGoat's own totals or log | Right |
| Tug of war page | "in service", with the 0.12 cutoff explained | end zone, named | Right |
| Dailies of Dec 29 and 30 | tasks settled and added; 51 lemmas under one question | log; direct | Right |

**The rule from now on.** A label names its basis: end zone, directly under, or anywhere under; open only, or open and blocked. "In play" means the plain count unless the text says "the page's zones".

**Fixed in the videos, Dec 29.** Chapter 5 and the two-minute video were cut again the same day, in place. Chapter 5 now says "nearly all of them are still in play" (0:31), "more than four in
five are still in play. But over half of those sit further back, holding up weaker claims" (0:45) and "at least six in ten of its claims are still in play" (1:35), and its chart is drawn with
the plain count. The two-minute video's label now says "proofs near a strong open claim". Both corrections stay on the page, dated.

## Later the same day: the map itself ran behind

**What was wrong.** The checks above trusted OpenGoat's map of Dec 12 for which claims were open. A random sample of 60 showed that many had already closed on their own pages. So all 2,831 claims the
map calls open or blocked were read, one page at a time (RESEARCH.md F9.11; the list is `status_1212.csv`, ids only; the rebuild is `pipeline/fix_tug_status.py`, which first makes the published field
again from its parts, to show the method changes nothing by itself).

**The moment.** The file is stamped 19:36 UTC, but shows the record at 12:56 UTC (4:56am PT). Statuses are taken at 12:56, for both sides alike.

**The rule.** Closed = a dated verdict (proved or refuted) or a dated conclusion on the claim's own page by then, whichever came first. No date (moot, or settled by being split up) = still open, and counted.

| On the field of Dec 12 | Equal: was | Equal: is | Not equal: was | Not equal: is |
|---|---|---|---|---|
| Open | 619 | **168** (23 undated) | 1,092 | **737** (175 undated) |
| Blocked, drawn as pulling at a sixth | 976 | **0** | 144 | **0** |
| Pull (our score) | 168 | **38** | 265 | **170** |
| End zone (score) | 3,617 | **3,467** | 6,267 | **6,242** |
| Results directly under an open claim | 3,732 | **3,285** | 7,011 | **6,900** |
| Results with any open claim above | 5,243 | **4,934** | 9,123 | **9,180** |
| Largest lines, in play | faster algorithms 60%, existence 5% | **37%, none** | Williams 97%, direct 83% | **97%, 71%** |

**The range.** If all 198 undated claims had closed by 12:56, the pull would be about 32 to 115, and the results directly under an open claim 3,065 and 6,299. The shares in play would move by less than one point. Either way Not equal pulls about four times as hard on this map: 4.5 times, or 3.6.

**Two wrong turns on the way, kept here so they aren't taken again.** (1) Counting closings up to the file's stamp, 19:36, on a map that stops at 12:56. (2) Taking the later map's "last changed" time as
the moment a claim closed: for a moot claim it is only when the claim was filed. Both were caught in review.

**Every place that uses the field's open claims or its score**

| Where | What changes |
|---|---|
| Tug of war page (the field, its replay and the text under it) | Dated notice first, then the field and its replay redrawn |
| Two-minute video, 0:46, 0:53, 1:52, and the knot in every shot | Dated note, then a new render. No spoken line changes |
| Chapter 4, 0:42 | "nearly 7,000 of its results" and "about 3,300", in place of "over 7,000 of its proofs" and "about 3,700" |
| Chapter 5, 0:31 to 1:55 | "about seven in ten", "over a third" and "none", in place of "more than four in five", "at least six in ten" and "almost none" |
| Chapter 0, 2:26 | "757 to 636" is the pull on the map of Dec 13, which ran behind in the same way. Dated note now, a new line at its next cut |
| Chapters 2 and 3 | No count of open claims is said or shown, but the field is in every shot and the knot on the title card, the first shot and the closing shots. It sat 22% of the way toward Not equal and is 64%. Re-rendered the same evening, with a dated note |
| Chapter 2, 1:32 | "red = proved", on 18 of the 25 lines. By the claims' own pages 16 were proved and two had an accepted answer. Now "red = has a result", on 20 |
| Chapter 6 | The field is its closing shot (2:53), knot included, and stands dimmed behind its end card. Re-rendered with chapters 2 and 3 |
| Chapter 1's new cut and the dailies from Dec 30 | Rendered from the corrected field |
| The review | Doesn't draw the field. It counts proved steps on the map of Dec 13 (about 3,500 and 2,800); a map that ran behind can only make those too low |
| The daily of Dec 29 | Counted from OpenGoat's log, not from this map |
| Project page | "265 to 168" is now "170 to 38", dated |

**What this table first got wrong.** Until the evening of Dec 29 it filed chapters 2 and 3 as a backdrop that could wait for their next render, and said chapter 6 showed no knot. The knot is a statement about the two sides, whether or not a number stands beside it, and chapter 6 shows it. A question about posting those chapters led to a second look, at frames of the live videos instead of the scene code.

**The rule from now on.** A status read from OpenGoat's map is checked against the claims' own pages before it is said or drawn, at the moment the map shows, not the one on its stamp. And when the field changes, every live video that draws it is checked by its frames.

## Dec 30: the claims the map called proved

The rule above was still missing one group: the 19,110 claims the Dec 12 map called proved. It came up while checking the 147 claims behind the daily of Jan 7: one drawn as a result had been closed as
"superseded". That one does carry a proof, but looking for others like it found 21 that are drawn wrong (RESEARCH.md F9.14, `tour/results_odd_1212.csv`): 17 were still open that day, and 4 had been shown false.

| Where | What changes |
|---|---|
| Tug of war page | A dated line under "What we corrected on Dec 29", with the list. The 21 marks are redrawn at the field's next rebuild |
| Tour page | Its note of Dec 29 says "It was 905" and links to that line |
| Daily of Dec 30 | Says "905 claims were open"; at least 922 were. Named in the same line |
| Chapter 0's next cut | Shows the result counts to the nearest hundred, 9,400 and 10,500, before it goes out |
| Daily of Jan 3 | "About 20,000" holds. Its sources name the 21 |
| Tour stops and every other daily | None of the 21 is singled out |

**Added to the rule.** Look up what the map calls proved as well as what it calls open, starting with the claims that were split.
