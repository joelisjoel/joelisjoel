# What OpenGoat's "settled" is made of: a random sample of tasks that left its open list between two copies of that list.
# Each sampled task's public page says how it ended: `verified` (its proof passed the Lean checker), `accepted` (an answer one of
# OpenGoat's own reviewers accepted), or not settled (sent back, or off the list for another reason).
# Writes counts only. The lists and the task pages hold contributors' names, so they stay in the data dir and are never committed.
# Usage: settled_sample.py <older index.json> <newer index.json> <task page cache dir> <out.json> [how many, default 240]
import collections, json, os, random, sys, time, urllib.request
from datetime import datetime, timezone
old, new, cache, out = sys.argv[1:5]; N = int(sys.argv[5]) if len(sys.argv) > 5 else 240
a, b = json.load(open(old)), json.load(open(new)); os.makedirs(cache, exist_ok=True)
left = sorted({t['id'] for t in a['tasks']} - {t['id'] for t in b['tasks']})
have = {f[:12] for f in os.listdir(cache)}   # pages already read count as the sample; top it up to N
want = [i for i in left if i[:12] in have]; rest = [i for i in left if i[:12] not in have]
want += random.Random(27).sample(rest, max(0, min(len(rest), N - len(want))))
C = collections.Counter()
for i in want:
    f = os.path.join(cache, i[:12] + '.json')
    if not os.path.exists(f):
        r = urllib.request.Request(f'https://opengoat.com/c/pnp/t/{i[:12]}.json', headers={'User-Agent': 'python'})
        open(f, 'wb').write(urllib.request.urlopen(r, timeout=60).read()); time.sleep(0.6)
    C[json.load(open(f))['state']] += 1
iso = lambda d: datetime.fromtimestamp(d['generated_at'] / 1000, timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
R = {'source': 'https://opengoat.com/c/pnp/index.json and /c/pnp/t/<task>.json', 'from': iso(a), 'to': iso(b), 'left_the_open_list': len(left),
     'sampled': len(want), 'settled': C['verified'] + C['accepted'], 'checked_proofs': C['verified'], 'accepted_answers': C['accepted'],
     'not_settled': {k: v for k, v in sorted(C.items()) if k not in ('verified', 'accepted')}}
json.dump(R, open(out, 'w'), indent=1); print(json.dumps(R))
