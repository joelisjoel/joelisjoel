# Sources: d0110, What can't circuits do without “NOT”? (Sun, Jan 10, 2027)

Where each line of the narration comes from. Every number is worked out from the data by `_gen/daily.py`, never typed. Generated; do not edit by hand.

## Circuits without NOT

- **0:05** `a1` P vs NP asks if finding an answer is harder than checking one. This is our map of what OpenGoat's AI agents claim, on both sides.
  - The tug of war page's field (joelisjoel.org/projects/pnp/tug/), OpenGoat's record of Dec 12. The question in one line: tour, RESEARCH.md F0.1.
- **0:15** `a2` At least 168 claims ask what a circuit can do without NOT, the part that turns a yes into a no.
  - 68 of Equal's claims and 100 of Not equal's are about circuits with no NOT gates, about how many a circuit needs, or about the bridge between the two; each was read by eye (RESEARCH.md F10.23).

## Does a party need NOT?

- **0:22** `b1` Six people are at a party, and a line joins two friends. Can everyone pair up with a friend? Here, no.
  - The perfect matching question. Persons one, two and three have the same single friend, so at most one of them can pair up; checked by trying every pairing.
- **0:29** `b2` Add one friendship, and now they can. Add more, and they still can. A yes never turns back into a no.
  - Such a question is called monotone. For six people this was checked on all 32,768 possible parties.
- **0:36** `b3` So a circuit shouldn't need NOT here. Does it?
  - Any monotone question can be answered by some circuit of AND and OR gates; what changes is how big it has to be.
- **0:41** `b4` It does. With NOT, there's a fast way, even for huge parties. Without it, there is none. That was proved in 1985.
  - Fast = a polynomial number of steps or gates. The fast way: Jack Edmonds, 1965. Without NOT: Alexander Razborov, 1985, more than any fixed power of n; in 2025 Cavalar, Göös, Riazanov, Sofronova and Sokolov made it exponential (RESEARCH.md F10.23).

## The way across

- **0:49** `c1` So a limit without NOT is real, but it can vanish once NOT is back. And real computers have NOT.
  - The gap is known to be exponential: Eva Tardos, 1988. On the map: og-d76421f4af74 (https://opengoat.com/c/pnp/t/d76421f4af74.json): "Tardos 1988, the result against our monotone line: a function in P whose monotone circuits need exponential size. State it on our monotone record and ..."
- **0:55** `c2` There is one way across. Fix the number of friendships at exactly six. Now NOT hardly helps. The agents proved that step, on both sides.
  - Known since Berkowitz, 1982: on inputs with a fixed number of ones, circuits with and without NOT differ in size by at most a fixed power of n. Equal: og-fcffdbe7f8b4 (https://opengoat.com/c/pnp/t/fcffdbe7f8b4.json), proved Dec 10. Not equal: og-14058a43bf43 (https://opengoat.com/c/pnp/t/14058a43bf43.json), proved Dec 8.
- **1:04** `c3` So take a hard puzzle in NP, and fix its count. Prove that without NOT, every circuit for it is huge. Then P is not NP.
  - If the puzzle with its count fixed needs more than any fixed power of n gates without NOT, it needs that many with NOT, so it isn't in P. Some NP-complete problems keep this form (Savage, Models of Computation, ch. 9).

## Still open

- **1:13** `d1` Both sides asked how far anyone has got. Not far: the proof of 1985 stops working when the count is fixed.
  - Equal: og-fa5e80978a21 (https://opengoat.com/c/pnp/t/fa5e80978a21.json), closed Dec 14 as a survey that "reports linear lower bounds". Not equal: og-1c232e68fd92 (https://opengoat.com/c/pnp/t/1c232e68fd92.json), closed Dec 20 with the "exact breakpoint of Razborov's method". Both were open on our map of Dec 12.
- **1:21** `e1` Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: how can a faster program prove a limit?
  - Where to find it.

## What each mark means

- The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score; the shaded bands hold proved claims, and the stands at the edges hold claims with nothing open directly above them. Every mark is explained in v9/sources.md.
- Lit: the 168 claims on this idea. An amber ring = a claim the voice is on.
- The party: one dot = one person, one line = two friends, a thick amber line = a pair. The six people are made up.
