"""Is OpenGoat's map file keeping up with its record?
The map (head.json files.map, and one file per program) says which side each step is on and what it rests on. The
record's totals and credits can move on without it: from Dec 13, 2026 the file stood still while the totals grew by
thousands a day. So never read "the map hasn't changed" as "nothing happened". Outside contributors' credited steps
carry dates, which makes the test: of the steps credited since the map's last change, how many are on it?"""
import json, os
from datetime import datetime, timezone

def iso(t): return datetime.fromtimestamp(t, timezone.utc).isoformat()[:19] + 'Z'
def ts(s): return datetime.fromisoformat(s.replace('Z', '+00:00')).timestamp()

def map_state(D):
    J = lambda *p: json.load(open(os.path.join(D, *p)))
    head, m = J('head.json'), J('map.json'); on = {u for p in m['programs'] for u in p['ids']}; newest = 0
    for p in m['programs']:
        if p['title'].split(':')[0].strip() in ('Equal', 'Not equal'):
            newest = max(newest, max(n[4] for n in J('prog', p['id'] + '.json')['nodes']))
    at = {}   # step -> when it was credited (ids and dates only; no names leave this function)
    for c in J('contributors.json')['contributors']:
        for l in c['lemmas']:
            if l['id'].startswith('og-'): at[l['id']] = min(l['at'], at.get(l['id'], l['at']))
    since = [u for u, t in at.items() if ts(t) > newest]; missing = sum(u not in on for u in since)
    gen = ts(head['generated_at'])
    # stale: a day behind the record, and most of what was credited since isn't on it
    stale = gen - newest > 86400 and len(since) >= 200 and missing > len(since) / 2
    return {'changed_at': iso(newest), 'stale': stale, 'credited_since': len(since), 'missing': missing,
            'before': len(at) - len(since), 'before_missing': sum(u not in on for u in at) - missing,
            'pull_at': iso(newest) if stale else iso(gen)}

if __name__ == '__main__':
    import sys; print(json.dumps(map_state(sys.argv[1]), indent=1))
