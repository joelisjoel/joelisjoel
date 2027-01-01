"""Chapter 2's ladder counted again, over every statement the tug of war page shows, without the matches that are about something else.

    python3 -I pipeline/rungs_read.py <page's tug_v2.json> tourvid/data/field_1212.json tourvid/data/rungs_1212b.json

- The patterns are `tug_rungs.py`'s. The statements are the bulk record's plus the ones read from the claims' own pages (tour/said_1212.json).
- Every match was read by eye on Dec 31 (circuits without NOT gates on Dec 30). tour/rungs_off_1212.json lists what is left out, each with its reason.
- Counts stay "at least": some statements can't be read, and each is cut at 180 characters.
"""
import json, os, subprocess, sys, tempfile
here = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); J = lambda *p: json.load(open(os.path.join(here, *p), encoding='utf-8'))
A, F = json.load(open(sys.argv[1])), json.load(open(sys.argv[2])); SAID, OFF = J('tour', 'said_1212.json'), J('tour', 'rungs_off_1212.json'); ids = A['sides']['1']['ids']; rows = F['sides']['1']['rows']
assert not set(SAID) & set(A['titles'])
with tempfile.TemporaryDirectory() as tmp:
    t, o = (os.path.join(tmp, f) for f in ('tug.json', 'out.json')); json.dump({**A, 'titles': {**A['titles'], **SAID}}, open(t, 'w'))
    subprocess.run([sys.executable, '-I', os.path.join(here, 'pipeline', 'tug_rungs.py'), t, sys.argv[2], o], check=True, stdout=subprocess.DEVNULL); R = json.load(open(o))
live = lambda j: F['cats'][rows[j][0]] == 'field' or F['cats'][rows[j][0]] in ('endzone', 'stands') and rows[j][2] > 0   # tug_rungs.py's rule: open, or a result with an open claim above it
for G in (R['rungs'], R['barriers']):
    for k, v in G.items():
        off = [j for j in v['at'] if any(ids[j].startswith(p) for p in OFF.get(k, {}))]; assert len(off) == len(OFF.get(k, {})), k
        v['at'] = [j for j in v['at'] if j not in off]; v['n'] = len(v['at']); v['play'] = sum(map(live, v['at'])); print(k.ljust(15), v['n'], 'in play', v['play'], 'left out', len(off))
two = [j for a in R['barriers'] for b in R['barriers'] if a < b for j in set(R['barriers'][a]['at']) & set(R['barriers'][b]['at'])]; print('read', R['read'], 'of', R['of'], '; on two barriers:', len(two))
json.dump(R, open(sys.argv[3], 'w'), separators=(',', ':'))
