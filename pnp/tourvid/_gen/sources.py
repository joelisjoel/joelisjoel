# Writes v0..v6/sources.md: for each narration line, when it plays, what it says and where each claim comes from
# (Dec 25: a sources.md per chapter). Reads the fact ids in _gen/scripts.py's comments, the
# facts and their links in ../tour/RESEARCH.md, and each video's timing.json. Lines with no fact id are listed at the
# end of each file, so a reviewer can see which are framing and which still need a source.
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RES = os.path.join(ROOT, '..', 'tour', 'RESEARCH.md')
DATA = {  # comments that name the record rather than an outside source
    'maps.json': "worked out by this project from the US Census Bureau's 2017 shapes (tourvid/_gen/map_data.mjs), and checked by a second solver (tourvid/_gen/map_check.py)",
    'two.json': "OpenGoat's public record (opengoat.com/pnp), as saved on Dec 28, 2026",
    'tour.json': "OpenGoat's public record (data.pequalnp.com), as built into tour.json by pipeline/build_tour_data.py",
    'tug_v2.json': "this project's pull score (pipeline/build_tug_v2.py) over OpenGoat's public record",
    'record': "OpenGoat's public record (data.pequalnp.com)", 'computed': 'computed (arithmetic in the line itself)',
}

# Moments whose on-screen digits are part of the drawing, not figures (start, end in seconds, what they are)
ILLUS = {'v4': [(11.0, 25.0, "the strip of 0s and 1s is a picture of an input; its digits are made up")]}

