"""data/two.json for the two-minute video (v7): OpenGoat's record on the day the video was made, and Gasarch's 2019 poll as
written in ../tour/RESEARCH.md. Run from pnp/tourvid; run it again only together with a new voice and render."""
import json, re
T = json.load(open('../tour/data/tour.json')); A = json.load(open('data/answer.json'))
assert A['copies'][-1] == {'at': T['generated_at'], 'flag': False}, 'the breakthrough check and the record are from different copies'
n, ne, eq = map(int, re.search(r'\| 2019 \(asked 2018\) \| (\d+) \| (\d+) \(88%\) \| (\d+) ', open('../tour/RESEARCH.md').read()).groups())
assert ne + eq == n and round(100 * ne / n) == 88
json.dump({'at': T['generated_at'], 'record': T['record'], 'breakthrough': False, 'poll': {'n': n, 'ne': ne, 'eq': eq}}, open('data/two.json', 'w'))
print(open('data/two.json').read())
