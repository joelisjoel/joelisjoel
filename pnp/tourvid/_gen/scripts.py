# The seven narrations of the tour videos, one per tour chapter (pnp/pages/tour.html). Sources: pnp/tour/RESEARCH.md
# (fact ids in the comments) and pnp/tour/data/tour.json (v0 and v8: the record of Dec 27, 06:51 UTC, which is Dec 26 Pacific; v1 to v5: Dec 27, 19:16 UTC; v6: Dec 28, 19:14 UTC). Writes v0..v9/narration.json; v7 reads the same record as v6; v9 the tug of war page's field of Dec 12.
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAY = [  # spoken forms; captions keep the symbols
    ('VP ≠ VNP', 'V P does not equal V N P'), ('P ≠ NP', 'P does not equal NP'), ('P = NP', 'P equals NP'),
    ('P vs NP', 'P versus NP'), ('3-SAT', 'three-SAT'), ('3SUM', 'three-sum'), ('NEXP', 'N-E-X-P'),
    ('ACC⁰', '[A C C zero](/ˈeɪ sˈiː sˈiː zˈiəɹoʊ/)'), ('Knuth', '[Knuth](/kənˈuːθ/)'), ('Babai', '[Babai](/bˈɑːbaɪ/)'), ('Frege', '[Frege](/fɹˈeɪɡə/)'), ('modulo', '[modulo](/mˈɑːdʒəloʊ/)'), ('Mulmuley', '[Mulmuley](/mˈʊlmʊleɪ/)'), ('Woeginger', '[Woeginger](/vˈɜːɡɪŋɚ/)'), ('Alpöge', '[Alpöge](/ˈɑːlpəɡeɪ/)'), ('Gasarch', '[Gasarch](/ɡəsˈɑːɹʃ/)'), ('Khachiyan', '[Khachiyan](/kˌɑːtʃiˈjɑːn/)'), ('Agrawal', '[Agrawal](/ɐɡɹˈæwəl/)'), ('Kayal', '[Kayal](/kəjˈɑːl/)'), ('Saxena', '[Saxena](/sˈæksɪnə/)'), ("Aaronson's", '\x00AP\x00'), ('Aaronson', '[Aaronson](/ˈɛɹənsən/)'), ('\x00AP\x00', "[Aaronson's](/ˈɛɹənsənz/)"), ('Moshe', '[Moshe](/mˈoʊʃɛ/)'), ('Ketan', '[Ketan](/kˈeɪtən/)'), ('László', '[László](/lˈɑːsloʊ/)'), ('Sudoku', '[Sudoku](/suːdˈoʊkuː/)'), ('Levent', '[Levent](/lɛvˈɛnt/)'), ('Fortnow', '[Fortnow](/fˈɔːɹtnaʊ/)'), ('Ami & Lior', 'Ami and Lior'), ('OpenGoat', 'Open Goat'), ('Dec 13', 'December thirteenth'), ('Dec 27', 'December twenty-seventh'), ('Riemann', '[Riemann](/ɹˈiːmɑːn/)'),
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
V['v1'] = ('Two kinds of proof', [
 ('c0', 'Two kinds of proof', [TITLE('t0'),
  L('a1', 'Here is a puzzle. A thousand switches, and a list of rules, like: switch four on, or switch nine off. Can you set the switches so every rule holds?', say='Here is a puzzle. A thousand switches. And a list of rules, like: switch four on, or switch nine off. Can you set the switches so every rule holds?', speed=0.9),
  L('a2', 'Checking an answer is easy. Set the switches and read down the list. Finding one is another matter.'),
  L('a3', 'A thousand switches have two to the thousandth settings, a number with more than three hundred digits. Trying them all is hopeless.', speed=0.88, keyed=7.36)]),  # computed: 2^1000 has 302 digits
 ('c1', 'P and NP', [
  L('b1', 'That gap is the whole question. NP is the problems whose answers are quick to check. P is the problems whose answers are quick to find.'),  # F1.1
  L('b2', 'Quick has a precise meaning: a number of steps that grows no faster than a fixed power of the input size, n squared or n cubed, not two to the n.', say='Quick has a precise meaning. A number of steps that grows no faster than a fixed power of the input size: n squared, or n cubed. Not two to the n.', speed=0.9),  # F1.1
  L('b3', 'Our switch puzzle is called SAT. In 1971 Stephen Cook proved something remarkable about it, and Leonid Levin found the same idea independently.'),  # F1.2, F1.4
  L('b4', 'Every problem in NP can be quickly translated into SAT. So a fast method for SAT would be a fast method for all of NP. We call SAT NP-complete.'),  # F1.3
  L('b5', 'A year later, Richard Karp showed twenty-one famous problems were NP-complete too. Today there are tens of thousands, from airline scheduling to Sudoku.'),  # F1.5, F1.6
  L('b6', 'They stand or fall together. One key would open every lock.')]),
 ('c2', 'The asymmetry', [
  L('c1', 'Now the two answers. To prove P = NP, you need just one thing: a single method that is correct and fast on every input.'),  # F1.7
  L('c2', 'To prove P ≠ NP, you must rule out every possible method, including ones nobody has imagined yet.'),
  L('c3', 'That is a statement about all algorithms at once, and we have very few tools for those.'),  # F2.16, F2.17, F2.18
  L('c4', 'Lance Fortnow puts it this way: our only general trick is to simulate an algorithm and then do the opposite. And since 1975 we have known that trick alone cannot settle the question.'),  # F1.7, F2.16
  L('c5', 'The proof is a thought experiment. Give every computer a magic helper that instantly answers one fixed kind of question. With some helpers, P then equals NP; with others, it does not. An argument that works the same whatever the helper does gives the same answer in every world, so it cannot settle the question.', speed=0.9, keyed=17.323),  # F2.16
  L('c6', 'So decades without a proof of P ≠ NP are only weak evidence against P ≠ NP. As Scott Aaronson says, lower bounds are harder to prove than upper bounds.')]),  # F1.8
 ('c3', 'Smaller walls first', [
  L('d1', 'That is why the Not equal side studies circuits: fixed wirings of AND, OR and NOT gates, one for each input size. They are easier to reason about than programs, and the attack starts with weak, restricted ones.'),  # F2.19
  L('d2', 'Proving that NP has no small circuits would prove P ≠ NP. Experts cannot yet prove it even for far bigger classes.'),  # F2.19, F0.1
  L('d3', 'In OpenGoat\'s record, the Not equal line with the most checked steps maps routes to one such milestone: that problems checkable in exponential time have no small circuits. It has 2,002, and the milestone is still open.'),  # tour.json, F6.1
  L('d4', 'Equal, meanwhile, tries to build one fast method. Next: the case for not equal, and why most experts believe it.')]),
])
V['v2'] = ('Why do experts say not equal?', [
 ('c0', 'Why do experts say not equal?', [TITLE('t0'),
  L('a1', 'Ask complexity theorists, and most will tell you that P ≠ NP.'),  # F2.2
  L('a2', 'Bill Gasarch has polled them three times. In 2002, 61 percent said not equal. In 2012, 83 percent. In 2019, 88 percent, and 99 percent of those Gasarch counts as experts.'),  # F2.1, F2.2
  L('a3', 'Lance Fortnow, in that last poll: people that think P = NP are like people who think Elvis is still alive.')]),  # F2.6
 ('c1', 'The evidence', [
  L('b1', 'Why so sure, without a proof? First, the search. For half a century, with every incentive, nobody has found a fast method for an NP-complete problem.'),  # F2.7
  L('b2', 'That argument took a hit this autumn: a claimed new 3-SAT method beats the limit most experts assumed, though it is still far from fast. Aaronson\'s confidence fell from 97 to 95 percent.'),  # F0.7, F2.15, the scale beside it runs from 90% to 100%
  L('b3', 'Second, the electric fence. For many problems, the best known method and the best hardness proof meet at exactly the same line.'),  # F2.8
  L('b4', 'In set cover, the simple greedy method gets within a factor of about log n, and doing noticeably better is NP-hard. If P = NP, why would so many fences line up so neatly?'),  # F2.8
  L('b5', 'Third, the world it would make. If P = NP, Aaronson wrote, everyone who could appreciate a symphony would be Mozart.')]),  # F2.7
 ('c2', 'The ladder', [
  L('c1', 'But belief is not proof. Proof attempts climb a ladder, from weak, restricted circuits toward circuits as strong as any computer.'),  # 2d
  L('c2', 'The bottom rungs fell in the 1980s. Small shallow circuits cannot compute parity. Small circuits without NOT gates cannot find cliques.'),  # F2.21, F2.22
  L('c3', 'In 1987 it was shown that even shallow circuits with gates that count modulo a prime need exponential size to compute majority.'),  # F2.23
  L('c4', 'For NP itself, that is where the climb stalled. For ordinary circuits, the best bound for any explicit problem is about 3.1 gates per input. Linear, not super-polynomial.'),  # F2.27
  L('c5', 'Ryan Williams climbed higher in 2011, past counting gates of any modulus, but only for problems far bigger than NP.')]),  # F2.24
 ('c3', 'The barriers', [
  L('d1', 'Why so stuck? Three barriers, each a theorem about proofs themselves.'),
  L('d2', 'Relativization, 1975: an argument that works the same in every world with a magic helper cannot settle it.', say='Relativization, nineteen seventy-five: an argument that works the same in every world with a magic helper cannot settle it.'),  # F2.16
  L('d3', 'Natural proofs, 1994: if strong encryption exists, a proof that spots an easy-to-test property shared by most functions cannot separate NP from small circuits.', say='Natural proofs, nineteen ninety-four: if strong encryption exists, a proof that spots an easy-to-test property shared by most functions cannot separate NP from small circuits.'),  # F2.17
  L('d4', 'Algebrization, 2008: even the algebraic tricks behind some famous results fall short.', say='Algebrization, two thousand eight: even the algebraic tricks behind some famous results fall short.'),  # F2.18
  L('d5', 'Here is the twist. November\'s claimed proofs of VP ≠ VNP use a compression step and then diagonalization, which Aaronson says should let them evade the natural proofs barrier.'),  # F0.14
  L('d6', 'They do not imply P ≠ NP, but afterwards Aaronson\'s confidence rose back to 96 percent.'),  # F0.13, F2.15
  L('d7', 'In OpenGoat\'s record, Not equal has eighty lines and nearly fifteen thousand checked steps. About one in a hundred of its settled steps was shown false.')]),  # tour.json sides.ne: 80 lines, 14,793 proved, 181 shown false, as of Dec 13, when OpenGoat's map file stopped (map.changed_at); dated on screen
])
V['v3'] = ('Why take equal seriously?', [
 ('c0', 'Why take equal seriously?', [TITLE('t0'),
  L('a1', 'If nearly every expert says not equal, why take equal seriously? Because this field has been surprised before.'),  # F3.1
  L('a2', 'Theorists once expected some famous classes to differ, or one to be far weaker than another, and proofs showed otherwise. Their intuitions had been wrong.'),  # F3.1
  L('a3', 'One computer scientist passes on this advice: even if you spend the week proving P ≠ NP, keep Friday afternoon for trying to prove it equal.')]),  # F3.2
 ('c1', 'Surprises', [
  L('b1', 'Algorithms have surprised us too. In 1979, Leonid Khachiyan showed that linear programming, the math of scheduling and shipping, can be solved in polynomial time.'),  # F3.3
  L('b2', 'In 2002, Kayal, Saxena and Agrawal showed that testing whether a number is prime is in P.', say='In 2002, Kayal, Saxena, and Agrawal showed that testing whether a number is prime is in P.'),  # F3.4
  L('b3', 'In 2015, a mathematician found a far faster way to tell whether two networks are the same network in disguise. In 2017, another found an error, then confirmed the fix made within days.'),  # F3.5
  L('b3b', 'Leslie Valiant\'s holographic algorithms found fast methods, almost by accident, for problems that looked hard. Whether they can ever reach an NP-complete problem is still open.'),  # F3.14
  L('b4', 'And this autumn, AI labs and researchers working with them claimed faster methods for 3-SAT, 3SUM and shortest paths. None runs in polynomial time on an NP-complete problem.')]),  # F3.15
 ('c2', 'Exists, but unknown', [
  L('c1', 'The deepest case for equal is stranger. Graph minor theory proves that certain fast tests exist, without giving any way to write most of them down.'),  # F3.6
  L('c2', 'Donald Knuth said in 2014 that this tipped the balance. Knuth believes P = NP in that sense: a fast method exists, but such a proof will almost surely be nonconstructive.'),  # F3.7
  L('c3', 'About its exponent, Knuth wrote: I also think human beings will never know such a value.'),  # F3.7
  L('c4', 'Leonid Levin showed something like it. If P = NP, a program you could write today would already find satisfying settings fast whenever they exist. We just could not prove how fast, and it would be useless in practice.'),  # F3.13
  L('c5', 'So P = NP might be true and change nothing. As one computer scientist put it in 2012: the space of algorithms is very large, and we are only at the beginning of its exploration.')]),  # F3.9
 ('c3', 'The graveyard', [
  L('d0', 'Equal has its graveyard too. One mathematician kept a list of claimed proofs until 2016. It held 116, in both directions.'),  # F2.14
  L('d1', 'Many claimed proofs of equal wrote the traveling salesman problem as a small linear program. In 2012, that whole approach was proved impossible.'),  # F3.16
  L('d2', 'In OpenGoat\'s record, Equal has seventy-two lines. Of its fourteen biggest, three aim at all of NP, holding about eighteen hundred checked steps.'),  # tour.json reach all (labelled for the 14 largest lines only, as on the tour page), as of Dec 13, when OpenGoat's map file stopped (map.changed_at); dated on screen
  L('d3', 'Its biggest line, writing the permanent as a small determinant, has 5,760 checked steps. Even total success there would stop short of P = NP.'),  # tour.json, as of Dec 13, when OpenGoat's map file stopped (map.changed_at); dated on screen
  L('d4', 'And Equal\'s steps were shown false six times as often as Not equal\'s. Most are small checks, and that says nothing about who is right. It says something about style. That is next.')]),  # tour.json 6.2 = 1,131 / 181 steps shown false (6.1 as a share of settled steps), as of Dec 13, when OpenGoat's map file stopped (map.changed_at); dated on screen
])
V['v4'] = ('Overnight, or the long haul?', [
 ('c0', 'Overnight, or the long haul?', [TITLE('t0'),
  L('a1', 'Equal and Not equal are not just opposite answers. They are opposite kinds of work.'),
  L('a2', 'Equal builds a method. Not equal builds a wall that every method must hit.')]),
 ('c1', 'How attempts die', [
  L('b1', 'An Equal attempt can die in a single stroke. One bad input, where the method fails or runs too slowly, and it is over.'),  # F4.2
  L('b2', 'OpenGoat reported an example on December 17th: a graph of at most sixteen dots slipped past a hoped-for shortcut for three-coloring.'),  # news A-404
  L('b3', 'A Not equal attempt rarely dies like that. It stalls, against a barrier that says this kind of argument can never go far enough.'),  # F4.2
  L('b3b', 'The asymmetry is built in. Killing a method takes one example. Killing a style of argument takes a theorem about every proof of that style.'),  # F4.2, F2.16–F2.18
  L('b4', 'Their example, December 21st: a proved ceiling on a classic way of showing formulas must be large, the method that compares inputs differing in a single spot.'),  # news A-423, C2
  L('b5', 'So the record differs by style. On Equal, about seven in every hundred settled steps were shown false. On Not equal, about one in a hundred.'),  # tour.json rates: Equal 1,131 of 15,283 = 7.4 in 100; Not equal 181 of 14,974 = 1.2 in 100, as of Dec 13, when OpenGoat's map file stopped (map.changed_at); dated on screen
  L('b6', 'Most are small checks inside larger lines. The gap fits the two styles, and says nothing about who is right.')]),  # C7
 ('c2', 'Two kinds of hope', [
  L('c1', 'That is why experts hold two views at once. Bill Gasarch found most believe P ≠ NP, that if P = NP it could be known tomorrow, and that if not, we are in for the long haul.'),  # F4.1
  L('c2', 'An algorithm can appear overnight. A lower bound has to get past every barrier first.')]),  # F2.16, F2.17, F2.18
 ('c3', 'Where they meet', [
  L('d1', 'But the two styles are not strangers. In 2010, Ryan Williams found a bridge between them.'),  # F2.28
  L('d2', 'If you can check circuits for satisfiability even slightly faster than brute force, then certain huge problems cannot have small circuits of that kind. A faster algorithm becomes a lower bound.'),  # F2.28
  L('d3', 'Williams wrote that to separate those huge problems from a circuit class, you need only design faster satisfiability algorithms for those circuits.'),  # F2.28
  L('d4', 'That is how Williams proved, in 2011, that those huge problems have no small shallow circuits, even with gates that count modulo any number.'),  # F2.24
  L('d4b', 'Why does it work? Suppose the huge problems did have small circuits of that kind. By guessing a small circuit and checking it with the fast checker, you could solve every one of them a little faster than the time hierarchy theorem allows. That theorem says more time always lets you solve more problems. So the small circuits cannot exist.'),  # F2.28, F2.29
  L('d4c', 'Aaronson calls the time hierarchy the original technique that dodges natural proofs, though Williams says it is not completely settled whether that proof truly does.'),  # F2.29
  L('d5', 'Aaronson calls it ironic complexity theory: a duality between impossibility proofs and algorithms. Aaronson even jokes about the ultimate barriers to lower bounds, also known as algorithms.'),  # F4.4, F4.3
  L('d6', 'This autumn both styles moved at once: a claimed faster 3-SAT method on one side, two proofs of VP ≠ VNP on the other. Neither settles P vs NP.'),  # F4.5
  L('d7', 'Next: the champion lines, and the ones experts think could one day succeed.')]),
])
V['v5'] = ('Each side\'s best shot', [
 ('c0', 'Each side\'s best shot', [TITLE('t0'),
  L('a1', 'If P vs NP falls, how might it happen? Experts name a handful of lines of attack. None has a proof, or a known route to one.'),  # F5.7
  L('a2', 'Here are eight that experts name in their writing and in the polls. Six aim at not equal, two at equal.')]),  # F5.1, F5.4, F5.5, F5.13; each line is sourced where it plays
 ('c1', 'For not equal', [
  L('b1', 'One: Williams\' algorithmic method, turning faster algorithms into lower bounds. Its best result reaches problems far bigger than NP.'),  # F2.28, F2.24
  L('b2', 'Richard Lipton, in 2012: the approach based on upper bounds, as used by Ryan Williams, seems to me to be the best chance.'),  # F5.4
  L('b3', 'Two: direct attacks on circuits and formulas, rung by rung. Timothy Gowers, in the 2012 poll, called a direct attack still the best way to go.'),  # F5.6
  L('b4', 'Three: geometric complexity theory. It uses algebraic geometry and symmetry. The aim: show that the permanent is no small determinant. One of its founders, in the 2012 poll: the technique will be GCT.'),  # F2.33, F5.5
  L('b5', 'Its simplest tools were ruled out in 2016, and this year\'s claimed algebraic breakthrough came without it.'),  # F2.34, F0.14
  L('b6', 'Four: algebraic circuits first, then ordinary ones. VP ≠ VNP is now claimed and checked in Lean, with human review under way. The question is whether its method carries over.'),  # F0.10, F0.11, F0.13
  L('b7', 'Five: proof complexity. Show some true statements have no short proofs in any proof system. It is proved for weak systems, open for ordinary step-by-step proofs.'),  # F2.36–F2.38
  L('b8', 'Six: meta-complexity and hardness magnification, where tiny lower bounds for the right problems would give huge ones.')]),  # F2.30, F2.32
 ('c2', 'For equal', [
  L('c1', 'For equal, seven: faster algorithms, aimed at every NP problem at once. And eight: existence without construction, the path Knuth expects, a fast method proved to exist but never found.')]),  # F3.7
 ('c3', 'Where the fleet works', [
  L('d1', 'Now compare where OpenGoat\'s fleet puts its effort, by checked steps on each line.'),  # tour.json champions: checked steps per line, as of Dec 13, when OpenGoat's map file stopped (map.changed_at); on screen, each line's proved and open steps on the tug of war field, and what is not shown: Equal 67 more lines with 12,212 proved steps, Not equal 41 with 6,613 (sides.*.beyond_champions)
  L('d2', 'Williams\' method leads, with about 3,500. Direct circuit bounds have about 2,800, and faster algorithms for equal about 1,800.'),  # tour.json champions: 3,474, 2,830 and 1,820 proved; on screen also 888, 825, 157 and 116
  L('d3', 'Geometric complexity theory, the line its co-founder expects to win, has no line of its own.'),  # champions.gct
  L('d4', 'Remember, these counts measure effort, not how close a line is to a proof.')]),
 ('c4', 'When?', [
  L('e1', 'So when? In the 2019 poll, 84 of 124 guessed before 2100. Twenty-six guessed the 2020s. Eleven said never.'),  # F5.12
  L('e2', 'This November, Aaronson wrote: I now feel in my bones, for the first time ever, that a proof of P ≠ NP is not far.'),  # F5.2
  L('e3', 'In June, before the autumn\'s results, Fortnow said we do not even have a viable approach, and did not expect to see a proof in Fortnow\'s lifetime, by people or machines.'),  # F5.3
  L('e4', 'Peter Shor said it best: I think nobody can see more than 30 years in the future.')]),  # F5.14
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
  L('d2', 'This fall, AI systems posted proofs of a cousin of not equal. Then Scott Aaronson wrote that the real thing is “not far.” Lance Fortnow\'s answer is always the same: 50 years.', say='This fall, AI systems posted proofs of a cousin of not equal. Then Scott Aaronson wrote that the real thing is “not far.” Lance Fortnow\'s answer is always the same: fifty years.'),  # F0.10, F0.13, F5.2, F5.3
  L('d3', 'So who\'s winning? The knot leans to the side with more promising work still open. That measures effort, not truth.'),  # F9.5
  L('d4', 'And the argument keeps growing: 195,000 new tasks since December 13th. We update the rope every day.', say='And the argument keeps growing: a hundred and ninety-five thousand new tasks since December thirteenth. We update the rope every day.'),  # F9.6
  L('e1', 'Explore every claim yourself, and watch the series to see how each side could win.')]),
])
# Room to look: seconds of quiet after a line whose picture is worth a pause. Only lines drawn as one shot, so no cut moves.
HOLD = {'v0': ['b5', 'c5', 'd1'], 'v1': ['a1', 'b4', 'b6', 'c2', 'd3'], 'v2': ['a2', 'b5', 'c2', 'c5', 'd5'], 'v3': ['a2', 'b4', 'c3', 'c4', 'c5', 'd3'],
        'v4': ['b4', 'b5', 'c2', 'd4', 'd4c'], 'v5': ['b7', 'b8', 'd2', 'd3', 'e1', 'e3'], 'v6': ['b1', 'c3', 'd1'], 'v7': ['a4', 'b1'], 'v8': ['b1', 'b4', 'e3', 'g1'], 'v9': ['b2', 'c2']}
for v, (title, chapters) in V.items():
    byid = {l['id']: l for c in chapters for l in c[2]}
    for i in HOLD.get(v, []): byid[i]['hold'] = 2.0
    cfg = {'series': {'v7': 'P vs NP in two minutes', 'v8': 'P vs NP: a review', 'v9': 'P vs NP'}.get(v, 'P vs NP: a guided tour'), 'video': int(v[1]), 'title': title,
           'voice': {'af_alloy': 0.75, 'af_heart': 0.25}, 'speed': 1.0, 'bpm': 120, 'gapSeconds': 0.3, 'endCardSeconds': 6.0,
           'chapters': [{'id': cid, 'title': ct, 'n': k, 'lines': lines} for k, (cid, ct, lines) in enumerate(chapters)]}
    os.makedirs(os.path.join(ROOT, v, 'scenes'), exist_ok=True)
    json.dump(cfg, open(os.path.join(ROOT, v, 'narration.json'), 'w'), indent=1, ensure_ascii=False)
    words = sum(len(l['text'].split()) for c in chapters for l in c[2])
    print(v, title, words, 'words')
