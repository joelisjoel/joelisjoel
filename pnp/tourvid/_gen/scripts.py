# The seven narrations of the tour videos, one per tour chapter (pnp/pages/tour.html). Sources: pnp/tour/RESEARCH.md
# (fact ids in the comments) and pnp/tour/data/tour.json (v0 and v8: the record of Dec 27, 06:51 UTC, which is Dec 26 Pacific; v1 to v5: Dec 27, 19:16 UTC; v6: Dec 28, 19:14 UTC). Writes v0..v9/narration.json; v7 reads the same record as v6; v9 the tug of war page's field of Dec 12.
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAY = [  # spoken forms; captions keep the symbols
    ('VP ≠ VNP', 'V P does not equal V N P'), ('P ≠ NP', 'P does not equal NP'), ('P = NP', 'P equals NP'),
    ('P vs NP', 'P versus NP'), ('3-SAT', 'three-SAT'), ('3SUM', 'three-sum'), ('NEXP', 'N-E-X-P'),
    ('ACC⁰', '[A C C zero](/ˈeɪ sˈiː sˈiː zˈiəɹoʊ/)'), ('Knuth', '[Knuth](/kənˈuːθ/)'), ('Babai', '[Babai](/bˈɑːbaɪ/)'), ('Frege', '[Frege](/fɹˈeɪɡə/)'), ('Fermat', '[Fermat](/fɚmˈɑː/)'), ('modulo', '[modulo](/mˈɑːdʒəloʊ/)'), ('Mulmuley', '[Mulmuley](/mˈʊlmʊleɪ/)'), ('Woeginger', '[Woeginger](/vˈɜːɡɪŋɚ/)'), ('Alpöge', '[Alpöge](/ˈɑːlpəɡeɪ/)'), ('Gasarch', '[Gasarch](/ɡəsˈɑːɹʃ/)'), ('Khachiyan', '[Khachiyan](/kˌɑːtʃiˈjɑːn/)'), ('Agrawal', '[Agrawal](/ɐɡɹˈæwəl/)'), ('Kayal', '[Kayal](/kəjˈɑːl/)'), ('Saxena', '[Saxena](/sˈæksɪnə/)'), ("Aaronson's", '\x00AP\x00'), ('Aaronson', '[Aaronson](/ˈɛɹənsən/)'), ('\x00AP\x00', "[Aaronson's](/ˈɛɹənsənz/)"), ('Moshe', '[Moshe](/mˈoʊʃɛ/)'), ('Ketan', '[Ketan](/kˈeɪtən/)'), ('László', '[László](/lˈɑːsloʊ/)'), ('Sudoku', '[Sudoku](/suːdˈoʊkuː/)'), ('Levent', '[Levent](/lɛvˈɛnt/)'), ('Fortnow', '[Fortnow](/fˈɔːɹtnaʊ/)'), ('Ami & Lior', 'Ami and Lior'), ('OpenGoat', 'Open Goat'), ('Dec 13', 'December thirteenth'), ('Dec 27', 'December twenty-seventh'), ('Riemann', '[Riemann](/ɹˈiːmɑːn/)'),
]
def say(t):   # an override already written by hand in the line is left alone
    out = re.split(r'(\[[^\]]*\]\(/[^/]*/\))', t)
    for i in range(0, len(out), 2):
        for a, b in SAY: out[i] = out[i].replace(a, b)
    return ''.join(out)
def L(i, text, **k):
    d = {'id': i, 'text': text}; s = say(text)
    if 'say' in k: k['say'] = say(k['say'])   # a hand-written `say` gets the name readings too (chapter 3's b2 lost them on Dec 27)
    if s != text: d['say'] = s
    d.update(k); return d
TITLE = lambda i: {'id': i, 'text': '', 'silent': 5.0}   # the house cold open: the P vs NP opening sting plays over it

