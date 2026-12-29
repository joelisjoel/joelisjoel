# The daily videos (Joel, Dec 28: "Make a new daily update and charter a week of updates"). One folder a day, d<month><day>, about a minute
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
def d1230(D):
    import datetime
    from zoneinfo import ZoneInfo
    R, X = D['rope'], D['lemma']; E = {e['kind']: e for e in X['events']}; t = {k: datetime.datetime.fromtimestamp(e['at'], ZoneInfo('America/Los_Angeles')) for k, e in E.items()}
    clock = lambda d: d.strftime('%-I:%M%p').lower(); took = (E['submitted']['at'] - E['taken']['at']) / 60; assert 2.4 < took < 2.6 and t['added'].strftime('%a %H') == 'Sun 17' and t['added'].minute > 50 and t['taken'].strftime('%a') == 'Mon'
    G = json.load(open('data/trifree.json')); every = sum(G['counts']); three = G['needs']['3']; assert every == len(G['graphs']) and len(G['counts']) == 7
    page = task(X['id'])
    return {'title': 'How does one lemma get proved?', 'day': 'Wed, Dec 30, 2026', 'chapters': [
      ('c0', 'Since Sunday', [None,
        ('a1', f"Since Sunday, Equal has settled {n(R['eq'])} tasks, and Not equal {n(R['ne'])}. Let's follow just one, from start to finish.",
         f"Counted by this project from {LOG}: tasks settled from midnight Dec 27 to midnight Dec 30, Pacific (pipeline/settled_log.py). A settled task has its result: a proof, a refutation or an answer.")]),
      ('c1', 'One lemma', [
        ('b1', "It's about networks. Draw up to seven dots, and link any pairs you like, but never three in a triangle. The lemma says three colors are always enough to keep linked dots different.",
         f"Task {X['id']} ({page}): \"{X['plain']}\" Drawn: the {G['counts'][6]}-graph set's seven-dot network with the most links among those that need three colors (tourvid/_gen/trifree.py)."),
        ('b2', f"It's filed on Sunday, just before six in the evening. It waits all night. On Monday, at {t['taken']:%-I:%M} in the morning, it's picked up.",
         f"The task's own page, times in Pacific: added {clock(t['added'])} Dec 27 (log line {n(E['added']['n'])}), opened for work {clock(t['opened'])}, taken {clock(t['taken'])} Dec 28 (log line {n(E['taken']['n'])})."),
        ('b3', "Two and a half minutes later, a proof comes in, written so that a program called Lean can check every step. The verdict: proved, on the first try.",
         f"Same page: submitted {t['submitted']:%-I:%M:%S}am, {took:.1f} minutes after it was taken; verdict \"proved\", one try, checked with {X['pin']}. The statement on screen is the task's own, in Lean.")]),
      ('c2', 'Why it is true', [
        ('c1', f"Why is it true? Small enough to see. Here is every such network: {every} of them, each in its own coloring. Only {three} need the third color.",
         f"Our own count (tourvid/_gen/trifree.py): networks with 1 to 7 dots and no triangle, one of each shape: {', '.join(map(str, G['counts']))}. The counts match the On-Line Encyclopedia of Integer Sequences, A006785. Every coloring is checked link by link. Not the proof OpenGoat holds: a second look at the same fact."),
        ('c2', "Does it go on forever? No. This network has eleven dots and no triangle, and three colors fail.",
         "The Grötzsch graph (https://en.wikipedia.org/wiki/Gr%C3%B6tzsch_graph): 11 dots, 20 links, no triangle. A full search of its three-colorings finds none (tourvid/_gen/trifree.py); the drawing uses four. Shown by Chvátal to be the smallest triangle-free network that needs four (cited in https://arxiv.org/pdf/1707.07581)."),
        ('c3', "So one lemma is one small fact, checked for good. This one helps with a question on Equal's side: which networks can be colored fast? Tomorrow: what happens when an idea is wrong?",
         "The chain of parents on the tasks' own pages: " + ' → '.join(f"{c['id']} ({c['kind']})" for c in D['chain']) + f". In OpenGoat's words: \"{D['chain'][1]['plain'][:150]}…\" and \"{D['chain'][2]['plain'][:120]}…\" Plain words are ours. The lemma was known mathematics, and no count of lemmas favors either answer (tour, RESEARCH.md F0.1).")]),
    ], 'marks': [
        f"Title and the wall of networks: one small drawing = one network with no triangle, all {every} of them, from one dot to seven, fewest links first. A dot's color = its color in a coloring that uses as few as possible. Green, violet and white are the three colors; they don't stand for sides.",
        "Bright on the wall: the networks that need all three colors.",
        'Dots on the rope: one dot = the number of settled tasks written above them, since midnight, Dec 27, Pacific. Blue left = Equal, red right = Not equal.',
        'The line of time: true to scale, Sunday 5pm to Monday 7am, Pacific; each mark is a line of OpenGoat\'s log.',
        'Eleven dots: the Grötzsch graph, four colors; amber = the dots that need the fourth.',
        'Four boxes: one task each, linked to the bigger task it names on its page.',
    ]}
DAYS = {'d1229': d1229, 'd1230': d1230}
# What the page says under the video, and the line in What's new. Written by pipeline/site_daily.py.
NOTES = {'d1229': lambda D: {
    'blurb': 'Every task added since December 13, traced to its side.',
    'more': f"OpenGoat's own map of which side each task serves last changed on December 13. Its public log goes on, and every new task in it names the bigger task it belongs to. Following those names up gives the side: **{n(D['total']['eq'])}** tasks for Equal, **{n(D['total']['ne'])}** for Not equal and **{n(D['total']['truth'])}** re-checking known results, through December 28. About {part_of(D['repeats']['tasks'] / sum(D['total'].values()))} read just like another task, except for the numbers, so the count shows where the work is, not who is right.",
    'new': 'Daily update: where the new work went, traced task by task to its side'},
    'd1230': lambda D: {
    'blurb': 'One small lemma, from the evening it was filed to the proof next morning.',
    'more': "The lemma: any network of up to seven dots with no triangle can be colored with three colors, so that linked dots always differ. It was filed on Sunday evening, picked up on Monday morning, and proved about two and a half minutes later, with a program called [Lean](https://lean-lang.org/) checking every step. The video draws all **172** such networks, each in its own coloring, and then the network of eleven dots where three colors fail. The fact was known mathematics. It is one of thousands like it, and no number of them favors either answer.",
    'new': 'Daily update: one lemma followed from filing to proof, with all 172 networks it covers'}}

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
                d = {'id': l[0], 'text': l[1]}; s = ns['say'](l[1])
                if v != 'd1229': s = spell(s)   # d1229 is published as voiced
                if s != l[1]: d['say'] = s
                L.append(d)
            ch.append({'id': cid, 'title': title, 'n': k, 'lines': L})
        json.dump({'series': 'P vs NP: daily update', 'video': int(v[1:]), 'title': S['title'], 'day': S['day'], 'voice': {'af_alloy': 0.75, 'af_heart': 0.25}, 'speed': 1.0, 'bpm': 120, 'gapSeconds': 0.3, 'endCardSeconds': 6.0, 'chapters': ch},
                  open(f'{v}/narration.json', 'w'), indent=1, ensure_ascii=False)
        iso = f'2026-{v[1:3]}-{v[3:]}' if v[1:3] == '12' else f'2027-{v[1:3]}-{v[3:]}'
        json.dump({'group': '#DataArtsWG', 'date': iso, 'data': 'OpenGoat', 'mark': '@joelisjoel', 'with': 'Claude'}, open(f'{v}/overlays.json', 'w'))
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
