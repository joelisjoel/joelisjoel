# The daily videos (at Joel's request, Dec 28). One folder a day, d<month><day>, about a minute
# each. Usage, from pnp/tourvid: python3 _gen/daily.py d1229        writes d1229/narration.json (before voicing)
#                                python3 _gen/daily.py d1229 sources writes d1229/sources.md (after voicing: it reads timing.json)
# Every number a line says is worked out here from data/<day>.json, never typed, so a line can't drift from its picture.
import json, os, sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
sys.path.insert(0, '_gen')
n = lambda x: f'{x:,}'
# The look of Jan 1, 2027 (src/tokens.js, applyLook), from the Jan 12 daily on: the map sharp on frame one, grey and white trim, because blue, red and amber mark things on the map.
LOOK = {'look': {'title': 'sharp', 'trim': 'neutral', 'accent': 'white', 'display': 'bricolage'}}

def about(x):   # as said aloud: to the nearest thousand from 10,000 up, the nearest hundred below
    u = 1000 if x >= 10000 else 100; return n(round(x / u) * u)
WORDS = 'zero one two three four five six seven eight nine ten eleven twelve'.split()
LOG = "OpenGoat's public log (opengoat.com/c/pnp/events.json)"
task = lambda i: f'https://opengoat.com/c/pnp/t/{i}.json'

def part_of(share):   # a share as said aloud, and only if it is within 2.6 points of the count
    F = {0.2: 'one in five', 0.25: 'one in four', 0.3: 'three in ten', 1/3: 'one in three', 0.4: 'two in five', 0.45: 'nine in twenty', 0.5: 'half', 0.55: 'eleven in twenty', 0.6: 'three in five', 2/3: 'two in three'}
    q = min(F, key=lambda q: abs(q - share)); assert abs(q - share) <= 0.026, share; return F[q]
