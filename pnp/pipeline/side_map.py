# Our own side map: every task OpenGoat added, and every result it recorded, with its moment and its side, from OpenGoat's public event log.
# OpenGoat's own map file stopped on Dec 13, 2026. The log goes on: each new task names its parent, and climbing parents ends at a side's root.
# Checked Dec 28: for 60 lemmas picked at random from OpenGoat's last map (30 a side), the climb gives the side the map gives, 60 of 60.
# Usage: side_map.py read <work folder> [<first log number> [<end log number>]]    reads the log into <work folder>/log.csv; safe to stop and run again
# One request at a time, with a pause. Kept: log number, UTC second, type, first 12 characters of the task's id, its parent, and what the
# result was, and a fingerprint of the wording (`shape`). Names, texts and authors in the log are never written anywhere.
import gzip, hashlib, json, os, re, sys, time, urllib.error, urllib.request
API = 'https://opengoat.com/c/pnp/'
def get(path):
    for wait in (3, 10, 30, 60, 120, None):
        try:
            with urllib.request.urlopen(urllib.request.Request(API + path, headers={'User-Agent': 'python', 'Accept-Encoding': 'gzip'}), timeout=120) as r:
                raw = r.read(); d = json.loads(gzip.decompress(raw) if r.headers.get('Content-Encoding') == 'gzip' else raw)
            time.sleep(.25); return d
        except urllib.error.HTTPError as e:
            if e.code == 404: return None
            err = e
        except Exception as e: err = e
        print(f'waiting {wait} s: {path}: {err}', flush=True)
        if wait is None: sys.exit(f'STOP: {path}: {err}')
        time.sleep(wait)
def shape(ask):   # a fingerprint of a task's wording with every number and task id left out: tasks that share one are the same sentence with other numbers
    t = ask if isinstance(ask, str) else next((ask[k] for k in ('text', 'statement', 'title') if isinstance((ask or {}).get(k), str)), '') or next((v for v in (ask or {}).values() if isinstance(v, str)), '')
    t = re.sub(r'\d+', '#', re.sub(r'og-[0-9a-f]{12}|\b[0-9a-f]{12,64}\b', '@', t.lower())); return hashlib.sha1(' '.join(t.split()).encode()).hexdigest()[:10] if t.strip() else ''
def read(W, first, end):
    os.makedirs(W, exist_ok=True); f, c = os.path.join(W, 'log.csv'), os.path.join(W, 'cursor.json')
    at = json.load(open(c))['log'] if os.path.exists(c) else first
    end = end or get('home.json')['n']; o = open(f, 'a'); n = 0; t0 = time.time()
    if not o.tell(): o.write('log,at,type,task,parent,what,shape\n')
    while at < end:
        p = get(f'events.json?after={at}')
        if not p or not p['events']: break
        for e in p['events']:
            b = e.get('body') if isinstance(e.get('body'), dict) else {}; k = e['type']; t = (e.get('task') or '')[:12]
            if k in ('added', 'linked'): what, up = b.get('kind') or '', (b.get('parent') or '')[:12]
            elif k == 'recorded': what, up = b.get('result') or '', ''
            elif k == 'concluded': what, up = b.get('as') or '', ''
            elif k in ('imported', 'disposed', 'corrected'): what, up = str(b.get('kind') or b.get('as') or b.get('state') or '')[:20], (b.get('parent') or '')[:12]
            else: continue
            o.write(f"{e['n']},{e['at'] // 1000},{k},{t},{up},{str(what).replace(',', ' ')},{shape(b.get('ask')) if k == 'added' else ''}\n")
        at = p.get('next') or max(e['n'] for e in p['events']); n += 1
        if n % 10 == 0:
            o.flush(); json.dump({'log': at}, open(c, 'w'))
            if n % 200 == 0: print(f"{n} pages, log {at:,} of {end:,}, {time.strftime('%b %d %H:%M', time.gmtime(p['events'][-1]['at'] / 1000))} UTC, {time.time() - t0:.0f} s", flush=True)
    o.close(); json.dump({'log': at}, open(c, 'w')); print(f'READ to log {at:,}, {n} pages, {time.time() - t0:.0f} s')
ROOT = {'df79a3421d3e': 'eq', '2e45c5225a30': 'ne', '14ec92de881b': 'truth'}
def load(W):
    rows = [l.rstrip('\n').split(',') for l in open(os.path.join(W, 'log.csv'))][1:]
    return [(int(a), int(b), k, t, u, w, s) for a, b, k, t, u, w, s in rows]
def seeds(W, last_map):
    """What says a task's side or parent before the log is climbed: OpenGoat's last map (lemma -> side), the three sides' own boards
    and the tree on its home page (task -> parent). Kept in <W>/parents.json with every task page we had to ask for."""
    f = os.path.join(W, 'parents.json'); P = json.load(open(f)) if os.path.exists(f) else {}
    side = {}
    for p in json.load(open(last_map))['programs']:
        k = ROOT.get(p['id'].replace('og-', '')[:12])
        for i in p['ids']: side[i.replace('og-', '')[:12]] = k or 'other'
    if '_boards' not in P:
        h = get('home.json')
        for t in h['tree']: P[t['id'][:12]] = (t.get('parent') or '')[:12]
        for t in h['tree']:
            if t['id'][:12] in ROOT:
                for r in get(f"board/{t['id']}.json")['rows']: P.setdefault(r['id'][:12], (r.get('parent') or '')[:12])
        P['_boards'] = h['n']; json.dump(P, open(f, 'w'))
    return P, side, f
def climb(t, P, side):   # a side, or the task whose parent we don't know yet
    seen = 0
    while seen < 500:
        if t in ROOT: return ROOT[t], None
        if t in side: return side[t], None
        if t not in P: return None, t
        if not P[t]: return 'other', None
        t = P[t]; seen += 1
    return 'other', None
def sides(W, last_map, ask=0):
    """Every added task's side. `ask`: how many task pages to ask OpenGoat for, for parents the log we read doesn't hold."""
    R = load(W); P, side, f = seeds(W, last_map)
    for _, _, k, t, u, *_ in R:
        if k in ('added', 'linked') and u: P.setdefault(t, u)
    T = {t for _, _, k, t, *_ in R if k == 'added'}; asked = 0
    while True:
        S = {t: climb(t, P, side) for t in T}; import collections
        need = collections.Counter(x for a, x in S.values() if x)
        if not need or asked >= ask: break
        for x, _ in need.most_common(ask - asked):
            d = get(f't/{x}.json'); P[x] = ((d or {}).get('parent') or '')[:12]; asked += 1
            if asked % 100 == 0: json.dump(P, open(f, 'w')); print(f'{asked} pages asked', flush=True)
    json.dump(P, open(f, 'w'))
    return R, {t: a for t, (a, x) in S.items() if a}, P, side, need
if __name__ == '__main__':
    if sys.argv[1] == 'read': read(sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 0, int(sys.argv[4]) if len(sys.argv) > 4 else 0)
    if sys.argv[1] == 'sides':   # sides <W> <last map.json> [pages to ask]
        import collections
        R, S, P, side, need = sides(sys.argv[2], sys.argv[3], int(sys.argv[4]) if len(sys.argv) > 4 else 0)
        n = len({t for _, _, k, t, *_ in R if k == 'added'}); print(f'{n:,} tasks added, side known for {len(S):,}:', dict(collections.Counter(S.values())))
        print(f'{sum(need.values()):,} wait on {len(need):,} parents we have not seen')
