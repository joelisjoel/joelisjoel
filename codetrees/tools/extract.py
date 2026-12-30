#!/usr/bin/env python3
"""Turn a git repository's history into one small tree-history file.

    python3 tools/extract.py --repo <bare clone> --teams <private json> \
        --name joelisjoel.org --out viz/site.json

What goes out: paths, UTC dates, counts and team labels. Nothing else.
Author names, emails, clock times, time zones, commit messages, branch names,
hashes and session links are read here at most to work out a team label, and
are never written. The lookup from those to labels (--teams) is private: keep
it out of this repository. tools/check.py tests the result.

The format, "tree-history-1":
  authors  [{name, kind: "human"|"agents", via?: index of the human}]
  steps    [{d: "YYYY-MM-DD" (UTC),
             add: [[id, parent, name, lines]]   lines is null for a directory, -1 for a binary file
             mv:  [[id, parent, name]]           moved or renamed: the id stays
             del: [id], ln: [[id, lines]]}]
  changes  [{a: author, s: step, f: [file ids], n: files touched}]
A step is one commit on the main line. A change is one commit that isn't a
merge, dated by the step that brought it to the main line. Node 0 is the root.
"""
import argparse, difflib, json, os, re, subprocess, sys
from collections import Counter, defaultdict

ap = argparse.ArgumentParser()
for a in ('repo', 'teams', 'name', 'out'):
    ap.add_argument('--' + a, required=True)
ap.add_argument('--url', default='')
A = ap.parse_args()
ENV = dict(os.environ, TZ='UTC')
TEAMS = json.load(open(A.teams))   # {human, human_logins, sessions, branches, prs, other}
TEXT = set('.html .js .mjs .cjs .ts .css .md .json .jsonl .yml .yaml .txt .py .sh .svg .xml .csv .srt .vtt .lean'.split())
NULL = '0' * 40


def git(*a):
    return subprocess.run(['git', '-C', A.repo, *a], check=True, capture_output=True, env=ENV).stdout


def raw_diff(old, new):
    """[(status, path, old oid, new oid)]; renames are worked out below."""
    base = ['diff-tree', '-r', '-z', '--raw', '--no-renames', '--no-abbrev', '--no-commit-id']
    out = git(*base, *([old, new] if old else ['--root', new])).decode().split('\0')
    rows = []
    for meta, path in zip(out[0::2], out[1::2]):
        _, _, o, n, st = meta.lstrip(':').split(' ')
        rows.append((st[0], path, o, n))
    return rows


_blob = {}
def text(oid, path):
    """A text file's lines, or None for a binary one."""
    if oid not in _blob:
        ext = os.path.splitext(path)[1].lower()
        if ext and ext not in TEXT:
            _blob[oid] = None
        else:
            b = git('cat-file', 'blob', oid)
            _blob[oid] = None if b'\0' in b[:8000] else b.decode('utf8', 'replace').splitlines()
    return _blob[oid]


def nlines(oid, path):
    t = text(oid, path)
    return -1 if t is None else len(t)


def renames(dele, add):
    """{new path: old path}: same content first, then text at least half alike
    under the same file name (git's own 50% rule, kept to one name)."""
    out, by_oid = {}, defaultdict(list)
    for p, o in sorted(dele.items()):
        by_oid[o].append(p)
    for p, n in sorted(add.items()):
        c = by_oid.get(n)
        if c:
            same = [q for q in c if os.path.basename(q) == os.path.basename(p)]
            out[p] = (same or c)[0]
            c.remove(out[p])
    left = set(dele) - set(out.values())
    for p in sorted(set(add) - set(out)):
        best = (0.5, None)
        for q in sorted(left):
            if os.path.basename(q) != os.path.basename(p):
                continue
            x, y = text(dele[q], q), text(add[p], p)
            if x and y and max(len(x), len(y)) < 20000:
                r = 2 * sum((Counter(x) & Counter(y)).values()) / (len(x) + len(y))
                if r >= best[0]:
                    best = (r, q)
        if best[1]:
            out[p] = best[1]
            left.discard(best[1])
    return out


# --- who made each change ---------------------------------------------------
FMT = '%H%x1f%cd%x1f%an%x1f%(trailers:key=Claude-Session,valueonly,separator=%x20)%x1f' \
      '%(trailers:key=Co-Authored-By,valueonly,separator=%x20)%x1f%s%x1f%P'
info = {}
for row in git('log', '--date=format-local:%Y-%m-%d', '--format=' + FMT, 'HEAD').decode().splitlines():
    h, d, an, sess, co, subj, par = row.split('\x1f')
    info[h] = dict(d=d, an=an, sess=re.findall(r'session_\w+', sess), co=co, subj=subj, par=par.split())
unknown = Counter()


def team(c, pr):
    for s in c['sess']:
        if s in TEAMS['sessions']:
            return TEAMS['sessions'][s]
    m = re.search(r'\(#(\d+)\)$', c['subj'])
    pr = m.group(1) if m else pr
    branch = TEAMS['prs'].get(pr or '', '')
    for prefix, label in TEAMS['branches'].items():
        if branch.startswith(prefix):
            return label
    if c['an'] in TEAMS['human_logins'] and not c['co'] and not pr:
        return TEAMS['human']
    unknown[branch or 'no pull request'] += 1
    return TEAMS['other']


