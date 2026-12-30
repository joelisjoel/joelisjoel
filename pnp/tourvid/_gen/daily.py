# The daily videos (at Joel's request, Dec 28). One folder a day, d<month><day>, about a minute
# each. Usage, from pnp/tourvid: python3 _gen/daily.py d1229        writes d1229/narration.json (before voicing)
#                                python3 _gen/daily.py d1229 sources writes d1229/sources.md (after voicing: it reads timing.json)
# Every number a line says is worked out here from data/<day>.json, never typed, so a line can't drift from its picture.
import json, os, sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
sys.path.insert(0, '_gen')
n = lambda x: f'{x:,}'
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
    R, X, Q = D['rope'], D['claim'], D['question']; pt = lambda s: datetime.datetime.fromtimestamp(s, ZoneInfo('America/Los_Angeles'))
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
      ('c3', 'Since Sunday', [
        ('d1', f"Since Sunday, equal has settled about {about(R['eq'])} tasks, and not equal about {about(R['ne'])}. Each is one small fact. No number of them answers the question.",
         f"Counted by this project from {LOG}: {n(R['eq'])} and {n(R['ne'])} tasks settled from midnight Dec 27 to midnight Dec 30, Pacific (pipeline/settled_log.py). A settled task has its result: a proof, a refutation or an answer. No count of lemmas favors either answer (tour, RESEARCH.md F0.1)."),
        ('e1', "Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: which new lemma holds up the most?", 'Where to find it.')]),
    ], 'marks': [
        "The field, in every shot: the tug of war page's own, OpenGoat's record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Down = its place in the record; toward the middle = our score; the shaded bands hold proved claims. The amber ring marks the claim this video follows. Every mark is explained in v9/sources.md.",
        'Switches: seven, amber = on. The number under them counts the ones that are on.',
        "The line of time: true to scale, Dec 11, 7:15 to 7:45am, Pacific. Amber = the claim was picked up; the ends are lines on the task's own page. The second try lasted five seconds.",
        "Red lines: from the open question to each of the 52 proved claims it names. Many stand almost on top of each other on the field, so the panel counts them out: one dot = one claim, the ring marks ours.",
        "The 64 strips: one strip = one odd pattern of seven switches, amber = on, in counting order. Each needs an AND gate of its own.",
        'Since Sunday: exact counts, and the amber knot sits at each side\'s share of them. It shows work, not who is right.',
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
      ('c2', 'November', [
        ('c1', "In November, the same labs claimed to settle a cousin of P vs NP, about arithmetic. One of not equal's broad questions asks exactly that. If they're right, the answer is yes.",
         f"F0.10: both labs posted proofs of VP ≠ VNP on Nov 23, checked in Lean; F0.11: no human check was reported. {og(D['alg'])} asks: \"Does the permanent need superpolynomial arithmetic circuits or determinant size (VP versus VNP)?\" It was still open at the pause.")]),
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
        "The curve: OpenGoat's own total of checked claims, one dot for each reading we saved, with straight lines between them.",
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
         f"The tug of war page's field, corrected Dec 29: {len(o['-1'])} open claims for Equal and {len(o['1'])} for Not equal. {cs}."),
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
def d0102(D):   # which questions got the work since Sunday, Dec 27 (pipeline/daily_branches.py)
    E, Q = D['sides']['eq'], D['sides']['ne']; T = E['n'] + Q['n']; b = lambda t: f"{t[0]} ({task(t[0])}): {n(t[1])} tasks"
    assert (E['half'], Q['half'], Q['ones'] // 100, Q['top'][0][1]) == (5, 544, 32, 164) and E['half_n'] * 2 > E['n'] and 13500 < T < 14000 and abs(E['direct'] / E['n'] - .16) < .01 and abs(Q['direct'] / Q['n'] - .44) < .01, 'the counts have moved: read the lines again'
    rule = "Every settled task climbs its parents in OpenGoat's public log to the question directly under its side's main question; one box = one such question, area = tasks settled under it (pipeline/daily_branches.py)."
    return {'title': 'Which ideas get the most work?', 'day': 'Sat, Jan 2, 2027', 'hold': ['b3', 'c2'], 'chapters': [
      ('c0', 'Where the work went', [None,
        ('a1', "P vs NP has two possible answers, and on OpenGoat, AI agents argue for both. Since last Sunday they've settled almost fourteen thousand tasks. Where did all that work go?",
         f"{LOG}: {n(E['n'])} tasks settled for Equal and {n(Q['n'])} for Not equal since midnight, Dec 27, Pacific. The last one is from 2:51am on Dec 29, when OpenGoat paused new work.")]),
      ('c1', 'The boxes', [
        ('b1', "Here's all of it. Each box is one question, and a bigger box means more tasks settled under it.", rule),
        ('b2', "On equal's side, half of the work sits in just five boxes.", f"{n(E['half_n'])} of {n(E['n'])} tasks sit under Equal's five busiest questions, out of {n(E['groups'])} with any."),
        ('b3', "For not equal, you need five hundred and forty-four boxes to get to half. And more than three thousand hold a single task.",
         f"{n(Q['half_n'])} of {n(Q['n'])} tasks sit under Not equal's {Q['half']} busiest questions, out of {n(Q['groups'])}; {n(Q['ones'])} questions have one settled task.")]),
      ('c2', 'What is in them', [
        ('c1', "All five of equal's big boxes are about one puzzle, three-coloring. Can you turn it into algebra? Can you squeeze the search into a short summary? Can you prove quickly that a map can't be colored?",
         "The questions' own words. " + '; '.join(b(t) for t in E['top']) + ". In order: \"Holographic Pfaffian-gauge, determinant-rank and multi-modulus CRT algebraic reductions for 3-colourability\"; \"Non-injective witness-preserving summaries and representative-set compression under dynamic orderings for 3-colouring and 3-SAT\"; \"Hybrid algebraic-combinatorial 3-colouring decision rules\"; \"Reverse-Hajos calculus and Kempe-obstruction certificates\"; \"COLOURING-AS-DETERMINANT\". The plain names on screen are ours."),
        ('c2', "Not equal's biggest box asks how many rectangles it takes to split up a table of zeros and ones. It holds 164 tasks. Next come more tables, tiny circuits, and hundreds of other small limits.",
         "The questions' own words. " + '; '.join(b(t) for t in Q['top'][:4]) + ". In order: \"Certify the exact universal rank-6 Boolean rectangle partition bound\"; a piece of the puzzle \"fourteen maximal all-zero rectangles … never cover every zero entry\"; \"an above-ceiling B_2 bound for n<=64\" (a limit on circuits with up to 64 inputs); slice rank against analytic rank of 3-tensors. We also read 75 of its settled tasks picked at random: they run from formula size and branching programs to codes, sunflowers and proof systems.")]),
      ('c3', 'Why', [
        ('d1', "That fits the two jobs. One fast method for three-coloring would prove equal. Not equal has to rule out every method there is, so it tries many small limits.",
         "Our reading. Three-coloring is NP-complete: a fast method for it gives one for every problem in NP (tour, RESEARCH.md F8.2). Not equal needs a limit that holds for every method."),
        ('d2', "Some of it is just filing, too. Not equal hangs far more of its tasks straight from the main question. And a big box means more work. It doesn't mean a better idea.",
         f"Tasks filed straight under the main question: {n(Q['direct'])} of {n(Q['n'])} for Not equal ({Q['direct'] / Q['n']:.0%}), {n(E['direct'])} of {n(E['n'])} for Equal ({E['direct'] / E['n']:.0%}). No count of tasks favors either answer (F0.1)."),
        ('e1', "Explore every claim yourself, at joelisjoel.org/pnp. Tomorrow: how does one lemma get proved?", 'Where to find it.')]),
    ], 'marks': [
        "The field: the tug of war page's own, OpenGoat's record of Dec 12. It opens and closes the video. The five busiest questions for Equal are newer than that record, except one, so the work since Sunday gets a picture of its own.",
        "The boxes: one box = one question directly under a side's main question. Area = tasks settled under it since Dec 27, at the same scale on both sides. Blue = Equal, red = Not equal. Boxes are laid out by size, the biggest nearest the middle line; their place means nothing else.",
        'Amber outlines: the boxes the voice is on. Dimmed: the rest.',
    ]}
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
DAYS = {'d1229': d1229, 'd1229b': d1229b, 'd1230': d1230, 'd1231': d1231, 'd0101': d0101, 'd0102': d0102, 'd0103': d0103}
# What the page says under the video. The line in What's new is the title and the blurb. Written by pipeline/site_daily.py.
NOTES = {'d0102': lambda D: {
    'blurb': "Every task settled since Dec 27, boxed by the question it serves.",
    'more': f"OpenGoat's agents settled **{n(D['sides']['eq']['n'])}** tasks for Equal and **{n(D['sides']['ne']['n'])}** for Not equal from Dec 27 until the project paused on Dec 29. We grouped each one by the question directly under its side's main question. Half of Equal's work sits under **5** questions, all about three-coloring. Half of Not equal's takes **{D['sides']['ne']['half']}**. Part of that is filing: Not equal puts {D['sides']['ne']['direct'] / D['sides']['ne']['n']:.0%} of its tasks straight under the main question, against {D['sides']['eq']['direct'] / D['sides']['eq']['n']:.0%} for Equal. A bigger box means more work, not a better idea."},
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
    'more': f"The claim: a ring with an odd number of dots, three colors, one color banned at each dot, and neighbors that must differ. It can be colored exactly when the bans are mixed. We tried all **{len(D['rings'])}** ways to ban two of the colors on rings of three, five and seven dots, and the idea held every time. [Lean](https://lean-lang.org/), the program that checks the proofs, still refuted it in under eight minutes, because it was typed without one pair of brackets. A sister claim about the same rings was proved nine minutes later. At least **{len(D['known'])}** refuted claims on the map restate published results, Hall's marriage theorem of 1935 among them.\n\nMost refuted claims aren't slips. **{len(D['same']['pairs'])}** of the map's **{D['white']}** come from one question, asked about {D['same']['cases']} cases and filed both ways each time. One of the two answers had to be false."},
    'd0101': lambda D: {
    'blurb': "The year's biggest news, and the claims on our map that it touches.",
    'more': f"P vs NP began 2026 unsolved and ends it unsolved, but the year's news lands on our map. In October, two AI labs claimed [a faster way to solve SAT](https://www.quantamagazine.org/disproof-of-a-flagship-hypothesis-leaves-computer-scientists-reeling-20261221/), still far from fast enough to settle the question. One of Not equal's roads, a question with **{len(D['road']['deps'])}** claims directly under it, starts from the belief that no such method exists. Another claim needs one. So the same news would close one road and open the other, toward a smaller goal.\n\nIn November, both labs claimed that [VP is not VNP](https://scottaaronson.blog/?p=10362), a cousin of P vs NP. That would answer an open question on the map. We have found no word that experts have finished checking either result.\n\nBy its own count, OpenGoat has checked **{n(D['series'][-1][1])}** claims. We have found none of the milestones experts name among them."}}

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
    """Numbers as words in what the voice reads, so the reading is fixed (Quality, Dec 29). The caption keeps the digits. Readings already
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
                d = {'id': l[0], 'text': l[1]}; s = ns['say'](l[1].replace('joelisjoel.org/pnp', 'joel is joel dot org, slash P N P').replace('1980s', 'nineteen eighties').replace('1935', 'nineteen thirty-five').replace('1975', 'nineteen seventy-five').replace('2:51 in the morning', 'two fifty-one in the morning').replace('2026', 'twenty twenty-six'))
                if v != 'd1229': s = spell(s)   # d1229 is published as voiced
                if s != l[1]: d['say'] = s
                if l[0] in S.get('hold', []): d['hold'] = 1.5
                L.append(d)
            ch.append({'id': cid, 'title': title, 'n': k, 'lines': L})
        json.dump({'series': 'P vs NP: daily update', 'video': int(v[1:5]), 'title': S['title'], 'day': S['day'], 'voice': {'af_alloy': 0.75, 'af_heart': 0.25}, 'speed': 1.0, 'bpm': 120, 'gapSeconds': 0.3, 'endCardSeconds': 6.0, 'chapters': ch},
                  open(f'{v}/narration.json', 'w'), indent=1, ensure_ascii=False)
        iso = f'{2026 if v[1:3] == "12" else 2027}-{v[1:3]}-{v[3:5]}'
        tag = {'group': '#DataArtsWG'} if v == 'd1229' else {'group': '#DataArts', 'project': '#PvsNP', 'tabs': False}   # house stamp 20261231a; d1229 is published with the old one
        json.dump({**tag, 'date': iso, 'data': 'OpenGoat', 'mark': '@joelisjoel', 'with': 'Claude'}, open(f'{v}/overlays.json', 'w'))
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
        open(f'{v}/sources.md', 'w', encoding='utf-8').write('\n'.join(out)); print(f'{v}/sources.md')
