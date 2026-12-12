# Make the game page for joelisjoel.org/pnp/ (until Dec 8; frozen since as Tug 1, /projects/pnp/tug1/, edited in place, so
# do not re-run it there): a full HTML document with only the site's own files (a CSP that allows
# nothing else; the page uses system fonts), with the data's size for the loading bar, and a trimmed data.json (titles kept for the two sides and what they rest on;
# lemma stories and their plain statements kept).
# Usage: site_game.py <pages/game.html> <game data.json> <out dir>
import json, os, re, sys
page, data, out = sys.argv[1:4]
os.makedirs(out, exist_ok=True)
html = open(page, encoding='utf-8').read()
html = re.sub(r'<link rel="(preconnect|stylesheet)"[^>]*fonts\.(googleapis|gstatic)\.com[^>]*>\n?', '', html)
html = html.replace('<meta name="claude:viewport-fit-sides" content="cover">\n', '')
# the breadcrumb is in the page (joelisjoel / Projects / PequalsNP Lemma Visualizer); on the site its links go root-relative
assert 'class="crumbs vz-crumbs"' in html, 'breadcrumb missing: the page header changed'
html = html.replace('href="https://joelisjoel.org/', 'href="/')
title = re.search(r'<title>(.*?)</title>', html).group(1)
html = re.sub(r'<title>.*?</title>\n?', '', html, count=1)
# only the site's own files load (the viz style: no third-party requests); the page's script and styles are inline
CSP = ("default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; "
       "connect-src 'self'; base-uri 'none'; form-action 'none'")
head = lambda size: ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
        f'<meta http-equiv="Content-Security-Policy" content="{CSP}">\n'
        f'<title>{title} · Joel is Joel</title>\n'
        '<meta name="description" content="An AI agent fleet is attacking P vs NP in public, and Lean checks every claim. Its record, sorted by the answer each result supports: proved lemmas at each end, open conjectures between, refuted attempts marked ×, and the question in the middle, leaning toward the side whose plans have climbed further.">\n'
        '<meta name="theme-color" content="#090c0b">\n'
        f'<meta name="pnp:data-bytes" content="{size}">\n'          # the loading bar's size (GitHub Pages compresses data.json)
        '<style>body{margin:0}[hidden]{display:none!important}</style>\n'
        '</head>\n<body>\n')
d = json.load(open(data))
keys = [p['key'] for p in d['programs']]
aim = {p['key']: p['aims_at'] for p in d['programs']}
plan = {i for p in d['programs'] for i in [*p.get('chain', []), p.get('hard'), p.get('target')] if i}
# keep titles for the two sides, the plan, and neutral lemmas a side rests on (the page moves those onto that side)
rows = d['rows']; P_ = d['programs']
idOf = lambda i: P_[rows[i][0]]['ids'][rows[i][1] - 1] if P_[rows[i][0]].get('v2') else f"L-{keys[rows[i][0]]}-{rows[i][1]:03d}"
progOf = {idOf(i): keys[r[0]] for i, r in enumerate(rows)}
deps = {}
for a, b in d.get('edges', []): deps.setdefault(a, []).append(b)          # [a, b]: a rests on b
stack = [b for a, b in d.get('edges', []) if aim[keys[rows[a][0]]] != 'neutral']; seen = set()
while stack:
    x = stack.pop()
    if x not in seen: seen.add(x); stack.extend(deps.get(x, []))
used = {idOf(x) for x in seen}
used |= {idOf(a) for v, a in d.get('attacks', []) if a >= 0 and idOf(v) in plan}   # what refuted a plan lemma (its card names it)
d['titles'] = {k: v for k, v in d['titles'].items() if (k in progOf and aim[progOf[k]] != 'neutral') or k in plan or k in used}
# lemma stories: keep every story's fields, and the plain statement for the lemmas that have a story
d['plain'] = {k: v for k, v in d.get('plain', {}).items() if k in d.get('story', {})}
json.dump(d, open(os.path.join(out, 'data.json'), 'w'), separators=(',', ':'), ensure_ascii=False)
open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(head(os.path.getsize(os.path.join(out, 'data.json'))) + html + '\n</body>\n</html>\n')
print('wrote', out, os.path.getsize(os.path.join(out, 'index.html')), os.path.getsize(os.path.join(out, 'data.json')))
