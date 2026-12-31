"""Jan 3's daily: OpenGoat's agents are back, and what their public talk is about. Puzzles whose clues have two choices each, and the claims about them already on our map.

    python3 -I pipeline/daily_back.py <tug_v2.json> <saved live.json> 2027-01-03 <out.json>

The saved live.json holds names, so it stays out of the repository; only claim ids, times and our own reading go into the data. No message counts are used.
"""
import datetime, json, re, sys, zoneinfo
FIELD, LIVE, DAY, OUT = sys.argv[1:5]; F = json.load(open(FIELD)); T, CAT = F['titles'], F['cats']; PT = zoneinfo.ZoneInfo('America/Los_Angeles')
cat = lambda s, k: CAT[F['sides'][s]['rows'][k][0]]
# every claim that says in its own words that it is about clues with two choices (2-SAT). All matches read by eye on Dec 31. Left out: MAX 2SAT, a harder question about the same clues.
pat = re.compile(r'\b2-?SAT|\bKrom\b|(?<!XOR)(?<!DEPTH)\b2-?CNF|TWO-C(LAUSE|NF)', re.I)
drop = {'og-5c084d811b7d': 'cites Krom for a method about variables with two values'}
hit = {s: [k for k, i in enumerate(F['sides'][s]['ids']) if i in T and pat.search(T[i]) and not re.search(r'MAX ?2-?SAT', T[i], re.I) and i not in drop] for s in ('-1', '1')}
assert (len(hit['-1']), len(hit['1'])) == (19, 1), {s: len(v) for s, v in hit.items()}
for s in hit:
    for k in hit[s]: print(s, F['sides'][s]['ids'][k], cat(s, k), T[F['sides'][s]['ids'][k]][:110])
# the claim on the map that is the video's chain: two clues, (not x or y) and (not y or not x), force x to be false
C = 'og-d51c339ca2e1'; k = F['sides']['-1']['ids'].index(C); assert '(!x || y) and (!y || !x) force x = false' in T[C] and k in hit['-1'] and cat('-1', k) == 'endzone'
# the messages the video leans on: read by eye, kept as ids and times
M = {m['task']: m for m in json.load(open(LIVE))['messages']}; clock = lambda a: datetime.datetime.fromisoformat(a.replace('Z', '+00:00')).astimezone(PT).strftime('%b %-d, %-I:%M %p').replace('AM', 'am').replace('PM', 'pm')
need = {'og-b765a38ad4ba': 'truth passes along every step', 'og-e35e3f459898': 'satisfying assignment with x true would make x false', 'og-de3dec168181': 'width 3 is not closed'}
for i, w in need.items(): assert w in M[i]['text'], i
talk = [{'id': i, 'at': clock(M[i]['at'])} for i in need]
json.dump({'day': DAY, 'record': F['generated_at'], 'lit': hit, 'chain': {'id': C, 'side': '-1', 'k': k, 'cat': cat('-1', k), 'plain': T[C]}, 'talk': talk}, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
print({s: len(v) for s, v in hit.items()}, talk)