# --- replay the main line ---------------------------------------------------
line = git('rev-list', '--first-parent', '--reverse', 'HEAD').decode().split()
ids, files, dirs = 1, {}, {'': 0}          # path -> id
steps, changes, seen, names = [], [], set(), []
prev, day = None, ''
for h in line:
    c = info[h]
    day = max(day, c['d'])                 # the main line only moves forward
    diff = raw_diff(prev, h)
    add = {p: n for s, p, o, n in diff if s == 'A'}
    dele = {p: o for s, p, o, n in diff if s == 'D'}
    ren = renames(dele, add)
    before, dbefore = dict(files), dict(dirs)
    after = {p: i for p, i in files.items() if p not in dele}
    st = dict(d=day, add=[], mv=[], ln=[])
    st['del'] = []
    new_files = {}
    for p in sorted(add):
        if p in ren:
            after[p] = before[ren[p]]
        else:
            after[p] = new_files[p] = ids
            ids += 1
    # Directories: which exist now, and which old one each new one came from.
    need = {''}
    for p in after:
        while '/' in p:
            p = p.rsplit('/', 1)[0]
            need.add(p)
    dafter = {p: i for p, i in dbefore.items() if p in need}
    gone = {p: i for p, i in dbefore.items() if p not in need}
    votes = defaultdict(Counter)
    for new, old in ren.items():           # a file carries its folders' names with it
        a, b = old.split('/')[:-1], new.split('/')[:-1]
        while a and b:
            votes['/'.join(b)]['/'.join(a)] += 1
            a, b = a[:-1], b[:-1]
    for p in sorted(need - set(dbefore), key=lambda q: (q.count('/'), q)):
        pick = next((q for q, _ in votes[p].most_common() if q in gone), None)
        if pick is not None:
            dafter[p] = gone.pop(pick)
        else:
            dafter[p] = ids
            ids += 1
    old_at = {i: p for p, i in {**{k + '/': v for k, v in dbefore.items()}, **before}.items()}
    parent = lambda p: dafter[p.rsplit('/', 1)[0] if '/' in p else '']
    pold = lambda p: dbefore[p.rsplit('/', 1)[0] if '/' in p else '']
    base = lambda p: p.rsplit('/', 1)[-1]
    size = {p: n for s, p, o, n in diff if s != 'D'}
    for p in sorted(dafter, key=lambda q: (q.count('/'), q)):
        if p == '':
            continue
        i = dafter[p]
        if i not in old_at:
            st['add'].append([i, parent(p), base(p), None])
        else:
            q = old_at[i].rstrip('/')
            if (pold(q), base(q)) != (parent(p), base(p)):
                st['mv'].append([i, parent(p), base(p)])
    for p in sorted(after):
        i = after[p]
        if p in new_files:
            st['add'].append([i, parent(p), base(p), nlines(size[p], p)])
            continue
        q = old_at[i]
        if (pold(q), base(q)) != (parent(p), base(p)):
            st['mv'].append([i, parent(p), base(p)])
        if p in size:
            st['ln'].append([i, nlines(size[p], p)])
    live = set(after.values()) | set(dafter.values())
    st['del'] = sorted(i for i in [*before.values(), *dbefore.values()] if i not in live)
    files, dirs = after, dafter
    # The changes this step brought to the main line.
    m = re.match(r'Merge pull request #(\d+)', c['subj'])
    pr = m.group(1) if m else None
    fresh = git('rev-list', '--reverse', '--topo-order', h, *(['^' + prev] if prev else [])).decode().split()
    for k in fresh:
        if k in seen or len(info[k]['par']) > 1:
            continue
        seen.add(k)
        who = team(info[k], pr)
        if who not in names:
            names.append(who)
        paths = [p for _, p, _, _ in raw_diff(info[k]['par'][0] if info[k]['par'] else None, k)]
        hit = {files.get(p, before.get(p)) for p in paths} - {None}
        changes.append(dict(a=who, s=len(steps), f=sorted(hit), n=len(paths)))
    steps.append({k: v for k, v in st.items() if v})
    prev = h

# --- check the replay against git, then write -------------------------------
now = set(git('ls-tree', '-r', '-z', '--name-only', 'HEAD').decode().split('\0')) - {''}
assert now == set(files), 'the replayed tree is not the real tree'
assert len(changes) == sum(len(i['par']) < 2 for i in info.values()), 'a change went missing'
human = TEAMS['human']
order = [human] + sorted((n for n in names if n != human), key=lambda n: (n == TEAMS['other'], -sum(c['a'] == n for c in changes)))
authors = [dict(name=n, kind='human' if n == human else 'agents', **({} if n == human else {'via': 0})) for n in order]
for c in changes:
    c['a'] = order.index(c['a'])
doc = dict(format='tree-history-1', name=A.name, url=A.url, from_=steps[0]['d'], to=steps[-1]['d'],
           authors=authors, steps=steps, changes=changes)
doc = {k.rstrip('_'): v for k, v in doc.items()}
os.makedirs(os.path.dirname(A.out) or '.', exist_ok=True)
with open(A.out, 'w') as f:
    json.dump(doc, f, separators=(',', ':'), ensure_ascii=False)
print(f"{len(files)} files, {len(dirs) - 1} directories, {len(steps)} steps, {len(changes)} changes, "
      f"{sum(len(s.get('mv', [])) for s in steps)} moves, {os.path.getsize(A.out) // 1024} KB")
for n in order:
    print(f"  {sum(order[c['a']] == n for c in changes):4d}  {n}")
if unknown:
    print('no team found for:', dict(unknown), file=sys.stderr)
