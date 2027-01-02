# Was the rush of Dec 27 to 29 new work? A random sample of the answers OpenGoat accepted in it, each with the date the accepted answer itself was written
# (its task page names the finding, and the page's thread dates it). Proofs and refutations name their own moment in the log: see RESEARCH.md F9.19.
# The pages hold contributors' names: only counts are written.
# Usage: rush_sample.py snapshots/settled_log.csv <out.json> [how many, default 400]
import csv, json, random, re, sys, time, urllib.request
from math import sqrt
log, out = sys.argv[1:3]; N = int(sys.argv[3]) if len(sys.argv) > 3 else 400; START, PAUSE = 1798358400, 1798542000
A = [r for r in csv.DictReader(open(log)) if r['how'] == 'answer' and r['side'] in ('eq', 'ne') and int(r['at']) < PAUSE]
S = random.Random(1227).sample(sorted(A, key=lambda r: r['task']), N); D = []; lost = 0
for r in S:
    with urllib.request.urlopen(urllib.request.Request(f"https://data.pequalnp.com/c/pnp/t/{r['task']}.json", headers={'User-Agent': 'python'}), timeout=90) as f: d = json.load(f)
    t = d.get('thread') or []; t = t if isinstance(t, list) else [t]; named = set(re.findall(r'\b[0-9a-f]{12}\b', (d.get('concluded') or {}).get('line') or '')); time.sleep(.4)   # one line can accept several findings
    at = max((x['at'] / 1000 for x in t if x.get('id', '')[:12] in named), default=None)
    if at is None: lost += 1
    else: D.append((r['side'], at, int(r['at'])))
def part(s=None):
    X = [d for d in D if s in (None, d[0])]; p = sum(a < START for _, a, _ in X) / len(X); h = sorted((b - a) / 3600 for _, a, b in X)
    return {'sampled': len(X), 'written_before_dec_27': sum(a < START for _, a, _ in X), 'percent': round(100 * p), 'plus_or_minus': round(196 * sqrt(p * (1 - p) / len(X)), 1), 'median_hours_to_acceptance': round(h[len(h) // 2])}
R = {'answers_accepted_dec_27_to_29': len(A), 'no_date_found': lost, 'both': part(), 'equal': part('eq'), 'not_equal': part('ne')}
json.dump(R, open(out, 'w'), indent=1); print(json.dumps(R, indent=1))