# What each mark means, for a video whose picture is a map (house rule: faithful to the data; every mark is data)
MARKS = {'v0b': [
    'The field, in every shot: the tug of war page\'s own, the record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Its marks are explained in v9/sources.md. From further back it is the same field at 64% of its size.',
    'The title card: the knot sits at its true place (our pull score, F9.5). The line leads to the 1,679 claims in Equal\'s stands that ask one repeated question (F10.10).',
    'The boxes: one box = one count; its color and sign = the side with the bigger number.',
    'Lit marks in the four counts: claims with a result (end zones and stands), then the open ones. Under the field, one bar = one hour of OpenGoat\'s public log, blue up and red down, on one scale.',
    'The stripe: those 1,679 claims in their own places in the stands, 9 times larger or so. Blue = proved, white = shown false, gray = withdrawn without being opened. Amber frames = the claims of the case being read.',
    'The poll: one dot = one answer (109 and 15), under the side it picked.',
 ], 'v1': [
    'The field, in every shot: the tug of war page\'s own, the record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Its marks are explained in v9/sources.md.',
    'Close-ups: the same field, 12 times larger, on the part of Equal\'s stands where the six claims about primes sit. Bright = the claims the shot is about; the amber frames name them. Nothing has been moved.',
    'The six (1:04), in the record\'s order: a divisor proves "not prime" (8c7d28d91e24); primes obey a rule (6df1af7b1465); every prime has a short proof (4522ebea3adb, Pratt 1975); the short proof for 101 (44202a9b83bc); those short proofs are right (e89e8b8153ba); only primes obey the rule (a615f40caad2). All proved in Lean on Dec 10. All six are in the stands, with no open or blocked claim above them (F10.9).',
    '91 (0:12): the remainders of 91 divided by 2, 3, 5 and 7, worked out in the scene.',
    '101 (0:22): three powers of 2 divided by 101, worked out in the scene. If the 100th leaves 1, and the 50th and the 20th do not, 101 is prime: 2 and 5 are the only primes that divide 100.',
    'Line of years (0:33): one tick = one year, 1975 to 2002, all the same width.',
    'Two boxes (0:44): P inside NP. A name sits in the smallest box it is known to belong to. The line joining three puzzles: a fast method for one gives a fast method for all (F1.3). It is a drawing of what is known, not a proof that the boxes differ.',
    'Lit claims (0:54): Equal\'s claims whose statement mentions coloring: at least 1,991 (F10.4).',
    'The title card: amber rings = the six claims on primes (1:04); brighter blue = the same claims on coloring. A line leads from each to the words that name it.',
    'Table (1:14): three rows of OpenGoat\'s checklist of 34, in our words. "Not found" = its closing note of Dec 10, a contributor\'s accepted note, not a checked proof. "Nobody knows" = whether every map that can\'t be colored has a short proof of that is open.',
    'Pascal\'s triangle (1:23): the inside of row 7 and of row 9, worked out in the scene; crossed out = 9 does not divide it. The 2002 test checks a version of this rule that is fast; checking the whole row is not.',
], 'v2': [
    'Title: a rung filled in = a class of circuits that NP is proved to need more than small ones of; dashed = still open. Same ladder as from 1:20 on.',
    'Bars of the polls: height = share who said not equal; the counts are under each bar.',
    'Barcodes (2:34): one box = one function of four yes-or-no inputs, its 16 answers in counting order, a bar = yes. 21 are arbitrary (a fixed seed). The three locked ones come from circuits of three or four gates: ab+cd, ac+bd+a and ad+bc+b, where + is exclusive or. The test shown is real: 5 to 11 bars. 60,502 of all 65,536 such functions pass it (92%).',
    'Red squares near the end: one square = 1% of settled steps on Not equal; the crossed one = shown false.'],
 'v3': [
    'The field, in every shot: the tug of war page\'s own, the record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Its marks are explained in v9/sources.md. Corrected Dec 29: the cut before this one drew the field from OpenGoat\'s map as it stood, which called many claims open that had already closed (F9.11), so its knot sat 22% of the way toward Not equal. On the corrected field it is 64%: (170.2 - 37.7) / (170.2 + 37.7).',
    'Bright marks: the claims the shot is about, each the same size; where they crowd, their light adds up. Round = on the field or in the end zone, square = in the stands (the page\'s zones: an end zone holds proofs whose service score is 0.12 or more).',
    'The small map (0:14): Nevada\'s 16 counties and Carson City, US Census Bureau shapes (2017), colored by our solver so that no two that share a border match. Which color a county gets means nothing; they fill in from north to south.',
    'Coloring (0:14 to 0:31): claims whose own statement mentions coloring, at least: 1,991 for Equal (8,121 of 13,224 statements read) and 71 for Not equal (10,174 of 12,332 read), each cut at 180 characters (F10.4).',
    'Two rings (0:38): two steps behind the 2002 test for primes, proved again in OpenGoat\'s record on Dec 10 (F10.7). Then the 66 claims, at least, that mention SAT or satisfiability.',
    'Levin\'s schedule (0:46 to 1:19): worked out in the scene from the rule in OpenGoat\'s record (F10.6). One row = one round, eight shown; width = steps, on one scale (1, 3, 7 ... 255 steps); one block = one program\'s turn: half the round, a quarter, an eighth and so on. Amber = the fifth program. The boxed turn is its first of 8 steps; the eight rounds add up to 502 steps. 128 = the most that number can be over any need (F10.6).',
    'Bright marks behind it: 147 claims under Levin\'s search and existence without construction (F9.7). Rings 1 and 2 (1:21): the two proofs of F10.5.',
    'All of Equal lit (1:37): every claim on its side, 13,224. None gives a fast method for three-coloring: one that is proved would settle P vs NP, which is open (F0.1).',
    'Linear programs (1:45): 25 claims, at least, on that line; the ring = the question they start from (F10.8).'],
 'v4': [
    'The field, in every shot: the tug of war page\'s own, the record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Its marks are explained in v9/sources.md. Behind the cards it is dimmed.',
    'The list (0:11 to 0:42): every string of zeros and ones, shortest first, worked out in the scene (F4.6). The amber frame moves down it one string at a time, as someone searching would; where it stands means nothing. A line through a string = ruled out, in a picture of the task. Nobody has ruled out the list.',
    'Title and layers (0:00, 0:42): the bright marks are results (proofs, and a few answered questions) directly under a claim still open on Dec 12: 6,900 of Not equal\'s 12,332 and 3,285 of Equal\'s 13,224 (F9.9). Corrected Dec 29: the cut before this one said 7,011 and 3,732, because OpenGoat\'s map called claims open that had already closed (F9.11). Those in the end zone are dots, tied by a line to the open claim. Those whose open claim scores low sit in the stands, as squares with no line, as on the page. A line runs from each open claim to what it rests on, brighter for a stronger claim, as on the page. It shows how the work is arranged, not who is right.',
    'This fall (1:05): lit blue = the 66 claims of Equal, at least, that mention SAT or satisfiability (F10.4); lit red = the 789 on the algebra line (F9.7). They stand for the subject of the news, not for the news itself: both results came from outside OpenGoat.',
    'The arrow (1:25): Williams\' theorem, from a faster program to a limit (F2.28). The cards stand on the side whose kind of work they name.',
    'Bright marks (1:29): the 2,813 claims that follow Williams\' method (F9.7), lit in the record\'s order. "The most of any line we traced": the next are the direct attack (2,746) and faster algorithms (2,398).'],
 'v2': [
    'The field, in every shot: the tug of war page\'s own, the record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Its marks are explained in v9/sources.md. Behind the two charts (0:28 and 0:40) it is dimmed. Corrected Dec 29: the cut before this one drew the field from OpenGoat\'s map as it stood, which called many claims open that had already closed (F9.11), so its knot sat 22% of the way toward Not equal. On the corrected field it is 64%: (170.2 - 37.7) / (170.2 + 37.7).',
    'Bright marks: the claims the shot is about, each the same size; where they crowd, their light adds up. Round = on the field or in the end zone, square = in the stands (the page\'s zones: an end zone holds proofs whose service score is 0.12 or more).',
    'Dots of the poll (0:11): one dot = one of 124 answers: 109 not equal, 15 equal.',
    'The long search (0:20): 2,398 claims on Equal\'s side that follow the line "a faster algorithm" (F9.7), lit in the record\'s order.',
    'Two bars that meet (0:32): a diagram, not a measurement. Across = how close to the best answer a fast method for Set Cover always gets; the line = about ln n times the best (F2.8).',
    'Line of three points (0:40): Scott Aaronson\'s own stated confidence, on a scale from 90% to 100% (F2.15).',
    'The ladder (0:53 to 1:32): each row = one kind of circuit, weakest at the bottom; its number = Not equal\'s claims that name it, at least: 10,830 of its 12,332 statements could be read, each cut at 180 characters, and every match was read by eye. Shallow 71, no NOT gates 94, circuits that count 50, majority gates 80, formulas 294, ordinary circuits 153 (F10.27). "Open for NP" = no such limit is proved for a problem in NP. Counted again Dec 31: the cut before this one read 10,174 statements and said 78, 89, 42, 76, 261 and 130; eight of its 89 and some of its 78 are about something else.',
    'Two papers of December (1:15): they claim limits for the two lit rungs, for problems far bigger than NP (F0.23). "No word that experts have finished checking" = what we found by Dec 31. The rows still say "open for NP", because that question stays open either way.',
    'Gates needed (1:20), n = how many yes-or-no inputs. About 3n = the best published limit for a problem in NP with gates of two inputs (F2.27). n times a small power of log n = claimed in November 2026, also for a problem in NP; its c is only said to be above 0 (F0.25). n squared, n cubed and so on = this road has to beat every one of them.',
    'The barriers (1:34, 1:56): claims that name each one, at least (same reading): relativization 40, natural proofs 26, algebrization 5 (F10.27).',
    'Lines from one claim (1:40): to the 25 claims it names. Red = has a result (16 proved, 4 with an accepted answer), amber = 3 open and 2 closed without a result, by their own pages (F10.3). Corrected Dec 29: an earlier cut drew 18 in red and called them proved; 16 were.'],
 'v5': [
    'The field, in every shot: the tug of war page\'s own, the record of Dec 12. One mark = one claim; blue = Equal, red = Not equal. Its marks are explained in v9/sources.md.',
    'Bright marks: the claims on the line of attack named in the panel, each the same size; where they crowd, their light adds up. Round = on the field or in the end zone, square = in the stands (the page\'s zones). In play is counted plainly, not by zone: open, or a result with any open claim above it, near or far (F9.7). When the counts split in play from out of play, only the claims in play stay lit. Corrected Dec 29: the cut before this one counted by zone and said nothing open rests on the claims in the stands; each claim\'s status now comes from its own page (F9.11). The bright lines tie an open claim to what it rests on.',
    'They light up in the record\'s order, first to last, while the count runs.',
    'The amber frame (0:48): the stands. 1,316 of the direct attack\'s claims there are results with a weaker open claim above them.',
    'Bars (1:48): length = the line\'s claims, on one scale; bright = in play, pale = out of play. Sorted by length, each side on its own half.',
    'Counts on screen, all from F9.7: Williams\' method 2,813, 2,736 in play (97%); direct attack 2,746, 1,937 in play (71%), of them 621 on the field or in the end zone and 1,316 in the stands, and 809 out of play; algebra 789; proof complexity 716; meta-complexity ("How hard is hardness?") 95; faster algorithms 2,398, 898 in play (37%); "it exists, unfound" 147, none in play. Geometric complexity theory: 354 claims on the first map (F9.8).',
    'Dots of the poll (1:57): one dot = one of 124 answers; amber = the 84 that say before 2100.'],
 'v9': [
    'The field, in every shot: the tug of war page\'s own (joelisjoel.org/projects/pnp/tug/), the record of Dec 12, drawn by the same rules (pages/tug_v2.sources.md): one mark = one claim; blue = Equal, red = Not equal; height = its place in the record; distance to the middle = our score; white center = strong; thin line = an open claim rests on the claim at the other end. Marks are drawn larger than on the page, for phones. Not drawn: Truth, which supports neither side.',
    'Knot: each side\'s share of the pull on Dec 12 (0:00 to 0:45, 1:32, 1:52, 2:07). On the title card it is drawn larger; its middle is the true place.',
    'Replay (0:25): every claim moving between zones from Dec 7 to Dec 12, at one steady speed, with the running count. Birth times are estimated from the record\'s numbering (F9.1), so the count is an estimate, and says so, until it lands on 25,556.',
    'Lines of text (0:35): 24 statements in a row from the record, cut to fit.',
    'Counts (corrected Dec 31, F9.14): the field\'s marks are the map\'s of Dec 12, and at least 21 of them don\'t match their claims\' own pages, so the numbers on screen are rounded to what holds both ways (pipeline/recheck_1212.py). The cut before this one showed 905 open claims, 3,467 and 6,242 results, and a pull of 38 and 170.',
    'Open claims (0:46): the 905 marks the map calls open are lit; by their own pages at least 922 were. Two counts (0:53): the page\'s end zones, drawn as 3,467 and 6,242; about 3,468 and 6,260 with the 21 put right. That is a score, not a plain count: results whose service is 0.12 or more, which means close under a strong open claim. Counting every result with any open claim above it, near or far, it is 4,934 and 9,180 (F9.9). Pull (1:52): about 38 and 174 (F9.5, F9.14). Corrected Dec 29: the first cut showed 1,711 open claims, "3,617" and "6,267" proofs "holding up open claims", and a pull of 168 and 265 (F9.11).',
    'One claim (0:55): 118 lines to the claims it rests on. Red = proved, amber = still open. Our plain wording of its statement; the original is in F9.3.',
    'Lit dots (1:04): claims that cite dated published work, lit in the order of the oldest work each one cites.',
    'Names (1:12): every researcher cited by 35 or more claims. Across = the share of those claims that are red. Down = most cited first. Each line = one claim that cites them. It shows who uses the work, not what the person believes.',
    'Lit red dots (1:24): the claims under lines that follow Williams\' method.',
    'Dots over the rope (1:59): one dot = 20 tasks settled from Dec 27 until OpenGoat\'s public log stopped on Dec 29 (F9.13), 7,192 and 6,725, Pacific; the knot there = each side\'s share of them. Settled = the task has its result, whichever way it went; it isn\'t progress toward a proof.',
], 'v7': [
    'Shapes: the 48 states that touch each other, and their 3,107 counties, from the US Census Bureau (2017). Not drawn: Alaska and Hawaii (no shared state border) and the District of Columbia (not a state).',
    'Fill: teal, sand, violet and, while four are allowed, pink. Which place gets which is the solver\'s answer; the colors themselves mean nothing.',
    'Amber with a question mark: a place no color is left for. On the national map, Nevada and West Virginia: 24 pairs of states would do, and these two each sit inside a ring of five.',
    'Neighbors: two places that share a stretch of border. Meeting at a point (Four Corners) or across water with no drawn border does not count.',
    'White lines (0:13): the 105 shared borders, looked at from west to east.',
    'Five small maps (0:31): every way to color Nevada\'s ring with three colors. A ring colored the same way with two colors swapped throughout is the same way.',
    'County maps (0:38): the 48 states in alphabetical order. Full color = a three-coloring the solver found. Amber with a ring = one county whose neighbors use up all three colors, so that map can\'t be done; the rest is left grey.',
    'Twelve names (1:04): twelve of the 21 problems on Karp\'s list of 1972 (F8.5). A line = each can be turned into a map to color, and back. Position carries no data.',
    'Maps on the belt (1:12): the same 48 county maps with their true answers, yes or no. The box "one fast method" is an idea, not a thing anyone has.',
    'Crossed boxes (1:18): an illustration of "every method", not a count of anything.',
    '55 boxes (1:25): one for each year from 1971 to 2026.',
    'Dots in the poll (1:32): one per person, 109 red (not equal) and 15 blue (equal), F2.1.',
    'Dots in the record (1:39): one per 100 lemmas on Dec 28, 11:14am PT, in order of status. 411,783 in all: 301,740 checked, 44,894 shown false, the rest not settled.',
], 'v6': [
    'Box or dot: one result. Hollow or outlined = not proved. Amber = claimed, and still being checked (VP ≠ VNP).',
    'Arrow: a proved theorem. Prove the thing at its tail, and the thing at its head follows.',
    'Blue: about P = NP. Red: about P ≠ NP. Pale: about neither.',
    "The blue dots: Karp's 21 problems of 1972, one dot each, in the order of Karp's list (F6.10). A fast method for any one gives P = NP.",
    'The dashed dot and its arrow: they join only if "smallest circuit is NP-hard" is proved (F6.9).',
    'Position: laid out for reading. Distance, height and arrow length carry no data.',
    'Multiplying (0:44): 7,919 × 6,841 = 54,173,879, multiplied by the scene, which also checks that both numbers are prime. An example, not a figure from the record.',
    'At 1,000 inputs (1:34): 3,100 = 3.1 × 1,000 and 3,500 = 3.5 × 1,000 (F2.27, F6.11); 1,000,000 = n squared and 1,000,000,000 = n cubed. Arithmetic in v6/scenes/c3.js.',
    'Gates chart (1:34): both axes double at even steps (log-log). Red line = 3.1 gates for each input, the best published bound (F2.27). Pale lines = n squared, n cubed, n to the 4th, 5th and 7th.',
    '38 strips (1:09): every function of three inputs that one two-input gate can compute, as its eight answers; a red square is an answer that differs from parity. Computed in v6/scenes/c2.js.',
    '3-SAT line (1:50): in order only, not to scale, and marked so on screen.',
    'Twenty rings (2:25): the saved copies of the record, each at its own time from Nov 25 to Dec 28. Hollow = the breakthrough field was empty.',
    'Squares (2:33): one square = one task settled since midnight PT on Dec 27, counted from OpenGoat\'s public log up to Dec 28, 11:14am PT.',
    'The field (2:53, and behind the end card): the tug of war page\'s own, the record of Dec 12. One mark = one claim; blue = Equal, red = Not equal; the knot = each side\'s share of the pull. Its marks are explained in v9/sources.md. Corrected Dec 29: the cut before this one drew the field from OpenGoat\'s map as it stood, which called many claims open that had already closed (F9.11), so its knot sat 22% of the way toward Not equal. On the corrected field it is 64%: (170.2 - 37.7) / (170.2 + 37.7).',
]}