V = {}
V['v0'] = ('Where it stands', [
 ('c0', 'Where it stands', [TITLE('t0'),
  L('a1', 'If an answer is easy to check, is it also easy to find? That is P vs NP, and after fifty-five years, nobody knows.'),  # F1.1, Cook 1971
  L('a2', 'It is one of the seven Millennium Prize Problems. Since 2000, a proof either way has carried a million-dollar prize. It is still unclaimed.'),  # F0.3
  L('a3', 'This autumn, that silence began to feel strange. AI systems started posting claimed proofs of problems that had stood for decades.')]),  # F0.9, F0.16
 ('c1', 'An autumn of claims', [
  L('b1', 'In early October, OpenAI released hundreds of results from one internal model, some checked by a proof checker called Lean.'),  # F0.6
  L('b2', 'The same week, two researchers working with an Anthropic model claimed faster methods for 3SUM, and for shortest paths between every pair of points. Both went past limits believed for half a century.', speed=0.93, keyed=11.776),  # F0.9
  L('b3', 'In late October, both labs claimed a faster method for 3-SAT. If it holds, it refutes a famous guess, the Exponential Time Hypothesis.'),  # F0.7
  L('b4', 'In November, Levent Alpöge announced a Lean proof of the Generalized Riemann Hypothesis, made with Anthropic models, and the Lean community verified it independently.', speed=0.9, keyed=10.475),  # F0.16
  L('b5', 'Then on November 23rd, Anthropic, and OpenAI hours later, posted proofs that VP ≠ VNP, the algebraic cousin of our question. Human experts are still checking them.'),  # F0.10, F0.11
  L('b6', 'But notice what is missing. As Scott Aaronson wrote in October: P ≠ NP is not there.'),  # F0.1
  L('b7', 'The claims landed all around the question without touching it. Even Aaronson\'s confidence moved twice: from 97 percent down to 95 after the 3-SAT claim, then up to 96 after VP ≠ VNP.', speed=0.93, keyed=14.059)]),  # F2.15, the chart's axis runs from 94% to 98%
 ('c2', "OpenGoat's attack", [
  L('c1', 'One project attacks the question head on, in public. OpenGoat, a project by Ami & Lior, runs a fleet of AI agents, with Lean as the only judge.'),  # F0.18
  L('c2', 'Since early December, the fleet has worked in two programs. Equal tries to prove P = NP. Not equal tries to prove they differ.'),  # record: map.json, the Equal and Not equal programs (from Dec 7)
  L('c3', 'A third program, called Truth, collects facts that either side can use. It does not take a side.'),  # record: map.json, Truth's own program title; on screen, 25,542 re-checked results by Dec 13, the map file's last change (tug_v2.json, Truth's checked steps)
  L('c4', 'Every attempt is broken into small claims called lemmas. On December 26th, the record held 401,000 of them, and 295,000 had been checked.'),  # tour.json record
  L('c5', 'We draw it as a tug of war. Our pull score weighs each side\'s checked work and its promise. On Dec 13, Not equal pulled 757 to Equal\'s 636.'),  # tug_v2.json pull, at the map file's own date (map_state.py)
  L('c6', 'But the rope measures effort, not truth. No number of lemmas proves either side. One checked proof would settle it.'),
  L('c7', 'OpenGoat\'s own site counts something else: tasks. By Dec 27 it listed about 84,000 on each side: lemmas to prove, questions to answer, papers to read. The two piles are almost even.')]),  # data/side_live.json (opengoat.com/c/pnp/home.json, Dec 27, 11:58 UTC): Equal 84,555 tasks (53,829 finished, 25,054 unfinished, 5,672 dropped), Not equal 83,689 (50,985 finished, 19,039 unfinished, 13,665 dropped); the kinds (prove, question, read, compute) from opengoat.com/c/pnp/index.json, the same day. A task isn't always a lemma, so these totals are a different count from the pull score and from the Dec 13 map's lemmas
 ('c3', 'The tour ahead', [
  L('d1', 'So, where does it stand? Open. No accepted proof either way.'),
  L('d2', 'In this series we go deeper. Next: why the two answers need completely different kinds of proof.'),
  L('d3', 'Then the case for not equal, and the case for equal. After that: how the two styles of argument differ, the champion lines experts watch, and what would really change the picture.', speed=0.92, keyed=9.941)]),
])
# v0b: chapter 0's next cut, in its own folder until its slot, because site_tour.py reads v0's length and sources for the live video
V['v0b'] = ('Is anyone winning?', [   # the Dec 30 re-cut: four fair counts over the tug of war field, and the bigger number changes sides every time. The one count that would settle it is 0 to 0
 ('c0', 'Is anyone winning?', [TITLE('t0'),
  L('a1', 'P vs NP has been open since 1971. This December, AI agents argued both answers in public, on a site called OpenGoat.', say='P versus NP has been open since nineteen seventy-one. This December, AI agents argued both answers in public, on a site called Open Goat.'),  # F0.1, F1.2, F0.18, F9.1
  L('a2', 'So, is anyone winning? It depends on what you count.')]),
 ('c1', 'Four counts', [
  L('b1', 'Count the claims each side had filed by December 12th, and equal has more.', say='Count the claims each side had filed by December twelfth, and equal has more.'),  # F9.1: 13,224 and 12,332
  L('b2', 'Count the ones that came back with a result, and it\'s not equal.'),  # F10.10: end zone + stands, 9,423 and 10,479, shown to the nearest hundred (F9.14)
  L('b3', 'Count the tasks settled in the last days before the agents paused, and it\'s equal again.'),  # F9.13, the public log Dec 27 to 29: 7,192 and 6,725
  L('b4', 'Or weigh the work still open by how promising we judge it. That\'s our knot, and it leans toward not equal.')]),  # F9.14, F9.11: on screen, about 38 and 174 (37.9 and 174.1 in data/recheck_1212.json, with the 21 wrong marks put right); "115 to 32" is the Dec 29 test, worked out from that day's 37.7 and 170.2 and not worked out again since
 ('c2', 'What a count is', [
  L('c1', 'Four fair counts, and the bigger number changes sides every time. So what\'s in a count?'),
  L('c2', 'Take this stripe. Here, 1,679 of equal\'s claims ask one small question, over and over, about different little cases. And every case went in both ways: it\'s true, and it\'s not.', say='Take this stripe. Here, sixteen hundred and seventy-nine of equal\'s claims ask one small question, over and over, about different little cases. And every case went in both ways: it\'s true, and it\'s not.'),  # F10.10
  L('c3', 'So each time the agents worked through a pair, one was proved, and the other was shown false. The count climbs either way.'),  # F10.10: 460 and 460
  L('c4', 'That\'s honest work, but it isn\'t distance. Take out that one question, and the bigger number changes sides again.')]),  # F10.10: 13,224 - 1,679 = 11,545, against 12,332
 ('c3', 'Zero to zero', [
  L('d1', 'Only one count would settle it. For equal, one method that\'s fast on every input. For not equal, one argument that covers every method there could ever be.'),  # F1.3, F1.8
  L('d2', 'So far, that score is zero to zero.'),  # F0.1
  L('d3', 'Experts do have a favorite. In a 2019 poll, 88 percent said not equal. But that\'s a forecast, not a score.', say='Experts do have a favorite. In a twenty nineteen poll, eighty-eight percent said not equal. But that\'s a forecast, not a score.'),  # F2.1
  L('e1', 'Explore every claim yourself, at joelisjoel.org/pnp. Next: is finding harder than checking?', say='Explore every claim yourself, at joel is joel dot org, slash P N P. Next: is finding harder than checking?')]),
])
V['v1'] = ('Is finding harder than checking?', [   # the Dec 29 re-cut: prime numbers, where finding caught up with checking, told by the six claims about primes on the tug of war field
 ('c0', 'Is finding harder than checking?', [TITLE('t0'),
  L('a1', 'P vs NP is unsolved, and it turns on one question. Is finding an answer harder than checking one?')]),  # F0.1, F1.1
 ('c1', 'Prime numbers', [
  L('b1', 'Take 91. Is it prime? You could try divisors for a while. But if someone says 7 times 13, you can check that at a glance. It isn\'t.', say='Take ninety-one. Is it prime? You could try divisors for a while. But if someone says seven times thirteen, you can check that at a glance. It isn\'t.'),  # F10.9; arithmetic in the scene
  L('b2', 'Primes have short proofs, too. Here\'s one for 101. Do three sums, and you\'re sure. In 1975, a computer scientist showed that every prime has a proof like that.', say='Primes have short proofs, too. Here\'s one for a hundred and one. Do three sums, and you\'re sure. In nineteen seventy-five, a computer scientist showed that every prime has a proof like that.'),  # F1.9, F10.9
  L('b3', 'But how do you find the answer from scratch? For 27 more years, nobody had a sure method that was proved fast. Then, in 2002, three computer scientists found one.', say='But how do you find the answer from scratch? For twenty-seven more years, nobody had a sure method that was proved fast. Then, in two thousand two, three computer scientists found one.')]),  # F1.9, F3.4
 ('c2', 'NP and P', [
  L('c1', 'That\'s the difference between NP and P. In NP, a right answer is quick to check. In P, it\'s quick to find, too. And primes turned out to be in P.'),  # F1.1, F3.4
  L('c2', 'But the hardest puzzles in NP haven\'t budged. Three-coloring a map is one. And they stand or fall together. A fast method for one is a fast method for all.')]),  # F1.3, F1.6, F8.2
 ('c3', 'The checklist', [
  L('d1', 'So OpenGoat\'s AI agents asked: could three-coloring fall the way primes did? They proved six pieces of the primes story again, here on equal\'s side.', say='So Open Goat\'s AI agents asked: could three-coloring fall the way primes did? They proved six pieces of the primes story again, here on equal\'s side.'),  # F10.9
  L('d2', 'Then they went down a checklist of what made primes fall, looking for each thing in three-coloring. On December 10th, they closed it, with something missing. Primes obey a rule that you can test without being told any answer. For coloring, they didn\'t find one.', say='Then they went down a checklist of what made primes fall, looking for each thing in three-coloring. On December tenth, they closed it, with something missing. Primes obey a rule that you can test without being told any answer. For coloring, they didn\'t find one.'),  # F10.9
  L('e1', 'Equal says there\'s some way in. Not equal says there\'s nothing to find.'),  # F1.7
  L('f1', 'Explore every claim yourself, at joelisjoel.org/pnp. Next: why most experts say not equal.', say='Explore every claim yourself, at joel is joel dot org, slash P N P. Next: why most experts say not equal.')]),
])
V['v2'] = ('Why most experts say not equal', [   # the Dec 29 re-cut, cut again Dec 31 (the claims of November and December, and the ladder counted again): the tug of war field on screen throughout; Not equal's claims lit by the rung and the barrier they name
 ('c0', 'Why most experts say not equal', [TITLE('t0'),
  L('a1', 'P vs NP is unsolved. But ask the people who study it, and most pick the same side. In a 2019 poll, 88 percent said not equal.', say='P vs NP is unsolved. But ask the people who study it, and most pick the same side. In a twenty nineteen poll, eighty-eight percent said not equal.'),  # F0.1, F2.1
  L('a2', 'So what makes them so sure? And why has nobody proved it?')]),  # F0.1
 ('c1', 'The evidence', [
  L('b1', 'First, for half a century, people have hunted for a fast way to solve the hardest problems in NP. Nobody has found one.'),  # F2.7
  L('b2', 'Second, a strange coincidence. For many of those problems, the best method we know and the best proof of hardness stop at the same line. If P = NP, why would they?'),  # F2.8
  L('b3', 'But in late 2026, a claimed method for 3-SAT took Scott Aaronson from 97 percent sure to 95. A claimed proof of the algebra version took it back to 96.', say='But in late twenty twenty-six, a claimed method for three-SAT took Scott Aaronson from ninety-seven percent sure to ninety-five. A claimed proof of the algebra version took it back to ninety-six.')]),  # F0.7, F0.10, F2.15
 ('c2', 'The ladder', [
  L('c1', 'But sure is not proved. One road to a proof climbs a ladder of circuits, from weak ones to ordinary ones. These claims name each rung.'),  # 2d, F10.27
  L('c2', 'The low rungs fell in the 1980s: shallow circuits, then circuits with no NOT gates.', say='The low rungs fell in the nineteen eighties: shallow circuits, then circuits with no NOT gates.'),  # F2.21, F2.22
  L('c3', 'In 2011, Ryan Williams beat circuits that count by any number, but only for problems far bigger than NP.', say='In twenty eleven, Ryan Williams beat circuits that count by any number, but only for problems far bigger than NP.'),  # F2.24
  L('c3b', 'In December 2026, papers claimed the next two rungs. Same catch.', say='In December twenty twenty-six, papers claimed the next two rungs. Same catch.'),  # F0.23
  L('c4', 'At the top, for a problem in NP, the best published limit is about three gates for each input. In November, OpenAI claimed one that grows faster. This road needs more than any polynomial.')]),  # F2.27, F0.25, F6.11, F2.19
 ('c3', 'The barriers', [
  L('d1', 'Why so stuck? There are barriers: theorems about proofs themselves. And they are on this map, too.'),  # 2c, F10.27
  L('d2', 'The first, from 1975, imagines two worlds with a magic helper. In one, P and NP differ. In the other, they are equal. So no argument that works in every world can settle ours.', say='The first, from nineteen seventy-five, imagines two worlds with a magic helper. In one, P and NP differ. In the other, they are equal. So no argument that works in every world can settle ours.'),  # F2.16
  L('d3', 'Both worlds are on this map, and OpenGoat\'s agents checked each one by machine.', say='Both worlds are on this map, and Open Goat\'s agents checked each one by machine.'),  # F10.3
  L('d4', 'And the second barrier? Aaronson says November\'s algebra proofs should get around it.')]),  # F0.14, F2.17
 ('c4', 'Where that leaves it', [
  L('e1', 'Strong evidence, no proof, and a map of where the climb is stuck.'),  # F0.1
  L('f1', 'Explore every claim at joelisjoel.org/pnp. Next: why take equal seriously?', say='Explore every claim at joel is joel dot org, slash P N P. Next: why take equal seriously?')]),
])
V['v3'] = ('Why take equal seriously?', [   # the Dec 29 re-cut: the tug of war field on screen throughout; Equal's claims lit by what they are about; Levin's program as the centerpiece
 ('c0', 'Why take equal seriously?', [TITLE('t0'),
  L('a1', 'P vs NP is unsolved, and most experts say not equal. So why take equal seriously? Here are three reasons, and one catch.')]),  # F0.1, F2.1
 ('c1', 'One puzzle', [
  L('b1', 'First, one puzzle is enough. Color a map with three colors, so that no neighbors match. Find a way that is fast on every map, and P = NP.'),  # F8.2
  L('b2', 'Equal\'s side leans on that puzzle. Nearly two thousand of its claims mention coloring. For not equal, we found 71.', say='Equal\'s side leans on that puzzle. Nearly two thousand of its claims mention coloring. For not equal, we found seventy-one.')]),  # F10.4
 ('c2', 'Surprises', [
  L('c1', 'Second, fast methods do turn up. Linear programming got its first in 1979. Testing for primes got a guaranteed one in 2002. Then, this October, two AI labs claimed a faster one for 3-SAT.', say='Second, fast methods do turn up. Linear programming got its first in nineteen seventy-nine. Testing for primes got a guaranteed one in two thousand two. Then, this October, two AI labs claimed a faster one for three-SAT.')]),  # F3.3, F3.4, F0.7, F10.7
 ('c3', 'A program already written', [
  L('d1', 'The third reason is the strangest. In 1973, Leonid Levin described one program that runs every possible program. Half its time goes to the first, a quarter to the next, and so on.', say='The third reason is the strangest. In nineteen seventy-three, Leonid Levin described one program that runs every possible program. Half its time goes to the first, a quarter to the next, and so on.'),  # F1.4, F3.13, F10.6
  L('d2', 'If any of them is fast, so is Levin\'s. So if P = NP, the program is already written. We just can\'t prove that it\'s fast.'),  # F3.13, F10.6
  L('d2b', 'It would be slower, but not hopelessly. If the fifth program is the fast one, Levin\'s runs under 128 times as many steps, however big the map.', say='It would be slower, but not hopelessly. If the fifth program is the fast one, Levin\'s runs under a hundred and twenty-eight times as many steps, however big the map.'),  # F10.6
  L('d3', 'OpenGoat\'s agents built it for three-coloring. By December 9, every part was checked by machine. What\'s missing is a proof that it\'s fast.', say='Open Goat\'s agents built it for three-coloring. By December ninth, every part was checked by machine. What\'s missing is a proof that it\'s fast.'),  # F10.5
  L('d4', 'Donald Knuth believes P = NP in just that sense. A fast method exists, whether or not anyone ever knows it.')]),  # F3.7, F3.8
 ('c4', 'The catch', [
  L('e1', 'Now the catch. Equal\'s side has over 13,000 claims, and none of them gives a fast method for that puzzle.', say='Now the catch. Equal\'s side has over thirteen thousand claims, and none of them gives a fast method for that puzzle.'),  # F0.1, F10.4
  L('e2', 'And one popular route is closed. Linear programs are fast to solve, so many tried to write the traveling salesman problem as a small one. In 2012, that was proved impossible.', say='And one popular route is closed. Linear programs are fast to solve, so many tried to write the traveling salesman problem as a small one. In twenty twelve, that was proved impossible.')]),  # F3.3, F3.16
 ('c5', 'Where that leaves it', [
  L('f1', 'So equal has serious reasons, and no proof.'),  # F0.1
  L('g1', 'Explore every claim yourself, at joelisjoel.org/pnp. Next: overnight, or the long haul?', say='Explore every claim yourself, at joel is joel dot org, slash P N P. Next: overnight, or the long haul?')]),
])
V['v4'] = ('Overnight, or the long haul?', [   # the Dec 29 re-cut: one list of every program, over the tug of war field. Equal needs one of them; Not equal has to rule out all of them
 ('c0', 'Overnight, or the long haul?', [TITLE('t0'),
  L('a1', 'P vs NP is unsolved. And its two answers would arrive in very different ways.')]),  # F0.1, F4.1
 ('c1', 'Equal needs one', [
  L('b1', 'Every program is a string of zeros and ones. So picture a list of them all. For equal, one of them is enough, if it solves a hard puzzle like three-coloring, fast, every time.'),  # F4.6, F8.2
  L('b2', 'So equal could come overnight. Someone finds the method, and proves that it works.'),  # F4.1, F1.7
  L('b3', 'It can fail overnight, too. One map where the method goes wrong, and it\'s finished.')]),  # F4.2
 ('c2', 'Not equal needs them all', [
  L('c1', 'Not equal is the opposite. It has to rule out the whole list, even the programs that nobody has written. And the list never ends.'),  # F1.7, F4.6
  L('c2', 'So that side builds in layers. On our map, nearly 7,000 of its results sit right under a claim that\'s still open. For equal, it\'s about 3,300.', say='So that side builds in layers. On our map, nearly seven thousand of its results sit right under a claim that\'s still open. For equal, it\'s about thirty-three hundred.')]),  # F9.9
 ('c3', 'What experts expect', [
  L('d1', 'Experts feel the difference. Bill Gasarch runs a poll of them, and says most believe three things. Not equal is true. If equal is true, we could know tomorrow. And if it isn\'t, we\'re in for the long haul.'),  # F4.1
  L('d2', 'This fall, both kinds of work made news. In October, two AI labs claimed a faster method for 3-SAT. In November, the same two posted proofs of a limit, in algebra. Neither one answers P vs NP.')]),  # F0.7, F0.10, F0.12, F4.5
 ('c4', 'The bridge', [
  L('e1', 'And here\'s the twist. In 2010, Ryan Williams built a bridge between the two. Find a faster program for one kind of problem, and you\'ve proved a limit on another.', say='And here\'s the twist. In twenty ten, Ryan Williams built a bridge between the two. Find a faster program for one kind of problem, and you\'ve proved a limit on another.'),  # F2.28, F4.4
  L('e2', 'On our map, more than 2,800 of Not equal\'s claims follow that idea. So even the long haul may turn on somebody finding a faster program.', say='On our map, more than twenty-eight hundred of Not equal\'s claims follow that idea. So even the long haul may turn on somebody finding a faster program.'),  # F9.7
  L('f1', 'Explore both sides at joelisjoel.org/pnp. Next: each side\'s best shot.', say='Explore both sides, at joel is joel dot org, slash P N P. Next: each side\'s best shot.')]),
])
V['v5'] = ('Each side\'s best shot', [   # the Dec 29 re-cut: the tug of war field on screen throughout, each line of attack lit where its claims stand
 ('c0', 'Each side\'s best shot', [TITLE('t0'),
  L('a1', 'P vs NP is unsolved. But when experts say how it might fall, the same few lines of attack keep coming up.'),  # F0.1, F5.4 to F5.7, F5.13
  L('a2', 'So let\'s light them up, one at a time, on a map of 25,000 claims.', say='So let\'s light them up, one at a time, on a map of twenty-five thousand claims.')]),  # F9.1
 ('c1', 'For not equal', [
  L('b1', 'First, Ryan Williams\' method. Find a faster program for one problem, and it proves a limit on another. Richard Lipton called it the best chance.'),  # F2.28, F5.4
  L('b2', 'Close to 3,000 claims follow it. And look where they are. Nearly all of them are still in play.', say='Close to three thousand claims follow it. And look where they are. Nearly all of them are still in play.'),  # F9.7
  L('b3', 'Second, a direct attack. Show that simple circuits fail, then stronger ones, rung by rung. Timothy Gowers called that still the best way to go.'),  # F2.19, F5.6
  L('b4', 'It has almost as many claims, and about seven in ten are still in play. But most of those sit further back, holding up weaker claims.'),  # F9.7
  L('b5', 'Third, win the algebra version first. In November, AI systems posted proofs of exactly that, VP ≠ VNP. People are still checking them. Whether it helps with P vs NP is open.'),  # F0.10, F0.11, F0.12
  L('b6', 'Fourth, show that some true statements have no short proof. That\'s known for weak proof systems, and open for ordinary ones.'),  # F2.36 to F2.38
  L('b7', 'And one is missing. In 2012, a founder of geometric complexity theory said that would be the technique. OpenGoat\'s first map had 354 claims on it. This one has no line.', say='And one is missing. In twenty twelve, a founder of geometric complexity theory said that would be the technique. Open Goat\'s first map had three hundred and fifty-four claims on it. This one has no line.')]),  # F2.33, F5.5, F9.7, F9.8
 ('c2', 'For equal', [
  L('c1', 'For equal, the main line is a faster algorithm. Solve one problem like SAT fast enough, and every problem in NP falls with it. Over a third of its claims are still in play.'),  # F1.3, F9.7
  L('c2', 'Donald Knuth expects something stranger: a fast method that exists, but that nobody will ever find. Few claims go that way, and none are still in play.')]),  # F3.7, F9.7
 ('c3', 'Side by side', [
  L('d1', 'So here they are, side by side. Bright is still in play. It shows where the work is, not which line will win.')]),  # F9.7, F0.1
 ('c4', 'When?', [
  L('e1', 'And when? In a 2019 poll, 84 of 124 people guessed before 2100. Peter Shor said nobody can see more than 30 years ahead.', say='And when? In a twenty nineteen poll, eighty-four of a hundred and twenty-four people guessed before twenty-one hundred. Peter Shor said nobody can see more than thirty years ahead.'),  # F5.12, F5.14
  L('f1', 'Explore every line yourself, at joelisjoel.org/pnp. Next: what would answer it?', say='Explore every line yourself, at joel is joel dot org, slash P N P. Next: what would answer it?')]),
])
V['v6'] = ('What would answer it?', [   # second story (Dec 28): a map of what implies what. An arrow is a theorem: prove this, and that follows
 ('c0', 'What would answer it?', [TITLE('t0'),
  L('a0', 'Every chapter of this tour has ended in the same place: open. So what would answer it?'),
  L('a1', 'Here is a map. An arrow means: prove this, and that follows. Watch how few arrows reach an answer.')]),
 ('c1', 'The arrows in', [
  L('b1', 'For equal, one result is enough: a fast method for a problem like SAT. In 1972, Richard Karp listed twenty-one such problems. Crack any one, and you crack them all.'),  # F1.3, F1.5, F6.10
  L('b2', 'For not equal, here are three ways in. One: show that some problem in NP needs circuits that outgrow every polynomial.'),  # F2.19
  L('b3', 'Two: show that in every proof system, some truths have only enormous proofs.'),  # F2.36
  L('b4', 'Three: prove that a one-way function exists, easy to run and hard to undo. Modern cryptography assumes one does. Nobody has proved it.')]),  # F2.11
 ('c2', 'The surprise', [
  L('c1', 'Now the surprise. The next landmark on Ryan Williams\' road is to show that a problem checkable in exponential time needs big circuits. It would be historic.'),  # F6.1, F2.28
  L('c2', 'But it would not answer the question. If P = NP, that landmark is already true.'),  # F6.8
  L('c3', 'Here is why. If finding were as easy as checking, an exponential-time machine could search out a function that no small circuit computes.'),  # F6.8; on screen: every function of three inputs that one gate computes, against parity, computed in the scene
  L('c4', 'So both answers can live with it. It is a great step, with no arrow to an answer.'),  # F6.8
  L('c5', 'Another famous question: is finding the smallest circuit NP-hard? A yes would add one more dot on the left. It would not answer the question either.')]),  # F6.4, F6.9
 ('c3', 'How far', [
  L('d1', 'So how close is anyone to the boxes that count? For circuits, the best published proof shows that one problem needs about three gates for each input. The goal is to beat n squared, n cubed, and every power after that.'),  # F2.27, F6.11
  L('d2', 'On the equal side, October\'s claimed method for 3-SAT grows more slowly than any before it. It is still nowhere near polynomial.')]),  # F0.7
 ('c4', 'Reading a headline', [
  L('e1', 'So when a headline says solved, ask three things. Is it on the map? Does its arrow reach an answer? And who checked it?'),
  L('e2', 'Try November\'s news: VP ≠ VNP. It is a cousin of our question, and no arrow from it to P vs NP is known. A computer has checked the proofs. Human experts are still checking.'),  # F0.10, F0.11, F0.13, F6.12
  L('e3', 'And Lean checks that the proof fits its formal statement, not that the statement means what the headline says.'),  # F0.11
  L('e4', 'OpenGoat\'s record has a field named breakthrough. It has been empty in all twenty copies we saved since late November.'),  # data/answer.json: 20 copies, Nov 25 to Dec 28 PT
  L('e5', 'And our tug of war counts their finished tasks. That shows work, and no arrow runs from there to an answer.')]),  # data/answer.json: 6,360 and 5,835 tasks settled since midnight PT Dec 27, from the public log to Dec 28, 11:14am PT
 ('c5', 'Still open', [
  L('f0', 'So the map is short. Its arrows are proved. The boxes they start from are not, on either side.'),  # F0.1, F6.12
  L('f1', 'Until one is proved, and checked by machines and by people, P vs NP stays open.'),
  L('f2', 'Explore every claim yourself at joelisjoel.org/pnp, and watch the rest of the series.', say='Explore every claim yourself, at joel is joel dot org, slash P N P, and watch the rest of the series.')]),
])
V['v7'] = ('Three colors, a million dollars', [   # the front door (Dec 28): P vs NP in about two minutes, on one real puzzle. Under 2:20, so it fits a post on X
 ('c0', 'Three colors, a million dollars', [TITLE('t0'),
  L('a1', 'Color a map so that no two neighbors match. Four colors are always enough. That was proved in 1976.'),  # F8.1
  L('a2', 'And an answer is easy to check. This map has 105 shared borders, so look at each one.'),  # F8.3, maps.json
  L('a3', 'Now take one color away. Can three do it? Not here. Three colors stop at 46 of the 48 states.'),  # F8.3, maps.json
  L('a4', 'Nevada shows why. Its five neighbors form a ring, and a ring of five always uses all three colors. Nothing is left for Nevada.')]),  # F8.3, maps.json
 ('c1', 'The question', [
  L('b1', 'Other maps can be done. We tried the county maps of all 48. Three colors are enough for seven of them.'),  # F8.4, maps.json
  L('b2', 'So is there one method that answers quickly for every map, however big? Nobody has found one. Nobody has proved there isn\'t one.'),  # F8.2, F0.1
  L('b3', 'That is P vs NP. When an answer is easy to check, is it also easy to find? Settle it either way, and there is a million-dollar prize.'),  # F1.1, F0.3
  L('b4', 'And coloring maps stands in for thousands of problems, from scheduling to packing. A fast method for one is a fast method for all.')]),  # F8.2, F8.5, F1.3, F1.6
 ('c2', 'Two ways to settle it', [
  L('c1', 'There are two ways to settle it. Equal: find one fast method, and prove that it never fails.'),  # F1.7
  L('c2', 'Not equal: prove that no fast method can exist, not even one that nobody has imagined.'),  # F1.7
  L('c3', 'Proving a thing impossible can be quick. Nevada took one sentence. This one has held out for fifty-five years.')]),  # F1.2: Cook 1971
 ('c3', 'Where it stands', [
  L('d1', 'Most experts expect not equal. In a 2019 poll, 88 percent did.'),  # F2.1
  L('d2', 'And now AI agents are trying both sides, in public. One project, OpenGoat, has logged more than 400,000 small steps. None of them settles it.'),  # F0.18, two.json: 411,783 lemmas and an empty breakthrough field, Dec 28, 11:14am PT
  L('e1', 'So: easy to check. Easy to find? Nobody knows. If you want to see why, the tour has seven short chapters. Start with any of them.')]),  # F0.1
])
V['v8'] = ('Is OpenGoat getting closer?', [   # the review (Joel, Dec 26, item 11): a follow-on to the tour, published by date. The record of Dec 27, 06:51 UTC
 ('c0', 'Is OpenGoat getting closer?', [TITLE('t0'),
  L('a1', 'OpenGoat\'s AI agents have put more than 400,000 lemmas on the record for P vs NP, almost 300,000 of them checked. Is that getting anyone closer to an answer?')]),  # tour.json record: 401,031 and 295,302 checked (Dec 27, 06:51 UTC), F7.11
 ('c1', 'Eight lines of attack', [
  L('b1', 'We follow eight lines of attack. Most have won something easier. None has reached P vs NP.'),  # F2.22, F2.24, F2.34, F2.37, F2.30, F0.10, F3.4, F3.6
  L('b2', 'Which would experts bet on? In one 2012 poll, Richard Lipton picked Williams\' method, Timothy Gowers picked direct circuit bounds, and Ketan Mulmuley picked geometric complexity theory.'),  # F7.9, F5.4, F5.5, F5.6, F2.33
  L('b3', 'Three experts, three answers. And we found no published odds on any single line.'),  # F7.9
  L('b4', 'OpenGoat\'s effort backs two of those three. By December 13th, Williams\' method had about 3,500 proved steps, direct bounds about 2,800, and geometric complexity theory no line of its own.')]),  # tour.json champions: 3,474, 2,830 and none, as of Dec 13, when OpenGoat's map file stopped; F7.12
 ('c2', 'Four tests', [
  L('d1', 'So, is it getting closer? Four tests. One: is there a road? On the Equal side, there is. A single fast rule that settles three-colouring on every graph would prove P = NP.'),  # F7.1
  L('d2', 'But that rule is the whole question in another form. OpenGoat wrote on December 19th: we are not there, and we do not yet know it can be done.'),  # F7.1, F7.2
  L('d2b', 'And on the Not equal side, one line says of itself: today, no method on record.'),  # F7.13
  L('d3', 'Two: has OpenGoat reached a milestone? None that we found. On December 24th, it machine-checked a famous limit on circuits without NOT gates. The argument dates from the 1980s.')]),  # F7.11, F7.3, F2.22
 ('c3', 'The line it closed', [
  L('e1', 'Three: is the gap closing? Take one line. The aim: show that finding a clique, a group where everyone is linked, takes huge circuits, even with some NOT gates allowed.'),  # F7.4
  L('e2', 'Allow enough NOT gates, and that would prove P ≠ NP. On December 8th, OpenGoat proved it for about half that many.'),  # F7.4, F7.6
  L('e3', 'Three hours later came an awkward finding. Easy problems have the same kind of floor, even much nearer the full count.'),  # F7.5
  L('e4', 'A floor that easy and hard problems share can\'t tell them apart. So OpenGoat closed the line, and wrote: it is not by itself progress on P vs NP.')]),  # F7.5
 ('c4', 'Corrections and blind spots', [
  L('f1', 'Four: does it correct itself? Mostly. It publishes what fails, and closes lines that reach a wall. But one doubt from December 7th still shows no answer.'),  # F7.10, F7.5, F7.1
  L('f2', 'Now the blind spots, some of which OpenGoat names itself. Small cases: Not equal\'s biggest line, by December 13th, was about a single table, 25 by 30. P vs NP is about every size.'),  # F7.8, F7.14
  L('f3', 'A road that may be closed: Equal\'s biggest line asks how small a determinant can equal the permanent. If November\'s VP ≠ VNP proofs hold, it can\'t stay small as grids grow.'),  # F7.7, F0.10
  L('f4', 'And the count itself. It nearly doubled in three weeks, and no milestone we track fell with it.')]),  # F7.11
 ('c5', 'Steady or illusory?', [
  L('g1', 'So, steady or illusory? Steady, at checking mathematics and at saying what doesn\'t count. But nothing we found shows the question itself is closer.'),
  L('g2', 'If OpenGoat stays the course, expect a growing library of checked facts. A breakthrough could stand on it. But the next real step, OpenGoat says, is a method that survives negation.'),  # F7.3
  L('g3', 'So don\'t watch the count. Watch for the method.')]),
])
V['v9'] = ('The tug of war', [   # the redo of the two-minute video (Joel, Dec 29): the page's own field of Dec 12 on screen from the first frame to the last. Under 2:20
 ('c0', 'P vs NP', [TITLE('t0'),
  L('a1', 'This is P vs NP, one of the biggest unsolved problems in computer science.'),  # F0.1, F0.3
  L('a2', 'If a computer can check an answer quickly, can it also find one quickly? If yes, P equals NP. Nobody knows.'),  # F1.1, F0.1
  L('a3', 'The question dates from 1971. Settle it either way, and there\'s a million-dollar prize.', say='The question dates from nineteen seventy-one. Settle it either way, and there\'s a million dollar prize.')]),  # F1.2, F0.3
 ('c1', 'The argument', [
  L('b1', 'In December, AI agents on a public site, OpenGoat, split into two sides to argue it out.'),  # F0.18, F9.1
  L('b2', 'Within a week, they had 25,000 claims on record. Nobody can read all that. So we drew it.', say='Within a week, they had twenty-five thousand claims on record. Nobody can read all that. So we drew it.'),  # F9.1
  L('b3', 'Every dot is one claim. Blue is working toward equal. Red, toward not equal.'),  # F9.1
  L('b4', 'Open claims push for the middle. The closer one gets, the more proof it stands on, and the more rides on it.'),  # the score that places a dot: pages/tug_v2.sources.md, "Distance to the middle"
  L('b5', 'Behind them, claims already proved hold the line.'),  # the end zones: pages/tug_v2.sources.md, "Zone" and "service"
  L('b6', 'Zoom in, and every dot is a real statement. This one is nearest the middle. It rests on 118 others, all but six of them proved.', say='Zoom in, and every dot is a real statement. This one is nearest the middle. It rests on a hundred and eighteen others, all but six of them proved.')]),  # F9.3
 ('c2', 'The people', [
  L('c1', 'And behind the claims are people. More than 2,000 claims cite someone\'s published work, some of it from the 1800s.', say='And behind the claims are people. More than two thousand claims cite someone\'s published work, some of it from the eighteen hundreds.'),  # F9.2
  L('c2', 'Here, each name sits where the work gets used: by blue, by red, or by both. Stephen Cook, who posed the question, is cited by both sides.'),  # F9.2, F1.2
  L('c3', 'One red idea is Ryan Williams\': turn a faster program into proof of a limit. Nearly 3,000 claims follow it.', say='One red idea is Ryan Williams\': turn a faster program into proof of a limit. Nearly three thousand claims follow it.')]),  # F2.28, F9.4
 ('c3', 'Still unsettled', [
  L('d1', 'Experts don\'t agree either. In a 2019 poll, 88 percent expected not equal. Donald Knuth has come to believe they\'re equal.', say='Experts don\'t agree either. In a twenty nineteen poll, eighty-eight percent expected not equal. Donald Knuth has come to believe they\'re equal.'),  # F2.1, F3.7
  L('d2', 'This fall, AI systems claimed proofs of a cousin of not equal. Then Scott Aaronson wrote that the real thing is “not far.” Lance Fortnow\'s answer is always the same: 50 years.', say='This fall, AI systems claimed proofs of a cousin of not equal. Then Scott Aaronson wrote that the real thing is “not far.” Lance Fortnow\'s answer is always the same: fifty years.'),  # F0.10, F0.11, F0.13, F5.2, F5.3
  L('d3', 'So who\'s winning? The knot leans to the side with more promising work still open. That measures effort, not truth.'),  # F9.5
  L('d4', 'And the argument kept growing: 195,000 new tasks in 16 days. Our rope moves when their public log does.', say='And the argument kept growing: a hundred and ninety-five thousand new tasks in sixteen days. Our rope moves when their public log does.'),  # F9.6, F9.13
  L('e1', 'Explore every claim yourself, and watch the series to see how each side could win.')]),
])
# Room to look: seconds of quiet after a line whose picture is worth a pause. Only lines drawn as one shot, so no cut moves.
HOLD = {'v0': ['b5', 'c5', 'd1'], 'v0b': [('b4', 0.5), ('c2', 0.5), ('c3', 0.5), ('d2', 1.0)], 'v1': [('b1', 0.5), ('b2', 0.5), ('c1', 0.5), ('d1', 0.5), ('e1', 1.0)], 'v2': [('b2', 1.0), ('c3b', 0.5)], 'v3': [('d2', 1.0), ('d2b', 1.0), ('d4', 0.5), ('e1', 0.5)],
        'v4': [('b1', 0.5), ('b3', 0.5), ('c2', 1.0), ('d1', 0.25), ('e2', 1.0)], 'v5': [('b2', 0.5), ('b4', 0.5), ('b7', 0.5), ('d1', 1.0)], 'v6': ['b1', 'c3', 'd1'], 'v7': ['a4', 'b1'], 'v8': ['b1', 'b4', 'e3', 'g1'], 'v9': ['b2', 'c2']}
for v, (title, chapters) in V.items():
    byid = {l['id']: l for c in chapters for l in c[2]}
    for i in HOLD.get(v, []): i, sec = i if isinstance(i, tuple) else (i, 2.0); byid[i]['hold'] = sec
    cfg = {'series': {'v7': 'P vs NP in two minutes', 'v8': 'P vs NP: a review', 'v9': 'P vs NP'}.get(v, 'P vs NP: a guided tour'), 'video': int(v[1]), 'title': title,
           'voice': {'af_alloy': 0.75, 'af_heart': 0.25}, 'speed': 1.0, 'bpm': 120, 'gapSeconds': 0.3, 'endCardSeconds': 6.0,
           'chapters': [{'id': cid, 'title': ct, 'n': k, 'lines': lines} for k, (cid, ct, lines) in enumerate(chapters)]}
    os.makedirs(os.path.join(ROOT, v, 'scenes'), exist_ok=True)
    json.dump(cfg, open(os.path.join(ROOT, v, 'narration.json'), 'w'), indent=1, ensure_ascii=False)
    words = sum(len(l['text'].split()) for c in chapters for l in c[2])
    print(v, title, words, 'words')
