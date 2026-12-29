"""Which claims on the tug of war page (the record of Dec 12) sit under lines that follow one idea, such as Williams' method.

    python3 pipeline/tug_ideas.py <saved record folder> <tour json it may write> <page's tug_v2.json> <out.json>

Runs the first part of pipeline/build_tour_data.py unchanged, so an idea means the same thing here as in the tour (CHAMPS, a reading of
each line's own title), then keeps the claims that the page's field holds, by their place in it. build_tug_people.py reads the result.
"""
import contextlib, io, json, os, sys
page, out = sys.argv[3], sys.argv[4]
path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'build_tour_data.py')
sys.argv = ['build_tour_data.py'] + sys.argv[1:3]
src = open(path, encoding='utf-8').read(); ns = {'__name__': 'x', '__file__': path}
with contextlib.redirect_stdout(io.StringIO()): exec(compile(src[:src.index("res['record_last_change']")], path, 'exec'), ns)
A, ideas = json.load(open(page)), {}
for s, k in (('-1', 'eq'), ('1', 'ne')):
    at, K = {i: n for n, i in enumerate(A['sides'][s]['ids'])}, ns['KEEP'][k]
    for key, claims in K['champ'].items(): ideas[key] = sorted(at[K['ids'][j]] for j in claims if K['ids'][j] in at)
json.dump(ideas, open(out, 'w')); print({k: len(v) for k, v in ideas.items()})