facts, cur = {}, None
for line in open(RES, encoding='utf-8'):
    m = re.match(r'- (F\d+\.\d+[a-z]?)\s+(.*)', line)
    if m: cur = m.group(1); facts[cur] = m.group(2).rstrip()
    elif cur and line.startswith('  ') and line.strip(): facts[cur] += ' ' + line.strip()
    else: cur = None

def fact(fid):
    t = facts[fid]
    links = re.findall(r'\[([^\]]+)\]\((https?://[^)]+)\)', t)
    check = ', '.join(sorted(set(re.findall(r'\[(read|search|record|data)\]', t)))) or 'see dossier'
    text = re.sub(r'\s*\[([^\]]+)\]\((https?://[^)]+)\)', '', t)
    text = re.sub(r'\s*\[(read|search|record|data)\]', '', text).strip().rstrip(';,')
    return text, check, links

src = open(os.path.join(ROOT, '_gen', 'scripts.py'), encoding='utf-8').read().split('\n')
REC = re.search(r'the record of ([^)]+)\)', '\n'.join(src[:3])).group(1)
cites, vid = {}, None
for line in src:
    m = re.match(r"V\['(v\d+b?)'\]", line)
    if m: vid = m.group(1); cites[vid] = {}
    m = re.search(r"L\('(\w+)'", line)
    if vid and m:
        c = line.split('#', 1)[1].strip() if re.search(r"\)\]?\)?\]?\)?,?\s*#", line) else ''
        cites[vid][m.group(1)] = c

