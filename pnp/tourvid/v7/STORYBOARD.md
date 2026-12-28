# Explainer v4: the tour in three minutes (storyboard)

Backlog 11. A storyboard only: nothing is rendered, shared or published before Joel has listened to the seven
chapter videos (v0–v6). His notes on those come first, and they will change this.

## What it is for

The seven chapter videos go deep, about three minutes each. This is the front door: one video for someone who will
watch only one, carrying a single question from start to end and pointing to the chapters at the close. Once Joel
says yes, it would replace the tug-of-war explainer (`../../explainer`, v3) as the P vs NP item's main video.

**The question it carries:** if almost every expert bets on not equal, why can't anyone prove it, and what would it
take?

## Rules it inherits

- Every line below reuses wording already in the chapter scripts (`../_gen/scripts.py`) or the tour page, with the
  same research fact (`../../tour/RESEARCH.md`, ids in brackets). A number on screen is computed from `tour.json` when
  the video is built. Words for numbers in the narration are filled in from the data the same way.
- Never say any count of steps proves either side. "Most likely to succeed" is what experts say, with a source.
- Names are said with the same overrides as the chapters (the SAY list in `scripts.py`).
- Pace and room to watch, from Quality's notes on the chapters (backlog 8c): at most 150 words a minute of runtime,
  the voice on for no more than about 85% of the video, and a hold of 2 s or more after each big reveal. Captions
  inside title-safe. The house encode and the casting decision carry over from 8c.

## Budget

180 s in all. 367 words of narration (measured on the draft below), about 152 s of voice at 145 words a minute (84%),
leaving 28 s for the title, holds and end card; 122 words a minute of runtime.

| # | Beat | Time | Words | Picture (reused unless marked new) |
|---|---|---|---|---|
| 0 | Cold open: the rope that hasn't moved | 0:00–0:14 | 28 | **New**: the knot's path since Dec 7 (the tour page's chapter 0 trace, from `tug_hist.json`), ending on the still line; then the series title card |
| 1 | The question | 0:14–0:36 | 42 | v0 c0 (check vs find, the prize); v0 c1 (claim cards land around the empty question) |
| 2 | Two kinds of proof | 0:36–1:00 | 48 | v1 c1 (one key, every lock); v1 c2 (the wall that must stop every key) |
| 3 | The case for not equal | 1:00–1:27 | 48 | v2 c0 (the three polls as bars); v2 c2 (the ladder, climbing to the 1987 rung); v2 c3 (three barriers) |
| 4 | The case for equal | 1:27–1:51 | 52 | v3 c1 (the map of problems, ending on "none crossed the wall"); v3 c2 (exists, but unknown) |
| 5 | How the styles differ | 1:51–2:15 | 55 | v4 c1 (the bolt, and the heap of steps shown false); v4 c0 (the staircase stopping below a barrier) |
| 6 | The champion lines | 2:15–2:39 | 51 | v5 c0 (the eight lanes, each stopping at a wall); v5 c3 (where the fleet works, reordered) |
| 7 | What would answer it, and the way in | 2:39–3:00 | 43 | v6 map.js (the map of what would answer it); then a **new** end card: the seven chapters as stops, each with its title |

## Narration (draft)

**0. Cold open**
- Since December 13th, this rope has not moved. [tour.json history, record_last_change]
- On one side, AI agents trying to prove P equals NP. On the other, agents trying to prove it doesn't.
  [F0.18: OpenGoat, a project by Ami & Lior, checked in Lean]
- *(hold on the still line, 2 s; title card)*

**1. The question**
- If an answer is easy to check, is it also easy to find? [F1.1]
- Stephen Cook posed it in 1971. Solving it is worth a million dollars. [F1.2, F0.3]
- This autumn, AI systems posted proofs of old problems right next to it. Not this one. [F0.1, Aaronson Oct 7]

**2. Two kinds of proof**
- Equal needs one thing built: a fast method for one problem, SAT, proved right on every input. [F1.7, F1.3]
- That one key would open tens of thousands of locks at once. [F1.6]
- Not equal needs a wall that stops every fast method there could ever be, including ones nobody has imagined. [F1.7]
- *(hold on the wall, 2 s)*

**3. The case for not equal**
- Most experts bet on not equal: 88 percent in the 2019 poll. [F2.1, F2.2]
- But a proof means climbing a ladder of ever stronger circuits, and for NP itself the highest rung proved is from
  1987. [F2.23]
- Three barriers, each a theorem about proofs themselves, explain why the usual tools stall. [F2.16–F2.18]

**4. The case for equal**
- The case for equal is humility. Problems that looked hard have fallen before: linear programming in 1979, testing
  primes in 2002. [F3.3, F3.4]
- But none of the surprises reached an NP-complete problem. *(hold on the wall, 2 s)* [F1.6; open]
- Donald Knuth believes P equals NP in a strange way: a fast method exists, but the proof will almost surely be
  nonconstructive. [F3.7]

**5. How the styles differ**
- So the two sides fight differently.
- An Equal attempt dies in an instant, by one input it gets wrong. In OpenGoat's record, Equal's steps were shown
  false six times as often as Not equal's. [tour.json: refuted counts, computed]
- A Not equal attempt rarely dies. It stalls, against a barrier. [F4.2]
- That gap is about style, not about who is right.

**6. The champion lines**
- Which lines might break through? [F5.7]
- Richard Lipton named Ryan Williams' method, which turns faster algorithms into lower bounds, the best chance.
  [F5.4, F2.28]
- Ketan Mulmuley expects geometric complexity theory to be the technique. [F5.5]
- In OpenGoat's record, Williams' method carries the most work. None of these lines has a known route to the end.
  [tour.json champions; F0.1]

**7. What to watch**
- Three things to watch: human experts confirming November's proofs that VP is not VNP, a cousin of our question; the
  next rung of the ladder; and any change in either side's map. [F6.5, F0.13, F6.2, tour.json]
- The rope measures effort, not truth. [tour page, chapter 0]
- Seven short chapters go deeper. *(end card: the seven stops)*

## Open points

- After Joel's listen: carry over whatever he says about pace, the voice and the music before any scene work here.
- The new cold open and end card need building; everything else is re-keyed from the chapter scenes to these lines,
  so this is mostly a voice, re-key and encode job (about one iteration once the chapters are final).
- The two "new" pictures should match the tour page's chapter 0 trace and the chapter route in v0 c3.
