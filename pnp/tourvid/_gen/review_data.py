# data/review.json: the few numbers the review video (v8) needs that tour.json doesn't hold. Counts come from the saved
# snapshots of OpenGoat's counters; the NOT-gate figures are worked out from the checked statement (RESEARCH.md F7.4, F7.6).
import json, math, os
P = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
def counts(stamp):
    d = json.load(open(f'{P}/snapshots/{stamp}Z.json')); c = d.get('counters') or d.get('stats') or d
    pick = lambda *ks: next(c[k] for k in ks if k in c)
    return {'at': stamp, 'moved': (c.get('last_checked_at') or d.get('generated_at'))[:16],   # when the count last moved
             'lemmas': pick('lemmas', 'total', 'rows'), 'checked': pick('checked', 'proved', 'verified'), 'refuted': pick('refuted', 'dead')}
a, b = counts('2026-12-09T0047'), counts('2026-12-27T0651')
t = json.load(open(f'{P}/tour/data/tour.json'))['record']
assert (b['lemmas'], b['checked'], b['refuted']) == (t['lemmas'], t['checked'], t['refuted']), 'tour.json is on another record'
# the floor allows 22 * floor(log2 v / 20) NOT gates; the limit stops mattering at about log2 of the number of inputs, v(v-1)/2
lim = lambda lv: 22 * (lv // 20) / (2 * lv - 1)          # lv = log2 v
share = 22 / 20 / 2                                      # as v grows
assert abs(lim(20000) - share) < 0.001
json.dump({'then': a, 'now': b, 'times': round(b['lemmas'] / a['lemmas'], 2), 'not_share': share}, open(f'{P}/tourvid/data/review.json', 'w'), indent=1)
print(json.load(open(f'{P}/tourvid/data/review.json')))
