# Sources: d0101, What did 2026 add up to? (Fri, Jan 1, 2027)

Where each line of the narration comes from. Every number is worked out from the data by `_gen/daily.py`, never typed. Generated; do not edit by hand.

## Still unsolved

- **0:05** `a1` P vs NP began 2026 unsolved, and it ends 2026 unsolved. But the year's biggest news lands right on our map. Let's see where.
  - tour/RESEARCH.md F0.1: no accepted proof either way; looked at again before publishing. The two pieces of news: F0.7 (October) and F0.10 (November). The map: OpenGoat's record of Dec 12.

## October

- **0:15** `b1` Start with October. Two AI labs claimed a faster way to solve SAT, a puzzle most experts believed must be very slow. One of not equal's roads starts from that belief.
  - F0.7: OpenAI and Anthropic, preprints of late October, both presented Oct 26: 3-SAT in 2^O(n log log n / √log n), which would refute the Exponential Time Hypothesis (ETH). Most experts believed ETH; it was never proved. The road (F10.13): [og-56fe520bb8cc](https://opengoat.com/lemma#og-56fe520bb8cc), the question "ETH against our target", with 26 claims directly under it on the map.
- **0:27** `b2` In December, the agents checked where it leads. If SAT is that slow, then P is not NP. But if the labs are right, SAT isn't that slow, and this road is closed.
  - [og-d2582ed96c67](https://opengoat.com/lemma#og-d2582ed96c67), checked in Lean on Dec 11: ETH implies P ≠ NP. The step is classical (Impagliazzo and Paturi, 2001) and stays true; OpenGoat's own note calls it conditional on ETH, "which nobody has proved". If ETH is false, the step says nothing about P vs NP. Not equal has other roads.
- **0:37** `b3` Right beside it is a claim that needs the opposite: a faster way to solve SAT. So the same news would close one road, and open another, toward a smaller goal.
  - [og-8e0debb94c30](https://opengoat.com/lemma#og-8e0debb94c30), open on the map of Dec 12: "3-SAT in time 2^(eps m) for every eps > 0 puts a language of E with an NP oracle outside linear circuit size", from Williams (2010), Theorem 6.1, "premise NOT known to hold". OpenAI's preprint uses its result as that premise (F0.22). The goal is smaller: it's about a larger class than NP, and small circuits only. On Dec 13 OpenGoat replaced this claim with a longer outline.

## November and December

- **0:49** `c1` In November, the same labs claimed to settle a cousin of P vs NP, about arithmetic. One of not equal's broad questions asks exactly that. If they're right, the answer is yes.
  - F0.10: both labs posted proofs of VP ≠ VNP on Nov 23, checked in Lean; F0.11: no human check was reported. [og-ecc34277ca1d](https://opengoat.com/lemma#og-ecc34277ca1d) asks: "Does the permanent need superpolynomial arithmetic circuits or determinant size (VP versus VNP)?" It was still open at the pause. F0.24: the Computational Complexity blog (Lance Fortnow and William Gasarch) named it the result of the year on Dec 16.
- **1:00** `c2` In the last days of December, two papers claimed a new limit. Some problems are too hard for small, shallow circuits that take majority votes. But those problems go far beyond NP. This open question asks it of NP itself.
  - F0.23: JetBrains Research, about Dec 25 (NSUBEXP not in NC1), and Shiva Kintali, Dec 26 (NEXP not in TC0, NSUBEXP not in NC1). Both were made with AI, and we've found no word that experts have checked either. TC0 = small circuits of constant depth built from majority gates. NEXP and NSUBEXP are far bigger classes than NP. [og-5469fbf2eeba](https://opengoat.com/lemma#og-5469fbf2eeba), open when read Dec 30, with 86 claims directly under it on the map: "Constant depth circuits of majority gates (TC0) are the smallest class with no superpolynomial floor known for NP", and it asks what "would magnify to NP outside TC0".

## What it moved

- **1:14** `d1` None of this settles P vs NP. But it moved one expert. Scott Aaronson was 97 percent sure of not equal. After October he said 95. After November, 96.
  - F2.15, read on his blog, Nov 24, 2026: his confidence in P ≠ NP, "which I'd lowered from 97% to 95%" after the October result; after November's, "I'm now back up to 96%." F0.13: VP ≠ VNP isn't known to imply P ≠ NP.
- **1:26** `d2` OpenGoat's agents checked about 304 thousand claims before they paused on December 29th. But more isn't the same as closer.
  - OpenGoat's own total, one point for each of our 22 readings: 8,101 on Nov 25, Pacific, and 303,861 at the pause. The total counts every program, and it includes claims that repeat one another.
- **1:37** `d3` Experts name milestones on the way. Here are open questions about two of them. We've found none of the milestones reached in the record.
  - Section 6 and F7.11: NEXP not in P/poly, NP not in ACC0, long Frege proofs, and whether MCSP is NP-hard. The two on the map: [og-1e446bfdea06](https://opengoat.com/lemma#og-1e446bfdea06) (proof complexity) and [og-da3fc8edc664](https://opengoat.com/lemma#og-da3fc8edc664) (the minimum circuit size problem), both still open at the pause. We looked in the titles and summaries of the record's articles, and look again before publishing.
- **1:45** `e1` Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: whose ideas are on this map?
  - Where to find it.

## What each mark means

- The field: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Every mark is explained in v9/sources.md.
- The year line: January to December, to scale. A tick = an event on its day. An amber line joins a piece of news to the claim it touches.
- A lit group: a question and the claims directly under it on the map. Amber rings: the claims the voice is on.
- The curve: OpenGoat's own total of checked claims, one dot for each reading we saved, with straight lines between them. Dashed = Dec 6 to 23, when we saved none.
- The three percentages: one person's confidence that P is not NP, in his own words. Not our score, and not a poll.
