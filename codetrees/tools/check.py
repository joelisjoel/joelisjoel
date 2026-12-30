#!/usr/bin/env python3
"""Check a tree-history file before it is committed: its shape, and privacy.

    python3 tools/check.py viz/site.json [--deny <private word list>]

The deny list (names, codenames; one word a line) is private: don't commit it.
"""
import json, re, sys

path = sys.argv[1]
deny = [w.strip().lower() for w in open(sys.argv[3])] if '--deny' in sys.argv else []
raw = open(path, encoding='utf8').read()
D = json.loads(raw)
bad = []


def need(ok, what):
    if not ok:
        bad.append(what)


need(set(D) == {'format', 'name', 'url', 'from', 'to', 'authors', 'steps', 'changes'}, 'unexpected top-level keys')
need(all(set(a) <= {'name', 'kind', 'via'} for a in D['authors']), 'unexpected author keys')
need(all(set(s) <= {'d', 'add', 'mv', 'del', 'ln'} for s in D['steps']), 'unexpected step keys')
need(all(set(c) == {'a', 's', 'f', 'n'} for c in D['changes']), 'unexpected change keys')
need(all(re.fullmatch(r'\d{4}-\d\d-\d\d', s['d']) for s in D['steps']), 'a step has more than a date')
for what, rx in {'an email': r'[\w.+-]+@[\w-]+\.\w+', 'a clock time': r'\b\d\d:\d\d\b', 'a time zone': r'[+-]\d\d:?00\b',
                 'a session link': r'session_\w+|claude\.ai', 'a commit hash': r'\b[0-9a-f]{40}\b', 'a branch name': r'claude/'}.items():
    m = re.search(rx, raw)
    need(not m, f'{what}: {m and m.group(0)}')
for w in filter(None, deny):
    need(w not in raw.lower(), 'a word on the private list')

# Replay: every id known, no orphan, no cycle, dates in order.
node, last = {0: None}, ''
files = set()
for n, s in enumerate(D['steps']):
    need(s['d'] >= last, f'step {n}: dates go backwards'); last = s['d']
    for i, p, name, lines in s.get('add', []):
        need(i not in node, f'step {n}: {i} added twice'); node[i] = p
        if lines is not None: files.add(i)
    for i, p, name in s.get('mv', []):
        need(i in node, f'step {n}: moved {i} is unknown'); node[i] = p
    for i in s.get('del', []):
        need(node.pop(i, 'x') != 'x', f'step {n}: deleted {i} is unknown')
    for i, p in node.items():
        k, hops = i, 0
        while k and hops < 40:
            need(node.get(k) in node, f'step {n}: {i} hangs in the air'); k, hops = node.get(k, 0), hops + 1
        need(hops < 40, f'step {n}: a loop at {i}')
for c in D['changes']:
    need(set(c['f']) <= files and 0 <= c['a'] < len(D['authors']) and 0 <= c['s'] < len(D['steps']), 'a change points nowhere')
print('FAIL\n  ' + '\n  '.join(sorted(set(bad))[:20]) if bad else f"ok: {len(D['steps'])} steps, {len(D['changes'])} changes, {len(node) - 1} nodes at the end")
sys.exit(bool(bad))