# Words in quote marks on screen, exactly as their source has them: unbroken, or with an ellipsis where something is left out
QUOTED = {
  'v0b': ['"one more point of a table changes no decision": OpenGoat\'s closing note on 269 withdrawn claims, [for example](https://opengoat.com/lemma#og-006d46760922) (F10.10).'],
  'v2': ['"... should let these arguments evade the infamous natural proofs barrier.": Scott Aaronson, Nov 24, 2026, [his post](https://scottaaronson.blog/?p=10362) (F0.14). The whole sentence: "Diagonalization is what should let these arguments evade the infamous natural proofs barrier."'],
}

def mmss(s): return f'{int(s // 60)}:{int(s % 60):02d}'

ON_FIELD = {'v0b', 'v1', 'v2', 'v3', 'v4', 'v5'}   # chapters re-cut on the tug of war page's field: their record is the field's
missing_ids = set()
for vid in sorted(cites):
    T = json.load(open(os.path.join(ROOT, vid, 'timing.json')))
    N = json.load(open(os.path.join(ROOT, vid, 'narration.json')))
    title = N.get('title') or vid
    out = [f'# Sources: {vid}, {title}', '',
           'Where each line of the narration comes from. Fact ids point into `pnp/tour/RESEARCH.md` (the dossier, with',
           'how each fact was checked: [read] = the source\'s own text, [search] = search results quoting it). Numbers from',
           f'OpenGoat\'s record ({"the field of the tug of war page, Dec 12, 2026, 12:56 UTC" if vid in ON_FIELD else REC}) are computed from the data, never typed. Generated by `_gen/sources.py`; do not edit',
           'by hand.', '']
    uncited, used = [], {}
    for ch in T['chapters']:
        out += [f"## {mmss(ch['start'])} {ch['title']}", '']
        for ln in ch['lines']:
            if not ln.get('text'): continue
            c = cites[vid].get(ln['id'], '')
            out.append(f"- **{mmss(ln['start'])}** `{ln['id']}` {ln['text']}")
            ids = re.findall(r'F\d+\.\d+[a-z]?', c)
            rest = re.sub(r'F\d+\.\d+[a-z]?', '', c).strip(' ,;')
            for fid in ids:
                if fid not in facts: missing_ids.add(f'{vid} {ln["id"]} {fid}'); continue
                text, check, links = fact(fid)
                out.append(f'  - {fid} ({check}): {text[:260]}{"…" if len(text) > 260 else ""}'
                           + ''.join(f' [{a}]({u})' for a, u in links[:3]))
                for a, u in links: used[u] = a
            if rest:
                note = next((v for k, v in DATA.items() if k in rest), None)
                out.append(f'  - {note + " (" + rest + ")" if note else rest}')
            if not ids and not rest: uncited.append(ln['id'])
        out.append('')
    if MARKS.get(vid): out += ['## What each mark shows', ''] + [f'- {m}' for m in MARKS[vid]] + ['']
    if QUOTED.get(vid): out += ['## Quoted', ''] + [f'- {q}' for q in QUOTED[vid]] + ['']
    if ILLUS.get(vid):
        out += ['## Illustration', ''] + [f'- {mmss(a)}-{mmss(b)} {what}' for a, b, what in ILLUS[vid]] + ['']
    out += ['## Lines with no source note', '',
            ('Framing or a link between facts, with no outside claim of their own: ' + ', '.join(f'`{u}`' for u in uncited)
             + '. A reviewer who finds a claim in one of them should add its fact id to `_gen/scripts.py`.')
            if uncited else 'None.', '', '## Every outside source in this video', '']
    out += [f'- [{a}]({u})' for u, a in sorted(used.items(), key=lambda kv: kv[1].lower())] or ['None.']
    open(os.path.join(ROOT, vid, 'sources.md'), 'w', encoding='utf-8').write('\n'.join(out) + '\n')
    print(vid, 'lines', sum(1 for ch in T['chapters'] for l in ch['lines'] if l.get('text')), 'uncited', len(uncited),
          'sources', len(used))
assert not missing_ids, f'fact ids not in RESEARCH.md: {sorted(missing_ids)}'
