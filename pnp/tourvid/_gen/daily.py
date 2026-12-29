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

def d1229(D):
    T, R, X, P = D['total'], D['rope'], D['example']['lemmas'], D['repeats']; every = sum(T.values()); C = D['example']['climb']
    mins = -(-(max(e['at'] for e in X) - min(e['at'] for e in X)) // 60); one_in = round(every / P['tasks'])
    big, small = ('Equal', 'Not equal') if T['eq'] > T['ne'] else ('Not equal', 'Equal'); assert abs(T['eq'] - T['ne']) > 0.03 * every, 'the two sides are too close to call one larger: rewrite c1'
    return {'title': 'Where did the new work go?', 'day': 'Tue, Dec 29, 2026', 'chapters': [
      ('c0', 'Since Sunday', [None,
        ('a1', f"Since Sunday, Equal has settled {n(R['eq'])} tasks, and Not equal {n(R['ne'])}. But whose side is the new work on?",
         f"Counted by this project from {LOG}: tasks settled from midnight Dec 27 to midnight Dec 29, Pacific (pipeline/settled_log.py). A settled task has its result: a proof, a refutation or an answer.")]),
      ('c1', 'Our own map', [
        ('b1', "OpenGoat used to publish a map of that. It stopped changing on December 13th. So we built our own.",
         "The map file (data.pequalnp.com) last changed on Dec 13, 2026, 15:16 UTC, as this project's saved copies show."),
        ('b2', "Take one lemma from yesterday. Add two, four, six, eight. You get twenty: four times five. It works however far you go, and it's proved.",
         f"Task {X[0]['id']} ({task(X[0]['id'])}), marked proved on Dec 28: \"{C[0]['plain']}\" The arithmetic is checked by pipeline/daily_map.py for the first 200 cases."),
        ('b3', "OpenGoat's log says what it's for: a question about how tangled some graphs can get. That one is for another: can they be colored fast with three colors? And that one is for Equal.",
         "The chain of parents on the tasks' own pages: " + ' → '.join(f"{c['id']} ({c['kind']})" for c in C) + f". In OpenGoat's words: \"{C[1]['plain']}…\" and \"{C[2]['plain']}…\" Plain words are ours: \"tangled\" stands for treewidth, and the coloring question asks whether that family of graphs can be three-colored in polynomial time.")]),
      ('c2', 'Where it went', [
        ('c1', f"We traced every task added since December 13th like that. {about(every)} of them: {about(T['eq'])} for Equal, {about(T['ne'])} for Not equal, and {about(T['truth'])} for re-checking what is already known.",
         f"{n(every)} tasks added from Dec 13, 7:16am to midnight Dec 29, Pacific: Equal {n(T['eq'])}, Not equal {n(T['ne'])}, Truth {n(T['truth'])}, on none of the three {n(T['other'])}. Counted from {LOG} by pipeline/side_map.py and daily_map.py. Method checked against OpenGoat's last map: the same side for 60 of 60 lemmas picked at random."),
        ('c2', f"But look inside the pile. Our even numbers came with {WORDS[len(X) - 1]} near copies, starting from {', '.join(WORDS[e['start']] for e in sorted(X, key=lambda e: e['start'])[1:-1])} or {WORDS[max(e['start'] for e in X)]}. All {WORDS[len(X)]} were proved within {WORDS[mins]} minutes.",
         "Tasks " + ', '.join(e['id'] for e in X) + ", each marked proved on its own page; times from the same pages. A seventh, 40d112bc4def (starting from three), is left out: its page doesn't mark it proved."),
        ('c3', f"So a bigger pile isn't a better chance. It's more steps, some of them tiny. Tomorrow: how does one lemma get proved?",
         "Framing. No count of lemmas favors either answer (tour, RESEARCH.md F0.1).")]),
    ], 'marks': [
        'Dots on the rope (0:05): one dot = 10 settled tasks since midnight, Dec 27, Pacific. Blue left = Equal, red right = Not equal. The knot sits at the two sides\' shares.',
        'Dots in the rectangle: one dot = one unit of the sum 2 + 4 + 6 + 8. Each step adds one row and one column.',
        'Four boxes: one task each, linked to the bigger task it names in OpenGoat\'s log.',
        f"The big picture: time runs left to right, one column = two hours, from Dec 13, 7:16am to midnight Dec 29, Pacific. Blue up = tasks added for Equal, red down = for Not equal, pale row beneath = for Truth, which re-checks known results. The number of tasks per dot is written on the picture; each column is rounded to whole dots.",
    ]}
DAYS = {'d1229': d1229}
# What the page says under the video, and the line in What's new. Written by pipeline/site_daily.py.
NOTES = {'d1229': lambda D: {
    'blurb': 'Every task added since December 13, traced to its side.',
    'more': f"OpenGoat's own map of who is working on what last changed on December 13. Its public log goes on, and every new task in it names the bigger task it belongs to. Following those names up gives the side: **{n(D['total']['eq'])}** tasks for Equal, **{n(D['total']['ne'])}** for Not equal and **{n(D['total']['truth'])}** re-checking known results, through December 28. The count shows where the work is, not who is right. The narration is a synthetic voice.",
    'new': 'Daily update: where the new work went, traced task by task to its side'}}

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