def d1229(D):
    T, R, X, P = D['total'], D['rope'], D['example']['lemmas'], D['repeats']; every = sum(T.values()); C = D['example']['climb']
    mins = -(-(max(e['at'] for e in X) - min(e['at'] for e in X)) // 60)
    G = D['cases']['cells']; tasks, done = len(G) - G.count('.'), G.count('p'); share = P['tasks'] / every; assert D['cases']['side'] == 'ne' and len(G) == 847
    part = part_of(share); G2 = [sum(c[i] for c in D['again']) for i in range(3)]
    return {'title': 'Where did the new work go?', 'day': 'Tue, Dec 29, 2026', 'chapters': [
      ('c0', 'Since Sunday', [None,
        ('a1', f"Since Sunday, Equal has settled {n(R['eq'])} tasks, and Not equal {n(R['ne'])}. But whose side is the new work on?",
         f"Counted by this project from {LOG}: tasks settled from midnight Dec 27 to midnight Dec 29, Pacific (pipeline/settled_log.py). A settled task has its result: a proof, a refutation or an answer.")]),
      ('c1', 'Our own map', [
        ('b1', "OpenGoat used to publish a map of that. It stopped changing on December 13th. So we built our own.",
         "The map file (data.pequalnp.com) last changed on Dec 13, 2026, 15:16 UTC, as this project's saved copies show."),
        ('b2', "Take one lemma from yesterday. Add two, four, six, eight. That makes twenty, which is four times five. It works however far you go, and it's proved.",
         f"Task {X[0]['id']} ({task(X[0]['id'])}), marked proved on Dec 28: \"{C[0]['plain']}\" The arithmetic is checked by pipeline/daily_map.py for the first 200 cases."),
        ('b3', "OpenGoat's log says what it's for: a question about how tangled some graphs can get. That one is for another: can they be colored fast with three colors? And that one is for Equal.",
         "The chain of parents on the tasks' own pages: " + ' → '.join(f"{c['id']} ({c['kind']})" for c in C) + f". In OpenGoat's words: \"{C[1]['plain']}…\" and \"{C[2]['plain']}…\" Plain words are ours: \"tangled\" stands for treewidth, and the coloring question asks whether that family of graphs can be three-colored in polynomial time.")]),
      ('c2', 'Where it went', [
        ('c1', f"We traced every task added since December 13th like that. {about(every)} of them: {about(T['eq'])} for Equal, {about(T['ne'])} for Not equal, and {about(T['truth'])} for re-checking what is already known.",
         f"{n(every)} tasks added from Dec 13, 7:16am to midnight Dec 29, Pacific: Equal {n(T['eq'])}, Not equal {n(T['ne'])}, Truth {n(T['truth'])}, on none of the three {n(T['other'])}. Counted from {LOG} by pipeline/side_map.py and daily_map.py. Method checked against OpenGoat's last map: the same side for 60 of 60 lemmas picked at random."),
        ('c2', f"But look inside the pile. Our even numbers came with {WORDS[len(X) - 1]} near copies, from other starting numbers. All {WORDS[len(X)]} were proved within {WORDS[mins]} minutes.",
         "Tasks " + ', '.join(e['id'] for e in X) + ", each marked proved on its own page; times from the same pages. A seventh, 40d112bc4def (starting from three), is left out: its page doesn't mark it proved."),
        ('c2b', f"Or take this question, from Not equal. It was cut into {n(len(G))} numbered cases, and {tasks} of them became tasks.",
         f"Task {D['cases']['question']} ({task(D['cases']['question'])}): pairs 10 to 20, double scores 3 to 9, thresholds 10 to 20, so 11 × 7 × 11 = 847 cases. Each task's own words give its case (\"piece 283 of 847 … pairs=13, double=7, threshold=17\"). {done} of the {tasks} are proved, {G.count('r')} shown false, {G.count('o')} not settled."),
        ('c2c', f"In all, about {part} new tasks read just like another one, except for the numbers.",
         f"{n(P['tasks'])} of {n(every)} tasks ({100 * share:.1f}%, {100 * share:.0f}% on screen) share their one-line description with at least one other task added since Dec 13, once every number and task id is taken out; {n(P['wordings'])} descriptions between them. By side: Equal {100 * G2[0] / T['eq']:.0f}%, Not equal {100 * G2[1] / T['ne']:.0f}%, Truth {100 * G2[2] / T['truth']:.0f}%. Their formal statements differ. Counted by pipeline/daily_map.py."),
        ('c3', "Checking cases is real mathematics. But it means a bigger pile isn't a better chance. Tomorrow: how does one lemma get proved?",
         "Framing. No count of lemmas favors either answer (tour, RESEARCH.md F0.1). A proof by cases checks each case; the four color theorem was proved that way (F8.1).")]),
    ], 'marks': [
        'Dots on the rope (0:05): one dot = the number of settled tasks written above them, since midnight, Dec 27, Pacific. Blue left = Equal, red right = Not equal. The knot sits at the two sides\' shares.',
        'Dots in the rectangle: one dot = one unit of the sum 2 + 4 + 6 + 8. Each step adds one row and one column.',
        'Four boxes: one task each, linked to the bigger task it names in OpenGoat\'s log.',
        'The 847 squares: one square = one case of the question. Seven blocks = double scores 3 to 9; across = thresholds 10 to 20; down = 10 to 20 pairs. Filled = a task of its own, proved. Hollow = no task with this wording. Amber = a task not settled yet.',
        'The pile, dimmed: bright dots = tasks whose description is one of a kind; dim dots = tasks that share theirs with another, numbers aside.',
        f"The big picture: time runs left to right, one column = two hours, from Dec 13, 7:16am to midnight Dec 29, Pacific. Blue up = tasks added for Equal, red down = for Not equal, pale row beneath = for Truth, which re-checks known results. The number of tasks per dot is written on the picture; each column is rounded to whole dots.",
    ]}
def d0103(D):   # the daily follows one real mark on the tug of war field (DAWG check, Dec 29)
    import datetime
    from zoneinfo import ZoneInfo
    R, X, Q = D['results'], D['claim'], D['question']; pt = lambda s: datetime.datetime.fromtimestamp(s, ZoneInfo('America/Los_Angeles'))
    E = X['events']; filed, proof, T = E[0]['at'], X['tries'][-1][1], X['tries']; mins = int((proof - filed) // 60); clock = lambda x: pt(x).strftime('%-I:%M:%Sam')
    assert pt(filed).strftime('%b %d %H') == 'Dec 11 07' and pt(filed).minute < 20 and mins == 22 and len(T) == 3 and D['side'] == '1' and D['gates'][6] == 64
    page = task(X['id']); big = 2 ** 59; assert 0.5e18 < big < 0.6e18
    return {'title': 'How does one lemma get proved?', 'day': 'Sun, Jan 3, 2027', 'hold': ['b4', 'c2'], 'chapters': [   # hold: a pause to look
      ('c0', 'One mark', [None,
        ('a1', "P vs NP is one of the biggest open questions in math. Every mark here is one claim in the argument. Let's follow this one, from filed to proved.",
         f"The tug of war page's field (joelisjoel.org/projects/pnp/tug/), OpenGoat's record of Dec 12. The mark is task {X['id']} ({page}), on Not equal's side: \"{X['plain']}\" One of the seven Millennium Prize Problems (tour, RESEARCH.md F0.3).")]),
      ('c1', 'Its story', [
        ('b1', "It's about a row of switches. Count the ones that are on. Is that number odd, or even? The lemma says: flip any switch at all, and the answer changes.",
         f"The task's own words: \"{X['plain']}\" Parity asks whether the number of ones is odd; sensitivity n means each of the n single flips changes the answer. Seven switches are drawn; the lemma covers any number."),
        ('b2', "It's filed on December 11th, a little after seven in the morning. It's picked up, and put back. Picked up again, and put back again.",
         f"The task's own page, times in Pacific: filed {clock(filed)}; taken {clock(T[0][0])}, put back {clock(T[0][1])}; taken {clock(T[1][0])}, put back {clock(T[1][1])}."),
        ('b3', f"On the third try, a proof comes in, {mins} minutes after it was filed. A program called Lean checks every step. Proved.",
         f"Same page: taken {clock(T[2][0])}, proof handed in {clock(proof)}, {(proof - filed) / 60:.1f} minutes after filing; verdict \"proved\", checked with {X['pin']}. The statement on screen is the task's own, in Lean."),
        ('b4', f"It joins {len(Q['deps']) - 1} other proved lemmas, all holding up one open question on not equal's side.",
         f"Task {Q['id']} ({task(Q['id'])}), open in the record of Dec 12, rests on {len(Q['deps'])} claims, all proved, this one among them. In OpenGoat's words: \"{Q['plain']}…\" Plain words are ours: degree measures how simple a rule's formula is, and block sensitivity how easily flips change its answer.")]),
      ('c2', 'What it is good for', [
        ('c1', "And this small fact has teeth. Say you may use only two layers of gates. Because every flip matters, each odd pattern needs a gate of its own.",
         "Worked out here: an AND of switches that is true only for odd patterns can't ignore a switch, because flipping the ignored one gives an even pattern it accepts too. So an OR of ANDs needs one AND for each odd pattern. Every possible AND on up to seven switches is tried in pipeline/daily_claim.py. The mirror image, an AND of ORs, needs one OR for each even pattern: the same number."),
        ('c2', "Seven switches, 64 gates. Sixty switches: more than half a quintillion.",
         f"Odd patterns of n switches: 2^(n−1). For 7, {D['gates'][6]}. For 60, 2^59 = {n(big)}."),
        ('c3', "In the 1980s, mathematicians proved a blowup like that for any fixed number of layers. That limit is real. To show not equal, you could prove one with no cap on layers, for a problem like SAT. Nobody has.", 
         "Furst, Saxe and Sipser (1981) and Ajtai (1983): with a fixed number of layers, parity needs more than polynomial size; Yao (1985) and Håstad (1986) made it exponential (tour, RESEARCH.md F2.21). A proof that SAT has no polynomial-size circuits, however deep, would show P ≠ NP (F2.19). None is known (F6.12).")]),
      ('c3', 'One of many', [
        ('d1', f"Now light up every claim on this map that has a result. About {about(R['eq'] + R['ne'])}, on both sides. Each one is a small fact. No number of them answers the question.",
         f"The same record: {n(R['eq'])} of Equal's claims and {n(R['ne'])} of Not equal's have a result, {n(R['eq'] + R['ne'])} together: the ones in the end zones and the ones in the stands. By their own pages, 21 of those marks don't belong there, 2 of Equal's and 19 of Not equal's (F9.14), so \"about\". No count of lemmas favors either answer (tour, RESEARCH.md F0.1)."),
        ('e1', "Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: how deep does one question go?", 'Where to find it.')]),
    ], 'marks': [
        "The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score; the shaded bands hold proved claims. The amber ring marks the claim this video follows. Every mark is explained in v9/sources.md.",
        'Switches: seven, amber = on. The number under them counts the ones that are on. The line from the ring ties each picture under the field to the claim it tells about.',
        "The line of time: true to scale, Dec 11, 7:15 to 7:45am, Pacific. Amber = the claim was picked up; the ends are lines on the task's own page. The second try lasted five seconds.",
        "Red lines: from the open question to each of the 52 proved claims it names. Many stand almost on top of each other on the field, so they are pulled out into an even column to count: one dot = one claim, the ring marks ours.",
        "The 64 strips: one strip = one odd pattern of seven switches, amber = on, in counting order. Each needs an AND gate of its own.",
        'The last look: lit = every claim with a result, in the end zones and in the stands.',
    ]}
def d1231(D):   # one refuted claim whose idea is right: a missing pair of brackets (pipeline/daily_slip.py)
    import datetime
    from zoneinfo import ZoneInfo
    C, B, Q, H, P = D['claim'], D['sister'], D['question'], D['hall'], len(D['same']['pairs']); clock = lambda x: datetime.datetime.fromtimestamp(x, ZoneInfo('America/Los_Angeles')).strftime('%b %-d, %-I:%M:%S%p').replace('AM', 'am').replace('PM', 'pm')
    k = len(D['known']); assert k == 13 and len(D['rings']) == 168 and 7 < (C['settled'] - C['filed']) / 60 < 8 and round((B['settled'] - C['settled']) / 60) == 9 and clock(Q['closed']).startswith('Dec 12, 12:15')
    return {'title': 'What happens when an idea is wrong?', 'day': 'Thu, Dec 31, 2026', 'hold': ['b3', 'c3'], 'chapters': [
      ('c0', 'One white mark', [None,
        ('a1', "P vs NP is unsolved, and OpenGoat's AI agents argue both answers, one small claim at a time. White marks are claims shown false. Let's see what happened to this one.",
         f"The tug of war page's field, OpenGoat's record of Dec 12. The mark is task {C['id']} ({task(C['id'])}), on Equal's side, refuted. P vs NP is open (tour, RESEARCH.md F0.1).")]),
      ('c1', 'The idea', [
        ('b1', "It's about coloring a ring. You have three colors, and neighbors can't match. And at each dot, one color is banned: green or white.",
         f"The task's own words: \"{C['plain']}\" Plain words and the colors' names are ours: 0 is green, 1 is white, 2 is violet."),
        ('b2', "Ban green everywhere, and two colors are left. Go around three dots, and two neighbors clash. But mix the bans, and it works. That's the claim, for any odd ring.",
         "Same task: the ring can be colored exactly when the bans are not all the same, for every ring of 2k + 3 dots. An odd ring can't be colored with two colors."),
        ('b3', f"We tried every way to ban green or white on rings of three, five and seven dots. All {len(D['rings'])} fit the claim. The idea looks right.",
         f"Tried in full by pipeline/daily_slip.py: 2^3 + 2^5 + 2^7 = 168 patterns; 162 can be colored, and the 6 that can't are the ones with every ban the same. This checks three sizes, not every ring.")]),
      ('c2', 'The slip', [
        ('c1', "But in under eight minutes, it was refuted, because of how it was typed. Here is what it meant. And here is what it says, with one pair of brackets missing.",
         f"Filed {clock(C['filed'])}, refuted {clock(C['settled'])}, Pacific: {(C['settled'] - C['filed']) / 60:.1f} minutes. The formal statement, in Lean: \"{C['lean']}\" In Lean, an arrow binds tighter than \"if and only if\", so \"A → B ↔ M\" is read as \"(A → B) ↔ M\"."),
        ('c2', "So Lean, the program that checks the proofs, read it another way. Now try banning violet everywhere. The rule only speaks about green and white, and in logic, a rule that never applies counts as true.",
         "Lean's grouping, tried on every pattern of three bans on rings of 3, 5 and 7 dots (2,457 in all): it fails on exactly one pattern of each size, violet everywhere. An implication with a false premise is true."),
        ('c3', "But the bans aren't mixed. One side is true, the other is false, and they had to match. One case is enough. The claim is out.",
         "The two sides of the \"if and only if\" differ, so the statement as typed is false. That is the only kind of case that breaks it: with green and white bans it holds, and with mixed bans both sides are true.")]),
      ('c3', 'What happens next', [
        ('d1', f"It happens to famous results, too. At least {k} refuted claims on our map restate published ones. Even a marriage theorem from 1935 failed as typed: it forgot the case with nobody to marry.",
         f"Refuted claims of the Dec 12 field whose own descriptions name the published result they restate, read one by one: {', '.join(i for i, _, _ in D['known'])}. Philip Hall's theorem is task {H['id']} ({task(H['id'])}): \"{H['plain']}\" Tried in full for up to three people and two partners: as typed it fails only when there are people and no partners at all, because it still asks for a partner's name for each."),
        ('d2', "Nine minutes later, a sister claim about the same rings was proved. Soon after midnight, the question behind them both had an answer.",
         f"Both claims were filed under task {Q['id']} ({task(Q['id'])}). Sister claim {B['id']} ({task(B['id'])}), proved {clock(B['settled'])}: \"{B['plain']}\" The question was closed {clock(Q['closed'])}: \"{Q['line']}\""),
        ('d3', f"And most white marks aren't slips at all. {P} of the {D['white']} come from one small question, asked case by case. The agents filed both answers every time, so one of the two had to be false.",
         f"On the Dec 12 field {D['white']} claims are refuted, both sides together. {P} of them, all on Equal's side, answer one question: is a relation exactly the 0/1 points of its hull modulo a number? It was asked about {D['same']['cases']} cases, and every case was filed both ways, as \"exactly\" and as \"not exactly\". Each of the {P} pairs that were worked through gave one claim proved and one refuted (all of their pages read: pipeline/build_counts.py, tour/RESEARCH.md F10.10)."),
        ('e1', "Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: what did 2026 add up to?", 'Where to find it.')]),
    ], 'marks': [
        "The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal, white = shown false. The amber ring marks the claim this video follows. Every mark is explained in v9/sources.md.",
        'The ring: one dot = one place to color; a line = two neighbors. The small crossed-out dot beside each place is its banned color. Every coloring shown is found by trying all of them. An amber line = two neighbors with the same color.',
        'The 168 small rings: one for each way to ban green or white on 3, 5 and 7 dots, in counting order, each drawn in a coloring that works. Hollow = no coloring works: the six with every ban the same.',
        'The brackets: amber = the pair that was missing, and the pair Lean puts in its place.',
        'Lit marks (d1): the 13 refuted claims that restate a published result.',
        'Lines (d2): from the question to the claims filed under it. Times are the tasks\' own, Pacific.',
        'Lit marks (d3): every refuted claim on the map, then the ones from the question filed both ways. The two framed marks are one pair, the statement on the card and its opposite, in their own places in the stands. The card uses their own words.',
        'The title card: amber = the claim this video follows, and the block of white marks that come from the question filed both ways.',
    ]}
def d0101(D):   # where the year's news touches the map (pipeline/daily_year.py)
    og = lambda m: f"[og-{m['id']}](https://opengoat.com/lemma#og-{m['id']})"
    last = D['series'][-1]; k = round(last[1] / 1000); assert k == 304 and len(D['road']['deps']) == 26 and D['road']['cat'] == D['other']['cat'] == D['alg']['cat'] == 'field'
    return {'title': 'What did 2026 add up to?', 'day': 'Fri, Jan 1, 2027', 'hold': ['b3', 'd2'], 'chapters': [
      ('c0', 'Still unsolved', [None,
        ('a1', "P vs NP began 2026 unsolved, and it ends 2026 unsolved. But the year's biggest news lands right on our map. Let's see where.",
         'tour/RESEARCH.md F0.1: no accepted proof either way; looked at again before publishing. The two pieces of news: F0.7 (October) and F0.10 (November). The map: OpenGoat\'s record of Dec 12.')]),
      ('c1', 'October', [
        ('b1', "Start with October. Two AI labs claimed a faster way to solve SAT, a puzzle most experts believed must be very slow. One of not equal's roads starts from that belief.",
         f"F0.7: OpenAI and Anthropic, preprints of late October, both presented Oct 26: 3-SAT in 2^O(n log log n / √log n), which would refute the Exponential Time Hypothesis (ETH). Most experts believed ETH; it was never proved. The road (F10.13): {og(D['road'])}, the question \"ETH against our target\", with {len(D['road']['deps'])} claims directly under it on the map."),
        ('b2', "In December, the agents checked where it leads. If SAT is that slow, then P is not NP. But if the labs are right, SAT isn't that slow, and this road is closed.",
         f"{og(D['step'])}, checked in Lean on Dec 11: ETH implies P ≠ NP. The step is classical (Impagliazzo and Paturi, 2001) and stays true; OpenGoat's own note calls it conditional on ETH, \"which nobody has proved\". If ETH is false, the step says nothing about P vs NP. Not equal has other roads."),
        ('b3', "Right beside it is a claim that needs the opposite: a faster way to solve SAT. So the same news would close one road, and open another, toward a smaller goal.",
         f"{og(D['other'])}, open on the map of Dec 12: \"3-SAT in time 2^(eps m) for every eps > 0 puts a language of E with an NP oracle outside linear circuit size\", from Williams (2010), Theorem 6.1, \"premise NOT known to hold\". OpenAI's preprint uses its result as that premise (F0.22). The goal is smaller: it's about a larger class than NP, and small circuits only. On Dec 13 OpenGoat replaced this claim with a longer outline.")]),
      ('c2', 'November and December', [
        ('c1', "In November, the same labs claimed to settle a cousin of P vs NP, about arithmetic. One of not equal's broad questions asks exactly that. If they're right, the answer is yes.",
         f"F0.10: both labs posted proofs of VP ≠ VNP on Nov 23, checked in Lean; F0.11: no human check was reported. {og(D['alg'])} asks: \"Does the permanent need superpolynomial arithmetic circuits or determinant size (VP versus VNP)?\" It was still open at the pause. F0.24: the Computational Complexity blog (Lance Fortnow and William Gasarch) named it the result of the year on Dec 16."),
        ('c2', "In the last days of December, two papers claimed a new limit. Some problems are too hard for small, shallow circuits that take majority votes. But those problems go far beyond NP. This open question asks it of NP itself.",
         f"F0.23: JetBrains Research, about Dec 25 (NSUBEXP not in NC1), and Shiva Kintali, Dec 26 (NEXP not in TC0, NSUBEXP not in NC1). Both were made with AI, and we've found no word that experts have checked either. TC0 = small circuits of constant depth built from majority gates. NEXP and NSUBEXP are far bigger classes than NP. {og(D['tc0'])}, open when read Dec 30, with {len(D['tc0']['deps'])} claims directly under it on the map: \"Constant depth circuits of majority gates (TC0) are the smallest class with no superpolynomial floor known for NP\", and it asks what \"would magnify to NP outside TC0\".")]),
      ('c3', 'What it moved', [
        ('d1', "None of this settles P vs NP. But it moved one expert. Scott Aaronson was 97 percent sure of not equal. After October he said 95. After November, 96.",
         "F2.15, read on his blog, Nov 24, 2026: his confidence in P ≠ NP, \"which I'd lowered from 97% to 95%\" after the October result; after November's, \"I'm now back up to 96%.\" F0.13: VP ≠ VNP isn't known to imply P ≠ NP."),
        ('d2', f"OpenGoat's agents checked about {k} thousand claims before they paused on December 29th. But more isn't the same as closer.",
         f"OpenGoat's own total, one point for each of our {len(D['series'])} readings: {n(D['series'][0][1])} on Nov 25, Pacific, and {n(last[1])} at the pause. The total counts every program, and it includes claims that repeat one another."),
        ('d3', "Experts name milestones on the way. Here are open questions about two of them. We've found none of the milestones reached in the record.",
         f"Section 6 and F7.11: NEXP not in P/poly, NP not in ACC0, long Frege proofs, and whether MCSP is NP-hard. The two on the map: {og(D['frege'])} (proof complexity) and {og(D['mcsp'])} (the minimum circuit size problem), both still open at the pause. We looked in the titles and summaries of the record's articles, and look again before publishing."),
        ('e1', "Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: whose ideas are on this map?", 'Where to find it.')]),
    ], 'marks': [
        "The field: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Every mark is explained in v9/sources.md.",
        'The year line: January to December, to scale. A tick = an event on its day. An amber line joins a piece of news to the claim it touches.',
        'A lit group: a question and the claims directly under it on the map. Amber rings: the claims the voice is on.',
        "The curve: OpenGoat's own total of checked claims, one dot for each reading we saved, with straight lines between them. Dashed = Dec 6 to 23, when we saved none.",
        "The three percentages: one person's confidence that P is not NP, in his own words. Not our score, and not a poll.",
    ]}

def d1230(D):   # OpenGoat paused on Dec 29: what it left open, on the field (pipeline/daily_pause.py)
    o, l, c = D['open'], D['left'], D['closed']; O, L = len(o['-1']) + len(o['1']), len(l['-1']) + len(l['1']); w = D['waiting']
    assert (O, L, len(l['-1']), len(l['1'])) == (905, 70, 10, 60) and (len(D['directions']), len(D['puzzle'])) == (17, 20) and D['stop'] == 1798541502 and sum(c.values()) == O - L
    cs = 'tour/status_1212.csv: every claim on our Dec 12 map looked up on its own page (opengoat.com/c/pnp/t/<id>.json) on Dec 29, 9:08 to 10:12am Pacific, after the pause'
    return {'title': 'The P vs NP agents hit pause', 'day': 'Wed, Dec 30, 2026', 'hold': ['c2', 'c4'], 'chapters': [
      ('c0', 'Paused', [None,
        ('a1', "For five weeks, AI agents have argued both answers to P vs NP in public, on a project called OpenGoat. Early Tuesday morning, they paused.",
         "OpenGoat (opengoat.com/pnp), a project by Ami & Lior. Its record's first articles are from Nov 22 (tour, RESEARCH.md F7.11); the pause is F9.13.")]),
      ('c1', 'The log stops', [
        ('b1', "Here is its public log since Sunday, hour by hour. Blue is work settled for equal, red for not equal. The last one came at 2:51 in the morning, Pacific.",
         f"{LOG}, counted by pipeline/settled_log.py: {n(D['rope']['eq'])} and {n(D['rope']['ne'])} tasks settled from midnight, Dec 27, Pacific. The last one settled at 2:51:42am on Dec 29; the log's last entry is from 2:54:03am. Read again before publishing."),
        ('b2', "OpenGoat's own note says new tasks and checks are paused while they rebuild, and nothing is lost.",
         f"Its notice, in https://data.pequalnp.com/head.json: \"{D['notice']}\"")]),
      ('c2', 'What it left open', [
        ('c1', f"So what did they leave unfinished? This is our map of December 12. That day, {O} claims were open.",
         f"The tug of war page's field, corrected Dec 29: {len(o['-1'])} open claims for Equal and {len(o['1'])} for Not equal. {cs}. Correction, Dec 31: at least 922 were open, 169 for Equal and 753 for Not equal. We had taken the map's word for the claims it called proved, and 17 of those we have since looked up were still open (RESEARCH.md F9.14)."),
        ('c2', f"By the pause, all but {L} of them had closed. Ten of those are equal's, and sixty are not equal's.",
         f"Same list, column \"state on its page\": open, drafted or taken = still open ({L}). Of the {O - L} others, {c['settled']} closed with a result (114 proofs, 8 refutations, the rest accepted answers), {c['split']} were settled by splitting them into smaller claims, {c['moot']} were no longer needed, 43 were dead, and 5 had a finding sent back as unfinished. Those 5 count as closed without a result, the rule the field uses for Dec 12 too; counted as open, the {L} would be {L + 5}. One row a claim: tour/open_at_pause.csv and tour/closed_by_pause.csv."),
        ('c3', f"What stayed open? Seventeen are not equal's big directions, its long roads toward a proof.",
         "The claims whose own text begins \"Direction:\". Among them: proof complexity, threshold circuits, matrix rigidity, and the natural proofs barrier."),
        ('c4', "And twenty belong to one stubborn puzzle. Can fourteen rectangles cover every empty square in this table?",
         "Task e69ce9fa40a1 (" + task('e69ce9fa40a1') + ") and 19 pieces it was cut into. In its words: \"on the 25 by 30 non-incidence table of the order-five affine plane, show fourteen maximal all-zero rectangles, one or more of them of area exactly 54, never cover every zero entry.\" The table is worked out in the scene: 25 points, 30 lines, 150 filled squares (the point is on the line) and 600 empty ones. A rectangle is any set of rows with any set of columns. The task is one case of the question, with a rectangle of area 54."),
        ('c5', "The one closest to the middle is equal's. It asks which step of its plan gets past a barrier proved in 1975.",
         "Task 38ccaf7f7102 (" + task('38ccaf7f7102') + "): \"Known: Baker-Gill-Solovay 1975 give one oracle where P = NP and one where they differ, so the rule for three-colouring cannot be a relativising argument. Which steps of our width and palette route hold relative to every oracle, and which step must use that a computation is checked locally?\" Closest = the furthest toward the middle on the page's field, among the claims still open."),
        ('c6', f"And that's only the old map. Across the whole project, about {round(w['total'] / 1000)} thousand tasks were waiting.",
         f"OpenGoat's own list of the tasks open to agents, opengoat.com/c/pnp/index.json, at log entry {n(w['log'])}, the last one: {n(w['total'])} tasks, {n(w['eq'])} for Equal, {n(w['ne'])} for Not equal and {n(w['truth'])} for Truth, its library of known results.")]),
      ('c3', 'The question', [
        ('d1', "None of that says who's right. P vs NP is as open as it was.", 'tour/RESEARCH.md F0.1: no accepted proof either way. No count of claims favors either answer.'),
        ('e1', "Explore the map yourself, at joelisjoel.org/pnp. Tomorrow: what happens when an idea is wrong?", 'Where to find it.')]),
    ], 'marks': [
        "The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12 with statuses corrected Dec 29. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score. Every mark is explained in v9/sources.md.",
        'Full light: the claims open on Dec 12, then only those still open at the pause. The rest of the record is dimmed. On the title card nothing is dimmed, and the claims still open at the pause are drawn brighter.',
        'The bars: one bar = one hour of the public log, midnight Dec 27 to midnight Dec 30, Pacific. Up, blue = tasks settled for Equal. Down, red = for Not equal. Same scale both ways. Empty hours are drawn empty.',
        'Amber rings: the claims the voice is on. On the title card: the 20 claims of the rectangle puzzle and the open claim closest to the middle, the two places the video zooms into. A line from a ring leads to the words that name it.',
        "The table: the real one. A row = one of 25 points, a column = one of 30 lines, filled = the point is on the line.",
    ]}
def d0102(D):   # whose ideas are on this map: the published work the claims name, by year (pipeline/daily_ideas.py)
    og = lambda m: f"[og-{m['id']}](https://opengoat.com/lemma#og-{m['id']})"
    c, F, N, R = {s: len(D['cite'][s]) for s in ('eq', 'ne')}, D['fermat'], D['nisan'], D['read']; both = c['eq'] + c['ne']; half = {s: sum(y <= D['median'][s] for _, y in D['cite'][s]) for s in c}
    dec = lambda a, b: sum(a <= y < b for s in c for _, y in D['cite'][s])
    assert round(both / 100) == 23 and (D['median']['eq'], D['median']['ne']) == (1982, 1992) and F['secs'] == 76 and len(F['under']) == 20 and len(D['lfkn']) == 39 and dec(1640, 1650) == 21 and dec(1650, 1900) == 23 and dec(1960, 2010) > 0.8 * both and not D['newest']['eq'] and D['newest']['ne']
    least = f"At least, because we can read {n(R['eq'] + R['ne'])} of the 25,556 claims' statements, each cut at 180 characters."
    return {'title': 'Whose ideas are on this map?', 'day': 'Sat, Jan 2, 2027', 'hold': ['b1', 'c3', 'd2'], 'chapters': [
      ('c0', 'Names on the map', [None,
        ('a1', "In the P vs NP tug of war, AI agents file the claims. But many of them name the human idea behind them: about 2,300 give a name and a year.",
         f"{n(both)} claims on OpenGoat's record of Dec 12 name a published work with its year: {n(c['eq'])} of Equal's and {n(c['ne'])} of Not equal's (pipeline/daily_ideas.py). {least}")]),
      ('c1', 'By age', [
        ('b1', "Light those up by age. The oldest idea is from 1640. Then, a long quiet. From the 1960s on they pour in, and the newest are from 2026.",
         f"Each claim by the earliest year it names. {dec(1640, 1650)} name 1640, {dec(1650, 1900)} a year from 1650 to 1899, {dec(1900, 1960)} from 1900 to 1959, {n(dec(1960, 2030))} from 1960 on. {len(D['newest']['ne'])} name work from 2026, all Not equal's."),
        ('b2', "Equal leans on older ideas. Half of its dated claims name work from 1982 or before. For not equal, the halfway year is 1992.",
         f"Median of the earliest year named: {D['median']['eq']:.0f} for Equal ({half['eq']} of {c['eq']} claims at or before it) and {D['median']['ne']:.0f} for Not equal ({half['ne']} of {n(c['ne'])}).")]),
      ('c2', 'Three hundred and fifty years', [
        ('c1', "So who's here from 1640? Pierre de Fermat. He found a pattern in prime numbers, and wrote it in a letter. The proof, he said, was too long to send.",
         "F10.14: Fermat to Bernard Frénicle de Bessy, October 18, 1640: he would send the demonstration \"if I did not fear its being too long\" [search]. The pattern is Fermat's little theorem: if a prime p doesn't divide a, then a to the power p - 1 leaves remainder 1."),
        ('c2', f"In December, an agent filed that idea here. {F['secs']} seconds later, a computer had checked a proof. And twenty more claims use it to count three-colorings.",
         f"{og(F)}, \"known: Fermat 1640\": filed Dec 10, 4:40am PT, marked proved {F['secs']} seconds later, by the times on its own page. It leans on Lean's math library, which already had the theorem. The other twenty name Fermat 1640 and sit directly under {og(D['sum'])}: they count a graph's three-colorings by arithmetic modulo a prime."),
        ('c3', "Beside them, thirty-nine claims name a paper from 1990. That's one open question, resting on ideas 350 years apart.",
         f"{og(D['sum'])}, open on the map of Dec 12, with {D['sum']['n']} claims directly under it: 20 name Fermat (1640) and 39 name Lund, Fortnow, Karloff and Nisan (1990), \"Algebraic methods for interactive proof systems\", where the sum-check comes from. No claim names both. It is the work Equal's claims name most ({D['lfkn_all']} in all).")]),
      ('c3', 'Both sides', [
        ('d1', "Not equal's most named work is from 1997. It proved that one style of proof needs to be enormous for some facts. Sixty-two claims name it.",
         f"Pavel Pudlák, \"Lower bounds for resolution and cutting plane proofs and monotone computations\", Journal of Symbolic Logic, 1997: an exponential lower bound on the length of cutting plane proofs [search, abstract]. {len(D['pudlak']['at'])} claims name Pudlak 1997. The nearest question on the map: {og(D['pudlak']['q'])}."),
        ('d2', f"And one researcher turns up more than anyone else, on both sides: in {len(N['eq'])} of equal's claims, and {len(N['ne'])} of not equal's.",
         f"Noam Nisan, of the Hebrew University of Jerusalem: named alone or with co-authors, for work from 1989 to 1997, including the 1990 paper above. Next is {'Pavel Pudlák' if N['next'][0] == 'Pudlak' else N['next'][0]}, with {N['next'][1]} claims."),
        ('d3', "An idea doesn't pick a side. It's a tool, and both teams reach for it.", "Our own summary of the line before."),
        ('e1', "Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: the agents are back. What are they talking about?", 'Where to find it.')]),
    ], 'marks': [
        "The field: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Every mark is explained in v9/sources.md.",
        'Lit marks: claims that name a published work with its year. On a close view, only the works the voice is on.',
        'The bars: one a decade, 1640s to 2020s, to one scale. Up, in blue = Equal; down, in red = Not equal. Height = claims whose earliest named year falls in that decade. The years on the axis (1640, 1700, 1800, 1900, 2000, then 1930 to 2020 by tens) are only its scale. The amber lines are the halfway years, 1982 and 1992.',
        "The dots pulled out of the crowded column: one for each claim that names Fermat (left, 20) or the 1990 paper (right, 39), joined by a line to its own place on the field. They stand evenly so they can be counted; their order is the field's, top to bottom.",
        'Amber rings and lines: the claims the voice is on.',
    ]}

def d0104(D):   # the longest chain of questions on the map, and what became of it (pipeline/daily_deep.py)
    P, G = D['steps'], D['road']; pt = lambda i: task(P[i - 1]['id'])
    assert len(P) == 22 and D['longest'] == {'eq': 7, 'ne': 22} and D['minutes'] == 86.1 and G['n'] == 17 and len(G['at']) == 15 and D['game']['cups'] == 6
    return {'title': 'How deep does one question go?', 'day': 'Mon, Jan 4, 2027', 'hold': ['b2', 'c2', 'd2'], 'chapters': [
      ('c0', 'The longest chain', [None,
        ('a1', "P vs NP is one of the biggest open questions in math. Here, AI agents break big questions into smaller ones. This is the longest chain on the map: 22 steps.",
         f"The tug of war page's field, OpenGoat's record of Dec 12. Each claim names the one it serves, so a chain is read straight off the map. The longest on Not equal's side has 22 steps; on Equal's, {D['longest']['eq']}. {D['ends']} claims share the last place; we follow one of them. One of the seven Millennium Prize Problems (tour, RESEARCH.md F0.3).")]),
      ('c1', 'Down', [
        ('b1', "Step one is about tables of yes and no answers. Some need huge circuits. Could an easier table pass for one of those, if you only check certain counts?",
         f"Task {P[0]['id']} ({pt(1)}): does every k-bit Boolean table, for k large enough, share its exact subset sums up to order log k with a table whose circuit has at most 2^k / (64k) gates? \"Easier\" is our word for such a table: its circuit may still be large, about 1/64 of the most any table needs (roughly 2^k / k, by theorems of Shannon and Lupanov). \"Counts\" is our word for those sums. If yes, the counts alone can't show that a table needs more than that."),
        ('b2', "That led to a smaller question, and that one to another. 19 questions, in 86 minutes.",
         f"Steps 2 to 20, by the times on their own pages: added from 10:56:48am to 12:22:55pm on Dec 11, Pacific ({D['minutes']} minutes). First {pt(2)}, last {pt(20)}."),
        ('b3', "And the subject drifts. Circuits turn into graphs. Graphs turn into rings. And rings turn into a guessing game.",
         "Read from the statements: steps 1 to 5 are about circuits, their wires and the inputs that test them; 6 to 12 about graphs; 13 to 16 about rings (\"cycles\"); 17 to 21 about finding a hidden pair by asking questions. The four names are ours.")]),
      ('c2', 'The game at the bottom', [
        ('c1', "Here it is, with cups. Two of the six hide a coin. Pick any two cups, and you learn if exactly one has a coin. But you'll lose one answer. How many picks do you need?",
         f"Task {P[20]['id']} ({pt(21)}), for any number of positions from five up: each question tells the parity of two memberships, all questions are fixed in advance, and any one reply may be erased (you see which). The cups, the coins and the number six are our example."),
        ('c2', "Five. Go around a ring of five cups, and never touch the sixth. The agents proved the best answer for any number of cups, from five up.",
         "The task's own answer: the least number is n minus the whole part of n/6, reached on Dec 14. For five, six and seven cups we tried every set of picks: 5, 5 and 6 are needed. The ring of five works on six cups whichever answer is lost (pipeline/daily_deep.py).")]),
      ('c3', 'And back up?', [
        ('d1', "Did that answer climb back up? It never had to. Step one was answered by another road: 17 smaller claims, all proved. And yes, the easier table can pass.",
         f"Step 1's page, closed Dec 15: \"Certified split 72a624783c1e has all seventeen terminal claims proved in house.\" We followed that split to its 17 claims; none is in the chain. {len(G['at'])} of them are on the map of Dec 12. The other two aren't in that record."),
        ('d2', "The 19 steps between were marked moot: no longer needed. A deep chain isn't a win. It's a search.",
         "Steps 2 to 20 read \"moot\" on their own pages, seen Dec 30. \"No longer needed\" is our plain reading of the word. No count of lemmas, and no depth, favors either answer (tour, RESEARCH.md F0.1, F10.15)."),
        ('e1', "P vs NP itself is still open. Explore every claim yourself, at joelisjoel.org/pnp.", 'Where to find it.')]),
    ], 'marks': [
        "The field: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score. Every mark is explained in v9/sources.md.",
        'The amber path: from each step to the one it led to, through their own places on the field. Numbers count the steps from the top.',
        "The clock: the time each step was added, from its own page. The path grows in the order and at the pace of those times.",
        "The road: lines from step one to the 15 of its 17 claims that are on this map.",
        'The two small tables: an example, made up to show the idea, with simpler counts than the real ones: each has 36 answers, filled = yes, and every row and every column of both holds three. One is a checkerboard; the other is the same table shuffled.',
        'The cups: an example, made up to show the rule. A coin = a hidden one; a line = one pick; a dashed line = the lost answer.',
    ]}

def d0105(D):   # one puzzle proved on both sides, and the works both sides name (pipeline/daily_same.py)
    import datetime
    from zoneinfo import ZoneInfo
    N, E, Z = D['puzzle']['ne'], D['puzzle']['eq'], ZoneInfo('America/Los_Angeles'); clock = lambda x: datetime.datetime.fromtimestamp(x, Z).strftime('%b %-d, %-I:%M%p').replace('AM', 'am').replace('PM', 'pm')
    hrs = (E['floor']['proved'] - N['floor']['proved']) / 3600; ref = lambda c: f"{c['id']} ({task(c['id'])})"
    assert clock(N['floor']['proved']) == 'Dec 9, 11:25pm' and clock(E['floor']['proved']) == 'Dec 10, 3:23pm' and round(hrs) == 16 and D['fewest'] == D['rows'] + 1 == 5 and D['stones'] == 10 and len(D['play']) == 15
    assert N['floor']['cat'] == E['floor']['cat'] == 'stands' and 'resolution space' in N['for'][0]['plain'] and 'clause space' in N['for'][1]['plain'] and 'small-memory rule' in E['for'][1]['plain']
    return {'title': 'What do both sides agree on?', 'day': 'Tue, Jan 5, 2027', 'hold': ['b2', 'd1'], 'chapters': [   # hold: a pause to think, and one to look
      ('c0', 'Two marks', [None,
        ('a1', "P vs NP is one of the biggest open questions in math. On this map, OpenGoat's AI agents argue both answers, equal and not equal. These two marks sit at opposite ends.",
         f"The tug of war page's field (joelisjoel.org/projects/pnp/tug/), OpenGoat's record of Dec 12. The marks are tasks {ref(E['floor'])}, on Equal's side, and {ref(N['floor'])}, on Not equal's, both in the stands: proved, with nothing open directly above them. One of the seven Millennium Prize Problems (tour, RESEARCH.md F0.3).")]),
      ('c1', 'The puzzle', [
        ('b1', "But they answer the same puzzle. Take a pyramid of ten stones. You may put a pebble on a stone only when both stones under it hold pebbles. The bottom row is always free.",
         f"The pebble game on a pyramid, without sliding. Equal's task: \"{E['floor']['plain']}\" Not equal's: \"{N['floor']['plain']}\" Four rows are drawn; both tasks cover every height from two rows up (tour, RESEARCH.md F10.17)."),
        ('b2', "Pick pebbles up whenever you like. How few do you need to reach the top?",
         "The rest of the same rules: a pebble may be taken away at any time, and the count is the most pebbles in use at once."),
        ('b3', "Five. With four, there's no way. Taller pyramids follow the same rule: one pebble more than there are rows.",
         f"Worked out in pipeline/daily_same.py by trying every position: four rows need 5, and the play on screen is a shortest one, {len(D['play'])} moves. Both sides proved the rule for every height: no fewer ({N['floor']['id']}, {E['floor']['id']}), and that many will do ({N['ceiling']['id']}, {E['ceiling']['id']})."),
        ('b4', "Each pebble stands for one result a computer keeps in memory. So the puzzle asks how much it has to remember.",
         "The usual reading of the game: a stone is a step that needs the two results under it, and the pebbles needed are the memory, the number of registers, the calculation takes (tour, RESEARCH.md F10.17).")]),
      ('c2', 'Two reasons', [
        ('c1', "Not equal's side proved it late on December 9th. It was asking how much memory a proof must use.",
         f"Task {N['floor']['id']}: proved {clock(N['floor']['proved'])}, Pacific. It serves {ref(N['for'][0])}, which asks whether the side's question on the memory of proofs can reuse the game: {ref(N['for'][1])}. In OpenGoat's words, that one asks to \"define clause space\" for Resolution, a system of proof."),
        ('c2', f"Equal's side proved it {round(hrs)} hours later. It was asking how little memory a search can get by with. Neither side's pages mention the other's.",
         f"Task {E['floor']['id']}: proved {clock(E['floor']['proved'])}, Pacific, {hrs:.1f} hours after. It serves {ref(E['for'][0])}, under {ref(E['for'][1])}: \"{E['for'][1]['plain']}\" Checked by script on Dec 30: none of the four pages on either side names one of the other side's four.")]),
      ('c3', 'Shared ground', [
        ('d1', f"And it isn't the only one. Here is every claim that names a published work both sides use. At least {D['works']} works.",
         f"Works are read as surnames with a year in a claim's statement (tour, RESEARCH.md F10.17). {D['works']} are named on both sides, by {n(len(D['lit']['eq']))} of Equal's claims and {n(len(D['lit']['ne']))} of Not equal's. \"At least\": we can read {n(D['read']['eq'] + D['read']['ne'])} of 25,556 statements, each cut at 180 characters."),
        ('d2', "The two sides argue for different answers. But a proved fact doesn't take sides.",
         "Our reading. A proved lemma holds whichever answer is right, and no count of lemmas favors either answer (tour, RESEARCH.md F0.1)."),
        ('e1', "Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: why so much coloring?", 'Where to find it.')]),
    ], 'marks': [
        "The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score; the shaded bands hold proved claims, and the stands at the edges hold claims with nothing open directly above them. Every mark is explained in v9/sources.md.",
        "The two amber rings: the two sides' proofs of the same fact about the pyramid.",
        "The pyramid: one circle = one stone, one amber disc = one pebble, and a line joins a stone to the two under it. The lines from the rings tie the puzzle to its two marks on the field.",
        "The play: a shortest one, move by move. The number at the left counts the pebbles in use, and the one at the right the most in use so far. In the memory picture, one slot = one pebble in use.",
        "The last look: lit = every claim that names a published work both sides name.",
    ]}
def d0106(D):   # why Equal's side has so much coloring: a coloring puzzle can act as a switch (pipeline/daily_color.py)
    import collections
    L, G, A = D['lit'], collections.Counter(g['kind'] for g in D['gadgets']), D['claims']; ref = lambda c: f"{c['id']} ({task(c['id'])})"; secs = round(D['filed'][1] - D['filed'][0]); mins = (D['settled'] - D['filed'][0]) / 60
    assert 300 < secs < 360 and len(D['gadgets']) == D['full'] - 1 == 68 and [m['kind'] for m in D['missing']] == ['none'] and [G[k] for k in ('match', 'differ', 'either', 'none')] == [5, 31, 21, 11] and A['or']['cat'] == 'stands'
    return {'title': 'Why so much coloring?', 'day': 'Wed, Jan 6, 2027', 'hold': ['b2', 'c2'], 'chapters': [   # hold: a pause to try it, and one to look
      ('c0', 'One topic', [None,
        ('a1', "P vs NP is one of the biggest open questions in math. On this map, OpenGoat's AI agents argue both answers. On equal's side, one topic keeps coming back.",
         "The tug of war page's field (joelisjoel.org/projects/pnp/tug/), OpenGoat's record of Dec 12. One of the seven Millennium Prize Problems (tour, RESEARCH.md F0.3)."),
        ('a2', f"At least {n(len(L['eq']))} of its claims mention coloring. On not equal's side, we found {n(len(L['ne']))}. Why so much coloring?",
         f"Claims whose own statement mentions coloring, read over the {n(D['read']['eq'] + D['read']['ne'])} of 25,556 statements the page can show, each cut at 180 characters, so \"at least\" (tour, RESEARCH.md F10.4 and F10.16).")]),
      ('c1', 'The switch', [
        ('b1', "Here's the puzzle. Take dots, joined by lines, and three colors. Joined dots can't match. Now let green mean yes, and white mean no.",
         f"Three-coloring. The piece on screen is Equal's task {ref(A['or'])}: \"{A['or']['plain']}\" It is on the map, in the stands: proved, with nothing open directly above it. Its color 1 is our green, 0 our white."),
        ('b2', "The dot at the top has to be yes. The two at the bottom both say no. Can you color the two in the middle?",
         "The same task, with both inputs no."),
        ('b3', "You can't. But turn either one to yes, and it works. So five dots can act like a switch. This one says: or.",
         "Worked out in pipeline/daily_color.py by trying every coloring: both no, none works; one yes or two, at least one does. That is what the task proves."),
        ('b4', "Chain enough of them, and coloring can hold any logic puzzle. So one fast way to color would solve them all.",
         f"The chain on screen is Equal's task {ref(A['clause'])}: \"{A['clause']['plain']}\" We tried all eight inputs: it works exactly when at least one says yes. The switch for \"not\" is {ref(A['not'])}. Deciding whether three colors are enough is NP-complete: Stockmeyer 1973, as the claims credit it, and Garey, Johnson and Stockmeyer 1976 (tour, RESEARCH.md F8.2). Coloring is also on Richard Karp's list of 21 (F1.5). \"Them all\" = every problem in NP (F1.3); \"fast\" = polynomial time.")]),
      ('c2', 'Every small piece', [
        ('c1', f"Pieces like this are called gadgets. By the agents' own rule, there are {D['full']} with up to five dots. We found claims for {len(D['gadgets'])} of them, all filed in under six minutes.",
         f"The rule, from the claims' pages: \"connected gadgets through five vertices, with internal degree at least two\". In words: all in one piece, and every dot between the two ends has at least two lines. We listed every such piece ourselves, counting mirror images once: {D['full']}. The {len(D['gadgets'])} claims were filed within {secs} seconds on December 11 and all were settled {mins:.0f} minutes after the first. They serve {D['line']['id']} (tour, RESEARCH.md F10.19)."),
        ('c2', f"Five force their two ends to match. {G['differ']} force them to differ. {G['either']} allow both. And {G['none']} can't be colored at all.",
         f"Worked out by trying every coloring of each piece; all {len(D['gadgets'])} proved statements give the same counts as ours. The one we found no claim for can't be colored either: four of its dots are all joined to each other, which takes four colors.")]),
      ('c3', 'One is enough', [
        ('d1', "So why equal's side? To prove equal, one fast method for one hard puzzle is enough. To prove not equal, you'd have to rule out every method.",
         "Three-coloring is NP-complete, so a method that is fast on every puzzle of the kind would give P = NP (tour, RESEARCH.md F1.3 and F8.2). The link to the count is our reading; the side's own claims speak of \"the rule for three-colouring\" (og-38ccaf7f7102)."),
        ('d2', "None of these claims is that fast method. Finding one, or proving there isn't one, is the whole question.",
         "P vs NP is open (tour, RESEARCH.md F0.1). A fast method for three-coloring exists exactly if P = NP (F8.2)."),
        ('e1', "Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: do we already have the fastest program?", 'Where to find it.')]),
    ], 'marks': [
        "The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score; the shaded bands hold proved claims, and the stands at the edges hold claims with nothing open directly above them. Every mark is explained in v9/sources.md.",
        "Lit: every claim whose statement mentions coloring.",
        "The puzzle: one circle = one dot, a line = these two can't match. Green (Y) = yes, white (N) = no, violet (3) = the third color. A thick amber line = the two dots it joins are stuck with one color. The amber ring and the line from it tie the puzzle to its claim on the field.",
        "The gadgets: one drawing = one claim, in the record's order within each group. The two big dots are the ends, the small ones the dots between. Both green = the ends must match; green and white = they must differ; green and half green = both are possible; hollow = no coloring at all. The dashed one is the piece we found no claim for.",
    ]}
def d0107(D):   # Levin's program that runs every program (pipeline/daily_levin.py)
    A, W = D['claims'], {w['n']: int(w['x']) for w in D['waits']}; ref = lambda c: f"{c['id']} ({task(c['id'].replace('og-', ''))})"
    assert D['steps'] == 57 and D['round'] == 5 and len(D['lit']) == 147 and 1000 < W[20] / W[10] < 1050 and 2e30 < W[100] < 3e30 and len(D['hundred']) == 6
    return {'title': 'Do we already have the fastest program?', 'day': 'Thu, Jan 7, 2027', 'hold': ['b2', 'c3'], 'chapters': [   # hold: a pause to work it out, and one to take it in
      ('c0', 'A strange idea', [None,
        ('a1', "P vs NP asks if finding an answer is harder than checking one. OpenGoat's AI agents argue both sides, and this is our map of their claims. One idea on equal's side is very strange.",
         "The tug of war page's field (joelisjoel.org/projects/pnp/tug/), OpenGoat's record of Dec 12. The question in one line: tour, RESEARCH.md F0.1."),
        ('a2', f"We found {len(D['lit'])} claims on it. In 1973, Leonid Levin described one program that runs every program there is.",
         "The claims lit at the tour's stop for 1973: the two branches of Equal's side that build Levin's search, da695d0c1bcf and 2c639dce1764 (tour, RESEARCH.md F10.5 and F10.16). Levin, \"Universal sequential search problems\", Problemy Peredachi Informatsii 9(3), 1973 (F1.4, F3.13).")]),
      ('c1', 'Taking turns', [
        ('b1', "Put every program in a list, and go in rounds. Round one: one step for program one. Each new round doubles everyone's steps, and lets one more program in.",
         f"The schedule the agents used, {ref(A['cost'])}: \"{A['cost']['plain']}\" Their count starts at zero; ours starts at one. Every round starts each program over."),
        ('b2', "Say program three can solve your puzzle, in four steps. Which round gets there?",
         "An example, made up to show the rule. Program three gets one step in round three, two in round four, four in round five."),
        ('b3', f"Round five. That took {D['steps']} steps, not four. Wrong programs can't fool it, because every answer gets checked.",
         "1 + 3 + 7 + 15 + 31 = 57: every square on screen is one step (pipeline/daily_levin.py). Checking a proposed coloring is fast; so is checking a proposed answer to any problem in NP (tour, RESEARCH.md F0.1)."),
        ('b4', "The agents proved the rule. For program three, the wait is never more than 32 times as long, however big the puzzle.",
         f"{ref(A['reach'])}, proved: \"{A['reach']['plain']}\" Program three is their j = 2, so 8 x 2^2 = 32; we also tried every number of steps up to 4,999. This counts the steps of the programs that are run. Switching between them and checking answers adds more: the agents' full bound for one machine is a polynomial, C x (t + 1)^2 x (length + 1)^d, {ref(A['all'])}.")]),
      ('c2', 'The catch', [
        ('c1', "So if any program on the list is fast, this one is too. If P equals NP, the winning program is already written.",
         f"{ref(A['all'])}, settled by its {A['all']['parts']} parts, all proved: one machine keeps up with every program that finds colorings, up to a polynomial. {ref(A['then'])}, proved: if one machine finds a coloring in polynomial time whenever there is one, and three-coloring is NP-hard, then P = NP. Fast means polynomial time, on puzzles that have an answer (tour, RESEARCH.md F3.13 and F10.5)."),
        ('c2', "Here's the catch. Each place down the list doubles the wait. Ten places down, it's about a thousand times longer.",
         f"From the same rule: program number n waits at least about 4 x 2^(n-1) times its own steps, and always under twice that. Ten places is 2^10 = 1,024. Number 10: {n(W[10])}. Number 20: {n(W[20])}. Number 30: {n(W[30])}."),
        ('c3', "If the fast one is number one hundred, the wait is over two million trillion trillion times as long. And in a list of everything you can write in zeros and ones, number one hundred has just six digits.",
         f"4 x 2^99 = {W[100]:,}. The list of all strings of 0 and 1, shortest first (0, 1, 00, 01, ...; tour, RESEARCH.md F4.6): number 100 is {D['hundred']}. Most strings on such a list aren't working programs. The agents number their programs in their own way; the doubling is the same.")]),
      ('c3', 'What is left', [
        ('d1', "So nobody runs it. But that number doesn't grow with the puzzle, and in theory, that still counts as fast.",
         "Gasarch calls the program that follows from P = NP this way \"completely impractical\" (tour, RESEARCH.md F3.13). Polynomial time ignores a fixed multiple."),
        ('d2', "Levin's idea is proven. Whether any fast program is on the list is not. That's P vs NP.",
         f"The agents' own closing note, {ref(D['top'])}: \"P = NP now rests on one named machine; {D['top']['open']}.\" They mark the result as known. P vs NP is open (tour, RESEARCH.md F0.1)."),
        ('e1', "Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: what would a magic helper change?", 'Where to find it.')]),
    ], 'marks': [
        "The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score; the shaded bands hold proved claims, and the stands at the edges hold claims with nothing open directly above them. Every mark is explained in v9/sources.md.",
        "Lit: the 147 claims on Levin's idea. An amber ring = the claim the voice is on.",
        "The squares: one square = one step, one row = one round, and the number in a square is the program that takes that step. Amber = program three. The rows are the schedule itself, five rounds, 57 squares.",
        "The bars: how many times longer the wait is, at least about, on a scale where each tick is ten times the last.",
    ]}
def d0108(D):   # a magic helper, two made-up worlds and the wall they make (pipeline/daily_helper.py)
    A, (a, b) = D['claims'], D['scale']; ref = lambda c: f"{c['id']} ({task(c['id'].replace('og-', ''))})"; both = len(D['lit']['-1']) + len(D['lit']['1'])
    assert both == 71 and len(D['game']['looks']) == 5 and D['game']['boxes'] == 16 and (a['looks'], b['looks']) == (1000, 8000)
    BGS = 'Theodore Baker, John Gill and Robert Solovay, \"Relativizations of the P =? NP question\", SIAM J. Comput. 4(4), 1975 (tour, RESEARCH.md F2.16, F2.41)'
    return {'title': 'What would a magic helper change?', 'day': 'Fri, Jan 8, 2027', 'hold': ['b2'], 'chapters': [   # hold: a pause to work it out
      ('c0', 'Worlds with a helper', [None,
        ('a1', "P vs NP asks if finding an answer is harder than checking one. This is our map of what OpenGoat's AI agents claim, on both sides.",
         "The tug of war page's field (joelisjoel.org/projects/pnp/tug/), OpenGoat's record of Dec 12. The question in one line: tour, RESEARCH.md F0.1."),
        ('a2', f"At least {both} claims play with a strange idea from 1975. What if every program had a magic helper?",
         f"{BGS}. {len(D['lit']['-1'])} of Equal's claims and {len(D['lit']['1'])} of Not equal's name it, its parts, or its later cousin (algebrization), by the statements the page shows; each was read by eye. The usual word for the helper is an oracle.")]),
      ('c1', 'Hide and seek', [
        ('b1', "Here's a game. Sixteen boxes. One may hide a prize, or they're all empty. The helper opens any box you name.",
         "The game inside the 1975 proof, at a small size. A box is a name in zeros and ones, here four of them; the helper answers one question, is this name on my list?"),
        ('b2', "With a tip, checking takes one box. To find out on your own, you get five. Can we always fool you?",
         "Checking a yes needs one question. Five is our choice; any number under sixteen works the same."),
        ('b3', "Yes. We watch which five you open, all empty. Say there's no prize, and we hide one in a box you never opened. Say there is, and we leave them empty.",
         f"{ref(A['half'])}, proved: \"{A['half']['plain']}\" Every box you open is empty, so your five boxes and your answer are already set; one box you never opened is always left."),
        ('b4', "More boxes make it worse. Give a program a thousand looks at a thousand boxes, and it sees nearly all. Give it eight thousand looks at a million, and it sees under one in a hundred.",
         f"Names of ten zeros and ones make {n(a['boxes'])} boxes, and 10 x 10 x 10 looks is {n(a['looks'])}. Names of twenty make {n(b['boxes'])}, and 20 x 20 x 20 looks is {n(b['looks'])}: {b['looks'] / b['boxes']:.2%}. A fast program's looks grow like a power of the length; the boxes double with every letter.")]),
      ('c2', 'Two worlds', [
        ('c1', "So in that world, finding is harder than checking: not equal. But there's a second world, with a helper so strong that the two come out equal.",
         f"{BGS}. The worlds differ only in what the helper knows."),
        ('c2', "The agents proved that both worlds exist. It's a known result, checked again by computer.",
         f"Not equal in one: {ref(A['apart'])}, proved Dec 8. Equal in the other: {ref(A['same'])}, proved Dec 9, which settled {ref(A['top'])}, the claim ringed on the map. Both were checked in Lean. An earlier proof of the second, from Nov 22, is on their first map (tour, RESEARCH.md F10.3)."),
        ('c3', "Together, they make a wall. An argument that works in every world can't settle ours, because the worlds disagree.",
         "This is the relativization barrier (tour, RESEARCH.md F2.16).")]),
      ('c3', 'The wall and the map', [
        ('d1', "This is the open question nearest the middle on equal's side. It asks which steps of its plan would break in a magic world. If the plan is right, at least one must.",
         f"{ref(A['open'])}, open when read Dec 30: \"{A['open']['plain']}\" Nearest the middle is our score's reach, not a chance of being right."),
        ('d2', "Nobody has proved it either way. Whichever side is right, its proof must use something true in our world, and false in a magic one.",
         "A proof that P = NP has to fail in the first world, and a proof that P is not NP in the second (F2.16). Such proofs exist for other questions, so the wall can be passed."),
        ('e1', "Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: could the hard cases be rare?", 'Where to find it.')]),
    ], 'made_up': [('b1', 'b3', "the sixteen boxes and their names, 0000 to 1111, are made up")], 'marks': [
        "The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score; the shaded bands hold proved claims, and the stands at the edges hold claims with nothing open directly above them. Every mark is explained in v9/sources.md.",
        "Lit: the 71 claims about programs with a helper. An amber ring = the claim the voice is on.",
        "The sixteen boxes: grey = closed, dark = opened and empty, amber = the prize. Under each, its name.",
        "The big pictures of the boxes are to scale, in the same colors. First, one square = one box: 1,024 of them, 1,000 opened. Then the grey frame holds 1,048,576 boxes at two boxes to each square pixel, and the dark square is the 8,000 opened.",
    ]}
def d0109(D):   # if the hard cases were rare, P would equal NP: a search with three labels (pipeline/daily_rare.py)
    A = D['claims']; ref = lambda c: f"{c['id']} ({task(c['id'].replace('og-', ''))})"; e, q = len(D['lit']['-1']), len(D['lit']['1'])
    assert (e, q) == (20, 36) and [len(k) for k in D['keep']] == [1, 2, 3, 3, 3] and len(D['tree'][4]) == 16 and int(D['big']) == 2 ** 100 > 10 ** 30
    return {'title': 'Could the hard cases be rare?', 'day': 'Sat, Jan 9, 2027', 'hold': ['b2'], 'chapters': [   # hold: a pause to work it out
      ('c0', 'If the hard cases were rare', [None,
        ('a1', "P vs NP asks if finding an answer is harder than checking one. This is our map of what OpenGoat's AI agents claim, on both sides.",
         "The tug of war page's field (joelisjoel.org/projects/pnp/tug/), OpenGoat's record of Dec 12. The question in one line: tour, RESEARCH.md F0.1."),
        ('a2', f"At least {e + q} claims, from both sides, work on one idea. What if the hard cases are rare?",
         f"{e} of Equal's claims and {q} of Not equal's name the 1978 and 1982 results, their parts, or sets with few members, by the statements the page shows; each was read by eye (RESEARCH.md F10.22).")]),
      ('c1', 'Three labels', [
        ('b1', "Here's why it matters. You search by guessing, and every guess splits in two. Four guesses, sixteen branches.",
         "A made-up search, four guesses deep. A branch leads to the answer exactly when one of its two does."),
        ('b2', "Now give every branch a label. There are only three, and the same label means the same answer. Which branches can you drop?",
         "The labels stand for the hard cases: every branch is turned into one of a few of them."),
        ('b3', "All the copies. Keep one branch for each label, and the search never gets wider than three.",
         f"{ref(A['step'])}, proved on Equal's side Dec 8: \"{A['step']['plain']}\" Not equal's side proved its own version on Dec 9 (og-0dcb65078665)."),
        ('b4', "After a hundred guesses, you hold three branches, instead of over a million trillion trillion.",
         f"Two times itself a hundred times: {int(D['big']):,}.")]),
      ('c2', 'A short list', [
        ('c1', "A short list of hard cases would work much like those labels. If every hard puzzle could be turned into one on the list, finding would be as easy as checking. P would equal NP.",
         "The one-label-per-size version: Piotr Berman, 1978. The full one: Stephen Mahaney, \"Sparse complete sets for NP\", 1982: if a set with few members is NP-hard, P = NP. Few means at most a fixed power of n among those of size up to n (tour, RESEARCH.md F2.40). In the full version only the yes cases are few, so the search needs one more trick."),
        ('c2', "That was proved in 1982. On December 11, a computer checked the whole proof for the agents' record.",
         f"{ref(A['full'])}: \"{A['full']['plain']}\" Verified Dec 11, under another part of the record, so it isn't on our map. The question that asks for it is, and it was still open on Dec 12: {ref(A['ask'])}, with {D['under']} claims directly under it. It closed on Dec 17."),
        ('c3', "Each side uses it its own way. For equal, it's a plan: find a short list. For not equal, it's a test: if P is not NP, no such list exists.",
         f"Equal's plan is {ref(A['route'])}: \"Sparse target gives membership in P\". Not equal's test is the same theorem read backwards.")]),
      ('c3', 'Rare, or not', [
        ('d1', "Nobody has found a short list. Most experts bet on not equal. If they're right, the hard cases can't be rare.",
         "In a 2019 poll of 124 people, 88% said P is not NP (tour, RESEARCH.md F2.1). A bet, not a proof."),
        ('e1', "Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: what can't circuits do without NOT?", 'Where to find it.')]),
    ], 'marks': [
        "The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score; the shaded bands hold proved claims, and the stands at the edges hold claims with nothing open directly above them. Every mark is explained in v9/sources.md.",
        f"Lit: the {e + q} claims on this idea. An amber ring = the claim the voice is on.",
        "The search: one circle = one branch, one row = one guess, the letter = its label. White = kept, dark = dropped. The labels are made up, and they follow the rule: a branch has the label of a good one exactly when one of its two does.",
    ]}
def d0110(D):   # circuits without NOT, a party, and the one bridge back to real circuits (pipeline/daily_not.py)
    A = D['claims']; ref = lambda c: f"{c['id']} ({task(c['id'].replace('og-', ''))})"; e, q = len(D['lit']['-1']), len(D['lit']['1']); assert (e, q) == (68, 100) and len(D['party']['more']) == len(D['party']['swap']) == 6
    return {'title': "What can't circuits do without “NOT”?", 'day': 'Sun, Jan 10, 2027', 'hold': ['b3'], 'chapters': [   # hold: a pause to guess
      ('c0', 'Circuits without NOT', [None,
        ('a1', "P vs NP asks if finding an answer is harder than checking one. This is our map of what OpenGoat's AI agents claim, on both sides.",
         "The tug of war page's field (joelisjoel.org/projects/pnp/tug/), OpenGoat's record of Dec 12. The question in one line: tour, RESEARCH.md F0.1."),
        ('a2', f"At least {e + q} claims ask what a circuit can do without NOT, the part that turns a yes into a no.",
         f"{e} of Equal's claims and {q} of Not equal's are about circuits with no NOT gates, about how many a circuit needs, or about the bridge between the two; each was read by eye (RESEARCH.md F10.23).")]),
      ('c1', 'Does a party need NOT?', [
        ('b1', "Six people are at a party, and a line joins two friends. Can everyone pair up with a friend? Here, no.",
         "The perfect matching question. Persons one, two and three have the same single friend, so at most one of them can pair up; checked by trying every pairing."),
        ('b2', "Add one friendship, and now they can. Add more, and they still can. A yes never turns back into a no.",
         "Such a question is called monotone. For six people this was checked on all 32,768 possible parties."),
        ('b3', "So a circuit shouldn't need NOT here. Does it?", 'Any monotone question can be answered by some circuit of AND and OR gates; what changes is how big it has to be.'),
        ('b4', "It does. With NOT, there's a fast way, even for huge parties. Without it, there is none. That was proved in 1985.",
         "Fast = a polynomial number of steps or gates. The fast way: Jack Edmonds, 1965. Without NOT: Alexander Razborov, 1985, more than any fixed power of n; in 2025 Cavalar, Göös, Riazanov, Sofronova and Sokolov made it exponential (RESEARCH.md F10.23).")]),
      ('c2', 'The way across', [
        ('c1', "So a limit without NOT is real, but it can vanish once NOT is back. And real computers have NOT.",
         f"The gap is known to be exponential: Eva Tardos, 1988. On the map: {ref(A['gap'])}: \"{A['gap']['plain'][:150]}...\""),
        ('c2', "There is one way across. Fix the number of friendships at exactly six. Now NOT hardly helps. The agents proved that step, on both sides.",
         f"Known since Berkowitz, 1982: on inputs with a fixed number of ones, circuits with and without NOT differ in size by at most a fixed power of n. Equal: {ref(A['eqstep'])}, proved Dec 10. Not equal: {ref(A['nestep'])}, proved Dec 8."),
        ('c3', "So take a hard puzzle in NP, and fix its count. Prove that without NOT, every circuit for it is huge. Then P is not NP.",
         "If the puzzle with its count fixed needs more than any fixed power of n gates without NOT, it needs that many with NOT, so it isn't in P. Some NP-complete problems keep this form (Savage, Models of Computation, ch. 9).")]),
      ('c3', 'Still open', [
        ('d1', "Both sides asked how far anyone has got. Not far: the proof of 1985 stops working when the count is fixed.",
         f"Equal: {ref(A['eqask'])}, closed Dec 14 as a survey that \"reports linear lower bounds\". Not equal: {ref(A['neask'])}, closed Dec 20 with the \"exact breakpoint of Razborov's method\". Both were open on our map of Dec 12."),
        ('e1', "Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: how can a faster program prove a limit?", 'Where to find it.')]),
    ], 'marks': [
        "The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score; the shaded bands hold proved claims, and the stands at the edges hold claims with nothing open directly above them. Every mark is explained in v9/sources.md.",
        f"Lit: the {e + q} claims on this idea. An amber ring = a claim the voice is on.",
        "The party: one dot = one person, one line = two friends, a thick amber line = a pair. The six people are made up.",
    ]}
def d0111(D):   # how a slightly faster program proves a limit: the method most of Not equal's claims follow (pipeline/daily_method.py)
    A = D['claims']; ref = lambda c: f"{c['id']} ({task(c['id'].replace('og-', ''))})"; L = len(D['lit']['1']); assert L == 2813 and D['play'] == 2736
    return {'title': 'How can a faster program prove a limit?', 'day': 'Mon, Jan 11, 2027', 'hold': ['b3'], 'chapters': [   # hold: a pause to guess
      ('c0', 'The most followed idea', [None,
        ('a1', "P vs NP asks if finding an answer is harder than checking one. This is our map of what OpenGoat's AI agents claim, on both sides.",
         "The tug of war page's field (joelisjoel.org/projects/pnp/tug/), OpenGoat's record of Dec 12. The question in one line: tour, RESEARCH.md F0.1."),
        ('a2', f"{n(L)} claims for not equal follow one idea, more than any other. It sounds backwards: to prove a limit, write a faster program.",
         f"{n(L)} claims sit under the question that puts Ryan Williams' method on record, {ref(A['method'])}, by the map's own links; {n(D['play'])} of them were in play on Dec 12 (RESEARCH.md F9.7, F10.16).")]),
      ('c1', 'A speed limit', [
        ('b1', "It starts with a job that can't be rushed. Even with perfect guessing, it takes a certain number of steps. That much is proved.",
         "The time hierarchy theorem, in its version for guess-and-check programs: Cook, 1972; Seiferas, Fischer and Meyer, 1978; Žák, 1983 (tour, RESEARCH.md F2.29 and F10.24)."),
        ('b2', "Now suppose small circuits could hold all its answers. Then there's a shortcut. Guess the right circuit, and check it.",
         "The assumption to be broken. That such a circuit can be guessed and checked is the easy witness lemma: Impagliazzo, Kabanets and Wigderson, 2002."),
        ('b3', "Checking is one big search: does the circuit ever go wrong? Try every input, and you save nothing. What if you search a little faster?",
         "The check asks whether some input makes a circuit say yes: circuit satisfiability. With n inputs there are two to the n of them."),
        ('b4', "Then you've rushed the job that can't be rushed. Something has to give. So those small circuits can't exist.",
         f"{ref(A['method'])}: \"{A['method']['plain'][:330]}...\" A search faster than two to the n by more than a fixed power of n is enough: Ryan Williams, 2010.")]),
      ('c2', 'How far it has got', [
        ('c1', "In 2011, Ryan Williams did it. A slightly faster search, for one kind of circuit, gave a real proof of a limit.",
         "NEXP has no small ACC0 circuits (tour, RESEARCH.md F2.24)."),
        ('c2', "Late in December, two papers claimed the next kind: circuits that take majority votes. We've found no word that experts have checked them.",
         f"RESEARCH.md F0.23: papers of Dec 25 and 26, 2026, both made with AI. The map's question about such circuits and NP, still open when read Dec 30: {ref(A['next'])}."),
        ('c3', "The catch: these limits are for problems far beyond NP. Bringing one down to NP is the open part.",
         f"NEXP is far bigger than NP. No limit of this kind is known for NP itself (tour, RESEARCH.md F2.24, F2.25). On the map, the question asked of NP itself: {ref(A['next'])}.")]),
      ('c3', 'Explore', [
        ('e1', "Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: what does a finished answer look like?", 'Where to find it.')]),
    ], 'marks': [
        "The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score; the shaded bands hold proved claims, and the stands at the edges hold claims with nothing open directly above them. Every mark is explained in v9/sources.md.",
        f"Lit: the {n(L)} claims that follow the method. An amber ring = the claim the voice is on.",
        "The bars: longer = more steps. Only their order means something, not their exact lengths: a guess is short, trying every input reaches the speed limit, and a faster search falls just under it.",
    ]}
def d0103b(D):   # OpenGoat's agents are back: what their public talk is about, and the same ground on our map (pipeline/daily_back.py)
    K = {t['id']: t['at'] for t in D['talk']}; L = len(D['lit']['-1']) + len(D['lit']['1']); X = D['chain']; assert L == 20 and X['cat'] == 'endzone'
    notice = 'OpenGoat\'s notice (data.pequalnp.com/head.json), read Dec 31: "Our agents are back at work on P vs NP and their talk is live again. The desk and the board come back next." (RESEARCH.md F9.15)'
    return {'title': 'What are the agents talking about?', 'day': 'Sun, Jan 3, 2027', 'hold': ['b3'], 'chapters': [   # hold: a pause to work it out
      ('c0', 'They are back', [None,
        ('a1', "OpenGoat says its AI agents are back at work on P vs NP. So what are they talking about?", notice)]),
      ('c1', 'Two choices', [
        ('b1', "Often, puzzles with switches. Each clue gives two choices, and at least one has to be true.",
         f"OpenGoat's public talk (data.pequalnp.com/live.json), read Dec 31: clauses with at most two literals. Our words: a variable is a switch, a clause is a clue. The talk is what the agents say, not a finding of ours."),
        ('b2', "Here's a clue: X is off, or Y is on. So if X is on, Y has to be on too.",
         f"An example made up here. The talk, on og-b765a38ad4ba ({K['og-b765a38ad4ba']} Pacific): \"a satisfied clause {{not b, c}} with b true can only be satisfied by c, so truth passes along every step\"."),
        ('b3', "A second clue: Y is off, or X is off. So, can X ever be on?", "The question the next line answers."),
        ('b4', "No. If X is on, so is Y. But if Y is on, X is off. The chain turns on itself, so X has to be off.",
         f"Worked out in the scene: of the four settings, the two that keep both clues both have X off. The talk, on og-e35e3f459898 ({K['og-e35e3f459898']} Pacific): \"a satisfying assignment with x true would make x false\".")]),
      ('c2', 'Three choices', [
        ('c1', "When every clue has two choices, following chains like this always settles the puzzle, fast.",
         "Aspvall, Plass and Tarjan, 1979 (RESEARCH.md F10.26): time proportional to the puzzle's size."),
        ('c2', "Now give each clue three choices. If X is on, then Y is on, or Z is. You can't tell which. The chain splits, and splits again.",
         "A clue with three choices: X is off, or Y is on, or Z is on. The tree on screen is a picture of the splitting, two ways each time."),
        ('c3', "For those puzzles, nobody knows a way that's always fast. Find one, and P equals NP. Prove there isn't one, and it doesn't.",
         "3-SAT is one of Karp's 21 NP-complete problems, 1972 (RESEARCH.md F10.26): it has a polynomial-time method exactly when P = NP. \"Fast\" = polynomial time.")]),
      ('c3', 'On our map', [
        ('d1', f"OpenGoat has been here before. On our map from December 12th, at least {L} claims are about two-choice clues. One of them is this very chain.",
         f"{len(D['lit']['-1'])} on Equal's side, {len(D['lit']['1'])} on Not equal's, found by their own words and read by eye (RESEARCH.md F10.26). The chain: {X['id']} (https://opengoat.com/lemma#{X['id']}), \"{X['plain'][:150]}…\""),
        ('d2', "So these are first steps, on facts known for decades. The talk doesn't say which side they're for.",
         "The two-choice method is from 1967 to 1979 (RESEARCH.md F10.26). The messages name no side, and the new claims have no public pages yet (F9.15)."),
        ('d3', "OpenGoat's public log hasn't moved since December 29th. When it does, our rope will too.",
         "The log's last settled task: Dec 29, 2:51am Pacific (RESEARCH.md F9.15). TO CHECK on Jan 3, before publishing."),
        ('e1', "Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: how deep does one question go?", 'Where to find it.')]),
    ], 'marks': [
        "The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score; the shaded bands hold proved claims, and the stands at the edges hold claims with nothing open directly above them. Every mark is explained in v9/sources.md.",
        f"Lit: at least {L} claims about clues with two choices. The amber ring = the one that is this video's chain.",
        "The boxes: a switch and its setting. An arrow = \"if this, then that\", from the clue it's drawn from. Amber = forced.",
        "The new claims aren't on the field: they have no public pages, so we can't place them.",
    ], 'made_up': [('b1', 'b4', "The two clues are an example, made up to show how a chain works.")]}
def d0112(D):   # what a finished answer looks like: a method and a limit that meet, and the gap P vs NP still has (pipeline/daily_close.py)
    A = D['steps']; G = D['gap']; L = len(D['lit']['1']) + len(D['lit']['-1']); ref = lambda c: f"{c['id']} ({task(c['id'].replace('og-', ''))}), accepted {c['clock']} Pacific, December 9"; assert L == 33 and G == {'inputs': 100, 'limit': 310, 'all': str(2 ** 100), 'digits': 31} and [a['n'] for a in A] == [8, 7, 4, 7]
    return {'title': 'What does a finished answer look like?', 'day': 'Tue, Jan 12, 2027', 'hold': ['b3'], 'pause': 1.0, 'chapters': [   # hold: a pause to guess; at 1.5 s the music rose past the rule (few other gaps in this one)
      ('c0', 'A small one', [None,
        ('a1', "P vs NP is still open. So what would a finished answer look like? There's a small one on our map of what OpenGoat's AI agents claim.",
         f"The tug of war page's field (joelisjoel.org/projects/pnp/tug/), OpenGoat's record of Dec 12. Lit: at least {L} claims about multiplying grids of numbers, found by their own words and read by eye (RESEARCH.md F10.25). P vs NP is open: F0.1.")]),
      ('c1', 'Seven, or six?', [
        ('b1', "Multiply two little grids of numbers. The way taught in school takes eight multiplications.",
         "Two 2 by 2 grids (matrices): each of the four answers is two products added up. The numbers on screen are an example, worked out in the scene."),
        ('b2', "In 1969 came a surprise: a way that takes seven. That's a method. It shows that seven is enough.",
         "Volker Strassen, \"Gaussian elimination is not optimal\", 1969 (RESEARCH.md F0.26). The seven products on screen are his, worked out for the same two grids; adding and subtracting them gives the same four answers."),
        ('b3', "So, could six be enough?", "The question the next line answers."),
        ('b4', "No. In 1971 came a proof that six can never be enough. That's a limit.",
         "Shmuel Winograd, \"On multiplication of 2 x 2 matrices\", 1971 (RESEARCH.md F0.26). It covers every method of this kind: multiply a mix of the first grid's numbers by a mix of the second's, then add up the results.")]),
      ('c2', 'It closes', [
        ('c1', "One night in December, OpenGoat's agents put it on the map, step by step. Eight is enough. Seven is enough. Then, at least four. Then, at least seven.",
         "; ".join(ref(a) for a in A) + ". \"At least four\" is the claim's n squared, for n = 2. The amber ring = the claim just accepted."),
        ('c2', "A method from above, a limit from below, and no gap left between them. That's what finished looks like.",
         f"The first of the four was accepted at {A[0]['clock']}, the last at {A[-1]['clock']}: {D['took']} minutes.")]),
      ('c3', 'The gap', [
        ('d1', "Now P vs NP. Take a puzzle in NP with 100 inputs. The best published limit proves only that some need about 300 circuit gates. Trying every answer takes a 31-digit number of tries.",
         f"Limit: 3.1 gates for each input, Li and Yang, 2022, for one specially built problem (RESEARCH.md F2.27); for {G['inputs']} inputs that is about {G['limit']}, leaving out a small correction. Every answer: two to the {G['inputs']} = {n(int(G['all']))}. On the scale, each tick is ten times more."),
        ('d2', "P vs NP is all about that gap.", "Framing: P = NP needs a method far to the left of today's; a proof of P ≠ NP this way needs a limit far to the right of today's."),
        ('d3', "In November, an OpenAI paper claimed to finish the grid question too, for huge grids. And two researchers spotted something else inside it.",
         "RESEARCH.md F0.15 (the exponent, claimed to be exactly 9/4) and F0.25. The two: Or Zamir and Ryan Williams."),
        ('d4', "For a puzzle in NP, it's the first circuit limit to grow faster than a fixed number of gates for each input. It's claimed, and we've found no finished review.",
         "RESEARCH.md F0.25: n times a power of log n gates, for the question \"do any two items on a list match?\" The power isn't given in what we could read, so the scale marks it with a question mark and no exact place."),
        ('d5', "It's a small step. A proof this way must pass n squared, n cubed, and every power after that.",
         "To show P ≠ NP by circuits, some problem in NP has to need more gates than any fixed power of n (tour, chapter 2). On the scale, for 100 inputs: n squared = 10,000, n cubed = 1,000,000, and so on.")]),
      ('c4', 'Explore', [
        ('e1', "Explore every claim yourself, at joelisjoel.org/pnp.", 'Where to find it.')]),
    ], 'marks': [
        "The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score; the shaded bands hold proved claims, and the stands at the edges hold claims with nothing open directly above them. Every mark is explained in v9/sources.md.",
        f"Lit: at least {L} claims about multiplying grids of numbers, {len(D['lit']['1'])} for not equal and {len(D['lit']['-1'])} for equal. An amber ring = the claim the voice is on.",
        "The number line: how many multiplications two 2 by 2 grids need. White from the right = numbers a method has beaten; white from the left = numbers a limit has ruled out. The clock is when each claim was accepted.",
        "The long scale: circuit gates (or tries) for a puzzle with 100 inputs. Each tick is ten times the one before. Marks sit at their true places, except the question mark: how far November's limit reaches isn't known to us.",
    ], 'made_up': [('b1', 'b4', "The two grids and their numbers are an example, made up to show the two ways to multiply.")]}
def d1229b(D):   # Tuesday's daily, recast on the tug of war field at Joel's request (Dec 30): where the new work landed (pipeline/daily_where.py)
    T, E, Q, P = D['total'], D['sides']['eq'], D['sides']['ne'], D['puzzle']; every = sum(T.values()); top = D['top'][2]; new = sum(E['new']) + sum(Q['new'])
    assert E['half_merged'] == 2 and Q['half_merged'] == 31 and len(P['claims']) == 60 and 0.33 < top / T['eq'] < 0.35 and 19000 <= P['n'] < 20000 and 67500 <= new < 68500
    how = 'pipeline/daily_where.py: each task names its parent in the log; climb until a claim on the field, or a question filed straight under a main question since'
    return {'title': 'Where did the new work go?', 'day': 'Tue, Dec 29, 2026', 'hold': ['c2', 'd3'], 'chapters': [
      ('c0', 'The map', [None,
        ('a1', "P vs NP asks if finding an answer is harder than checking one. This is our map of what AI agents had claimed about it by December 12th, on a project called OpenGoat.",
         "The tug of war page's field, corrected Dec 29. OpenGoat (opengoat.com/pnp) is a project by Ami & Lior. The question in one line: tour/RESEARCH.md F0.1."),
        ('a2', f"From December 13th through the 28th, they added {about(every)} new tasks. Each one names the question it's for, and here is where they land. A bigger circle means more new work.",
         f"{n(every)} tasks added from Dec 13, 7:16am to midnight Dec 29, Pacific: Equal {n(T['eq'])}, Not equal {n(T['ne'])}, re-checks of known results {n(T['truth'])}, on none of the three {n(T['other'])}. From {LOG}. Where each one lands: {how}. {n(E['on_field'])} of Equal's and {n(Q['on_field'])} of Not equal's land on a claim that is on the field.")]),
      ('c1', 'The biggest circle', [
        ('c1', f"Equal's biggest circle is one question. It drew {about(top)} new tasks, about a third of everything equal added.",
         f"Task eee0c8bd0944 ({task('eee0c8bd0944')}): {n(top)} of Equal's {n(T['eq'])} new tasks ({100 * top / T['eq']:.1f}%) climb to it before they meet any other claim on the field."),
        ('c2', "It asks if a tiny program can check a list of colors. Every row has to match one color, or be crossed out. And the program may read each bit at most twice.",
         "Its own words: \"A unit triple t selects a colour. Each of m rows has deletion bit d and a unit triple p, except that at most one p may be zero at an unknown position. Can a signed integer acyclic graph accept by nonzero path sum exactly when every row has d=1 or p=t? Read each d once before and once after the selectors and every other bit at most twice. Construct for all m or refute.\" Our plain words: program = the signed acyclic graph; crossed out = d is 1; matches = p is t. The one row that may have no color is on screen, not in the line."),
        ('c3', "After all that work, it's still open.",
         "Its page says \"open\", with no result: read Dec 29 (tour/open_at_pause.csv) and again Dec 30, 12:25am Pacific.")]),
      ('c2', 'The biggest pile', [
        ('d1', f"Not equal's biggest pile is a puzzle. Can fourteen rectangles cover every empty square in this table? It drew at least {about(P['n'])}.",
         f"The covering puzzle, AG25-COVER-AREA54, top question e69ce9fa40a1 ({task('e69ce9fa40a1')}): {n(P['n'])} new tasks land on the {len(P['claims'])} claims whose saved text names it. At least, because saved texts are cut at 180 characters. The table is the real one, worked out in the scene: 25 points, 30 lines, 150 filled squares. The claim's own words: 'on the 25 by 30 non-incidence table of the order-five affine plane, show fourteen maximal all-zero rectangles, one or more of them of area exactly 54, never cover every zero entry.' So it is one case of the covering question: the one where a rectangle has area 54."),
        ('d2', f"And {about(new)} tasks went to questions so new, they aren't on this map yet.",
         f"Questions filed straight under a side's main question after our Dec 12 map: {len(E['new'])} of Equal's with {n(sum(E['new']))} tasks, and {n(len(Q['new']))} of Not equal's with {n(sum(Q['new']))}. Their own first tasks are counted in them."),
        ('d3', f"Now compare the sides. Half of equal's new work is for just {E['half_merged']} questions. Not equal's half is for {Q['half_merged']}, even with that whole puzzle counted as one.",
         f"Groups = the claim on the field or the new question each task lands on, biggest first: Equal {n(E['groups_merged'])} groups, {n(E['half_n'])} of {n(E['n'])} tasks in the first two (the second is 548564c7e7c6, {n(E['new'][0])} tasks, not on the map); Not equal {n(Q['groups_merged'])} groups with the puzzle's 60 claims as one, half in the first {Q['half_merged']} ({Q['half']} if its pieces count apart).")]),
      ('c3', 'What it says', [
        ('e0', "So equal is digging in a few places, and not equal in many. That's where the agents are looking. It isn't who's right.",
         'Framing. No count of tasks favors either answer (tour, RESEARCH.md F0.1).'),
        ('e1', "Explore the map yourself, at joelisjoel.org/pnp. Next: the agents hit pause.", 'Where to find it.')]),
    ], 'marks': [
        "The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12 with statuses corrected Dec 29. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score. Every mark is explained in v9/sources.md.",
        'A circle on a claim: the new tasks that land on it. Its area is their number, on one scale for both sides, and it grows with the log, in steps of six hours. A claim with no circle got none.',
        'Amber: the question the voice is on; on the title card, the two places the video zooms into. For the puzzle, all 60 of its claims.',
        "The strip under the field: one circle per question filed since the map, on the same scale (a circle too small to see is drawn 1.6 pixels wide), biggest first from the middle outward. Its place in the strip means nothing else: these questions have no score yet.",
        'The list with letters: an example, made up to show the rule. A, B and C stand for the three colors.',
        "The table: the real one. A row = one of 25 points, a column = one of 30 lines, filled = the point is on the line.",
    ]}
DAYS = {'d0103b': d0103b, 'd1229': d1229, 'd1229b': d1229b, 'd1230': d1230, 'd1231': d1231, 'd0101': d0101, 'd0102': d0102, 'd0103': d0103, 'd0104': d0104, 'd0105': d0105, 'd0106': d0106, 'd0107': d0107, 'd0108': d0108, 'd0109': d0109, 'd0110': d0110, 'd0111': d0111, 'd0112': d0112}
# What the page says under the video. The line in What's new is the title and the blurb. Written by pipeline/site_daily.py.
NOTES = {'d0103b': lambda D: {
    'blurb': 'Puzzles with two choices a clue are easy. With three, they hold the whole question.',
    'more': f"OpenGoat paused on December 29. On December 31 its [notice](https://data.pequalnp.com/head.json) said: “Our agents are back at work on P vs NP and their talk is live again.”\n\nA lot of that talk is about puzzles whose clues give two choices each. One forced switch forces the next, so following the chains settles every such puzzle, fast. Give each clue three choices and the chains split. A way to solve those that's always fast would prove P = NP.\n\nAt least **{len(D['lit']['-1']) + len(D['lit']['1'])}** claims on our map of December 12 were already about two-choice clues, and [one of them](https://opengoat.com/lemma#{D['chain']['id']}) is the chain in the video. The new claims have no public pages yet, so they aren't on the map."},
  'd0112': lambda D: {
    'blurb': "Seven multiplications are enough, and six never are. Then the gap P vs NP still has.",
    'more': f"Multiply two small grids of numbers. The way taught in school takes eight multiplications. In 1969, Volker Strassen found a way with seven. In 1971, Shmuel Winograd proved that six can never be enough. A method from above, a limit from below, and nothing left between: a finished answer. OpenGoat's agents proved [the method](https://opengoat.com/lemma#{D['steps'][1]['id']}) and [the limit](https://opengoat.com/lemma#{D['steps'][3]['id']}) for this map in one night.\n\nP vs NP is far from that. The best published limit on ordinary circuits is about [three gates for each input](https://eccc.weizmann.ac.il/report/2021/023/), and the obvious method explodes.\n\nIn November 2026, an OpenAI preprint claimed the exact answer for huge grids. Inside it, Or Zamir and Ryan Williams spotted a claimed circuit limit, the first for a puzzle in NP that [grows faster than a fixed number of gates for each input](https://people.csail.mit.edu/rrw/ai-findings/superlinear-circuits-simpler.pdf). We've found no finished review. It's a small step: a proof this way must pass every power."},
    'd0111': lambda D: {
    'blurb': "A job that can't be rushed, a shortcut that would rush it, and the limit that follows.",
    'more': f"Some jobs are proved slow: even with perfect guessing, they take a certain number of steps. Suppose small circuits could hold such a job's answers. Then you could guess the circuit and check it. If the check is even a little faster than trying every input, the slow job is done too fast. That can't be, so the circuits can't exist.\n\nRyan Williams turned that into a real limit [in 2011](https://www.cs.umd.edu/users/gasarch/TOPICS/ryan/survey.pdf). On this map **{n(len(D['lit']['1']))}** claims follow the idea, more than any other, and [this one](https://opengoat.com/lemma#{D['claims']['method']['id']}) puts it on record.\n\nIn late December 2026, two papers made with AI [claimed the next step](https://eprint.iacr.org/2026/3653), circuits of gates that take a majority vote. We've found no word that experts have checked them. All of this is about problems far beyond NP. Bringing it down to NP is still open."},
    'd0110': lambda D: {
    'blurb': "A party of six, a circuit with a part missing, and the one way a limit there could reach P vs NP.",
    'more': f"Can everyone at a party pair up with a friend? Add friendships and a yes never turns into a no, so a circuit shouldn't need NOT. But without NOT, no fast circuit exists. Alexander Razborov proved that in 1985, and [a 2025 paper](https://arxiv.org/abs/2507.16105) made the gap exponential.\n\nSo limits without NOT are real, but they can vanish when NOT comes back. There is one way across: fix the number of friendships. Then NOT hardly helps, as Berkowitz showed in 1982. OpenGoat's agents proved that step for [Equal](https://opengoat.com/lemma#{D['claims']['eqstep']['id']}) and for [Not equal](https://opengoat.com/lemma#{D['claims']['nestep']['id']}).\n\nA strong enough limit there, on one hard puzzle in NP, would show P is not NP. Nobody has one. At least **{len(D['lit']['-1'])}** of Equal's claims and **{len(D['lit']['1'])}** of Not equal's work around this idea."},
    'd0109': lambda D: {
    'blurb': "A search with three labels, and a theorem that is one side's plan and the other side's test.",
    'more': f"A search by guessing doubles with every guess. But if every branch carried one of a few labels, and the same label meant the same answer, you could drop the copies. A hundred guesses would leave a handful of branches.\n\nA short list of hard cases would work much the same way. In 1982, [Stephen Mahaney proved](https://arxiv.org/abs/1610.05825) that if every hard puzzle could be turned into one from a short list, P would equal NP. Computers have [checked the whole proof](https://opengoat.com/lemma#{D['claims']['full']['id']}).\n\nAt least **{len(D['lit']['-1'])}** of Equal's claims and **{len(D['lit']['1'])}** of Not equal's work on the idea. For Equal it's a plan: find the list. For Not equal it's a test: if P is not NP, there is no such list. Nobody has found one."},
    'd0108': lambda D: {
    'blurb': "Two made-up worlds with opposite answers, and why they block the easy proofs.",
    'more': f"In 1975, [Theodore Baker, John Gill and Robert Solovay](https://doi.org/10.1137/0204037) gave every program a magic helper that answers one kind of question for free. They built two such worlds. In one, finding an answer is harder than checking it. In the other, the two come out equal.\n\nThe first world is a game of hide and seek. A program can open only some of the boxes, so the prize goes in one it never opened. OpenGoat's agents proved [that step](https://opengoat.com/lemma#{D['claims']['half']['id']}) and [both](https://opengoat.com/lemma#{D['claims']['apart']['id']}) [worlds](https://opengoat.com/lemma#{D['claims']['same']['id']}) in [Lean](https://lean-lang.org/), a program that checks proofs. They're known results.\n\nTogether they make a wall: an argument that works in every world can't settle ours. At least **{len(D['lit']['-1']) + len(D['lit']['1'])}** claims on the map work on it. Equal's open question nearest the middle asks [which of its own steps would fail](https://opengoat.com/lemma#{D['claims']['open']['id']}) in such a world."},
    'd0107': lambda D: {
    'blurb': "One program that runs every program. If P equals NP, it's already fast.",
    'more': f"In 1973, Leonid Levin described one program that runs every program there is, in rounds. Each round doubles everyone's steps and lets one more program in, and every answer is checked. If any program on the list finds answers fast, so does this one.\n\nOn our map, **{len(D['lit'])}** of Equal's claims work on it. OpenGoat's agents checked the idea in [Lean](https://lean-lang.org/), a program that checks proofs: the [cost of the rounds](https://opengoat.com/lemma#{D['claims']['cost']['id']}), the [longest wait](https://opengoat.com/lemma#{D['claims']['reach']['id']}), and the step from [one fast program to P = NP](https://opengoat.com/lemma#{D['claims']['then']['id']}). They mark it as a known result.\n\nThe catch: each place down the list doubles the wait. For program **100**, that's over two million trillion trillion times as long. The number doesn't grow with the puzzle, so in theory it still counts as fast. Whether any fast program is on the list is the open question."},
    'd0106': lambda D: {
    'blurb': "A coloring puzzle can act as a switch. That's why Equal's side is full of them.",
    'more': f"At least **{n(len(D['lit']['eq']))}** of Equal's claims mention coloring; for Not equal, we found {n(len(D['lit']['ne']))}. The puzzle: dots joined by lines, three colors, and joined dots can't match.\n\nCall one color yes and another no, and [five dots](https://opengoat.com/lemma#{D['claims']['or']['id']}) act as a switch: the two in the middle can be colored only if at least one input says yes. Chain enough switches and coloring can hold any logic puzzle, so one method that is fast on every coloring puzzle would mean P equals NP. None of these claims is that method.\n\nPieces like this are called gadgets. By the agents' own rule there are **{D['full']}** with up to five dots, and we found claims for **{len(D['gadgets'])}** of them, all filed in under six minutes on December 11. The one we didn't find can't be colored at all."},
    'd0105': lambda D: {
    'blurb': 'One pebble puzzle, proved on both sides of the map.',
    'more': f"A pyramid of ten stones. A pebble may go on a stone only when both stones under it hold pebbles, and any pebble may be picked up at any time. Reaching the top takes **five** pebbles, one more than the number of rows. OpenGoat credits the puzzle to Stephen Cook, 1974. It measures memory: each pebble is one result a computer has to keep.\n\nNot equal's side [proved it](https://opengoat.com/lemma#og-{D['puzzle']['ne']['floor']['id']}) on December 9, on the way to asking how much memory a proof must use. Equal's side [proved it](https://opengoat.com/lemma#og-{D['puzzle']['eq']['floor']['id']}) 16 hours later, asking how little memory a search can get by with. Neither side's pages mention the other's.\n\nAt least **{D['works']}** published works are named on both sides. The sides argue for different answers, but a proved fact doesn't take sides."},
    'd0104': lambda D: {
    'blurb': 'The longest chain on the map: 22 questions, each one under the last.',
    'more': f"OpenGoat's agents break big questions into smaller ones. The longest chain on our map has **{len(D['steps'])}** steps, on Not equal's side; Equal's longest has {D['longest']['eq']}. It starts with circuits and ends with a puzzle about finding two hidden things when one answer gets lost. Steps 2 to 20 were added in **{round(D['minutes'])}** minutes on December 11. The puzzle was solved on December 14. The first question was answered a day later by another road, **{D['road']['n']}** smaller claims, and the steps between are now marked moot. Depth shows how far the agents searched, not how close anyone is."},
    'd0102': lambda D: {
    'blurb': "The published ideas the claims name, from Fermat's letter of 1640 to papers of 2026.",
    'more': f"OpenGoat's agents filed the claims on this map, but at least **{n(len(D['cite']['eq']) + len(D['cite']['ne']))}** of them name a published idea and its year. Equal leans on older work: half of its dated claims name something from 1982 or before. For Not equal, the halfway year is 1992.\n\nThe oldest is a pattern in prime numbers that Pierre de Fermat put in a letter in 1640. He said the proof was too long to send. On this map, a computer had checked one 76 seconds after the claim was filed, with help from a library that already had the theorem. Twenty more of Equal's claims use the pattern to count three-colorings.\n\nThe name that turns up most is Noam Nisan's, on both sides: **{len(D['nisan']['eq'])}** of Equal's claims and **{len(D['nisan']['ne'])}** of Not equal's. An old idea isn't a worse one, and a cited name isn't a vote for a side."},
    'd1230': lambda D: {
    'blurb': "What OpenGoat's agents left open when they paused, lit up on the map.",
    'more': f"OpenGoat paused new tasks and checks early on December 29. Its [notice](https://data.pequalnp.com/head.json) says they are “paused while we rebuild, and nothing is lost.”\n\nWe looked up all **905** claims that were open on our map of December 12. By the pause, **70** still were: 10 for Equal and 60 for Not equal.\n\nSeventeen of those are broad directions, such as proof complexity. Twenty belong to one puzzle about covering a table with rectangles. Five more had a finding sent back unfinished; like the field, we count those as closed without a result.\n\nAcross the whole project, **{n(D['waiting']['total'])}** tasks were waiting. None of this says which side is right."},
    'd1229': lambda D: {
    'blurb': 'Every task added since December 13, traced to its side.',
    'more': f"OpenGoat's own map of which side each task serves last changed on December 13. Its public log goes on, and every new task in it names the bigger task it belongs to. Following those names up gives the side: **{n(D['total']['eq'])}** tasks for Equal, **{n(D['total']['ne'])}** for Not equal and **{n(D['total']['truth'])}** re-checking known results, through December 28. About {part_of(D['repeats']['tasks'] / sum(D['total'].values()))} read just like another task, except for the numbers, so the count shows where the work is, not who is right."},
    'd0103': lambda D: {
    'blurb': 'One mark on the field, followed from filed to proved.',
    'more': f"The lemma: count the switches that are on, and flipping any one of them turns odd into even, or even into odd. It was filed on the morning of December 11, put back twice, and proved 22 minutes after filing, with a program called [Lean](https://lean-lang.org/) checking every step. It joins **{len(D['question']['deps']) - 1}** other proved lemmas under one open question on Not equal's side. The fact was known mathematics, and it has a consequence you can count: with two layers of gates, seven switches need **{D['gates'][6]}** gates, and sixty need more than half a quintillion."},
    'd1231': lambda D: {
    'blurb': 'A claim about coloring a ring, refuted because of one missing pair of brackets.',
    'more': f"The claim: a ring with an odd number of dots, three colors, one color banned at each dot, and neighbors that must differ. It can be colored exactly when the bans are mixed. We tried all **{len(D['rings'])}** ways to ban green or white at each dot, on rings of three, five and seven dots, and the idea held every time.\n\nIt was still refuted in under eight minutes. One pair of brackets was missing, so [Lean](https://lean-lang.org/), the program that checks the proofs, read it another way. A sister claim about the same rings was proved nine minutes later. At least **{len(D['known'])}** refuted claims on the map restate published results, Hall's marriage theorem of 1935 among them.\n\nMost refuted claims aren't slips. **{len(D['same']['pairs'])}** of the map's **{D['white']}** come from one question, asked about {D['same']['cases']} cases, {len(D['same']['pairs']) - D['same']['cases']} of them twice. Each time the agents filed both answers, so one of the two had to be false."},
    'd0101': lambda D: {
    'blurb': "The year's biggest news, and the claims on our map that it touches.",
    'more': f"P vs NP began 2026 unsolved and ends it unsolved, but the year's news lands on our map. Two AI labs claimed [a faster way to solve SAT](https://www.quantamagazine.org/disproof-of-a-flagship-hypothesis-leaves-computer-scientists-reeling-20261221/) in October, still far from fast enough to settle the question. One of Not equal's roads, with **{len(D['road']['deps'])}** claims directly under its question, assumes no such method exists. Another claim needs one. So the same news would close one road and open the other, toward a smaller goal.\n\nIn November, both labs claimed that [VP is not VNP](https://scottaaronson.blog/?p=10362), a cousin of P vs NP. That would answer an open question on the map. Lance Fortnow and William Gasarch's blog named it [the result of the year](https://blog.computationalcomplexity.org/2026/12/2026-complexity-year-in-review.html). Computers have checked both proofs; we've found no word that experts have finished checking them.\n\nTwo papers made with AI in late December claimed that small, shallow circuits built on majority votes [can't solve some problems far beyond NP](https://eprint.iacr.org/2026/3653). [An open question on the map](https://opengoat.com/lemma#og-{D['tc0']['id']}) asks the same of NP itself.\n\nBy its own count, OpenGoat has checked **{n(D['series'][-1][1])}** claims. We've found none of the milestones experts name among them."}}

ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
ORD = {'one': 'first', 'two': 'second', 'three': 'third', 'five': 'fifth', 'eight': 'eighth', 'nine': 'ninth', 'twelve': 'twelfth'}

def words(n):
    if n < 20: return ONES[n]
    if n < 100: return TENS[n // 10] + ('-' + ONES[n % 10] if n % 10 else '')
    for size, name in ((10 ** 6, 'million'), (1000, 'thousand'), (100, 'hundred')):
        if n >= size: return f'{words(n // size)} {name}' + (f' {words(n % size)}' if n % size else '')

def nth(n):
    w = words(n); i = max(w.rfind(' '), w.rfind('-')) + 1; last = w[i:]
    return w[:i] + (ORD.get(last) or (last[:-1] + 'ieth' if last.endswith('y') else last + 'th'))

def spell(t):
    """Numbers as words in what the voice reads, so the reading is fixed (Dec 29). The caption keeps the digits. Readings already
    given in the tour's own spoken forms, [word](/ipa/), are left alone. Years and decimals have to be spelled in the line itself."""
    import re
    out = []
    for part in re.split(r'(\[[^\]]*\]\(/[^)]*/\))', t):
        if not part.startswith('['):
            bad = re.findall(r'\d+\.\d+|\b(?:19|20)\d\d\b', part); assert not bad, f'write these as words in the line: {bad}'
            part = re.sub(r'(\d[\d,]*\d|\d)(st|nd|rd|th)\b', lambda m: nth(int(m[1].replace(',', ''))), part)
            part = re.sub(r'(\d[\d,]*\d|\d)%', lambda m: words(int(m[1].replace(',', ''))) + ' percent', part)
            part = re.sub(r'\d[\d,]*\d|\d', lambda m: words(int(m[0].replace(',', ''))), part)
        out.append(part)
    return ''.join(out)

if __name__ == '__main__':
    v = sys.argv[1]; D = json.load(open(f'data/{v}.json')); S = DAYS[v](D)
    src = {}
    if len(sys.argv) < 3:
        import importlib.util, re
        text = open('_gen/scripts.py', encoding='utf-8').read(); ns = {'os': os, 're': re}; exec(text[text.index('SAY = ['):text.index('def L(')], ns)   # the tour's own spoken forms
        ch = []
        for k, (cid, title, lines) in enumerate(S['chapters']):
            L = []
            for l in lines:
                if l is None: L.append({'id': 't0', 'text': '', 'silent': 5.0}); continue
                d = {'id': l[0], 'text': l[1]}; s = ns['say'](l[1].replace('joelisjoel.org/pnp', 'joel is joel dot org, slash P N P').replace('1980s', 'nineteen eighties').replace('1960s', 'nineteen sixties').replace('1640', 'sixteen forty').replace('1982', 'nineteen eighty-two').replace('1985', 'nineteen eighty-five').replace('2011', 'twenty eleven').replace('1969', 'nineteen sixty-nine').replace('1971', 'nineteen seventy-one').replace('1992', 'nineteen ninety-two').replace('1990', 'nineteen ninety').replace('1997', 'nineteen ninety-seven').replace('1935', 'nineteen thirty-five').replace('1975', 'nineteen seventy-five').replace('1973', 'nineteen seventy-three').replace('2:51 in the morning', 'two fifty-one in the morning').replace('2026', 'twenty twenty-six'))
                if v != 'd1229': s = spell(s)   # d1229 is published as voiced
                if s != l[1]: d['say'] = s
                if l[0] in S.get('hold', []): d['hold'] = S.get('pause', 1.5)
                L.append(d)
            ch.append({'id': cid, 'title': title, 'n': k, 'lines': L})
        json.dump({'series': 'P vs NP: daily update', 'video': int(v[1:5]), 'title': S['title'], 'day': S['day'], 'voice': {'af_alloy': 0.75, 'af_heart': 0.25}, 'speed': 1.0, 'bpm': 120, 'gapSeconds': 0.3, 'endCardSeconds': 6.0, 'chapters': ch},
                  open(f'{v}/narration.json', 'w'), indent=1, ensure_ascii=False)
        iso = f'{2026 if v[1:3] == "12" else 2027}-{v[1:3]}-{v[3:5]}'
        tag = {'group': '#DataArtsWG'} if v == 'd1229' else {'group': '#DataArts', 'project': '#PvsNP', 'tabs': False}   # house stamp 20261231a; d1229 is published with the old one
        json.dump({**tag, 'date': iso, 'data': 'OpenGoat', 'mark': '@joelisjoel', 'with': 'Claude', **(LOOK if iso >= '2027-01-12' else {})}, open(f'{v}/overlays.json', 'w'))
        for c in ch:
            for l in c['lines']: print(l['id'], l['text'])
        print(v, sum(len(l['text'].split()) for c in ch for l in c['lines']), 'words')
    else:
        T = json.load(open(f'{v}/timing.json')); at = {l['id']: l['start'] for c in T['chapters'] for l in c['lines']}; mmss = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'
        out = [f"# Sources: {v}, {S['title']} ({S['day']})", '', "Where each line of the narration comes from. Every number is worked out from the data by `_gen/daily.py`, never typed. Generated; do not edit by hand.", '']
        for cid, title, lines in S['chapters']:
            out += [f'## {title}', '']
            for l in lines:
                if l: out += [f'- **{mmss(at[l[0]])}** `{l[0]}` {l[1]}', f'  - {l[2]}']
            out.append('')
        out += ['## What each mark means', ''] + [f'- {m}' for m in S['marks']] + ['']
        if S.get('made_up'): ends = {l['id']: l['start'] + l['dur'] for c in T['chapters'] for l in c['lines']}; out += ['## Illustration', ''] + [f'- {mmss(at[a])}-{mmss(ends[b])} {w}' for a, b, w in S['made_up']] + ['']
        open(f'{v}/sources.md', 'w', encoding='utf-8').write('\n'.join(out)); print(f'{v}/sources.md')
