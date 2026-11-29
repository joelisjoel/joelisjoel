# Make the game page for joelisjoel.org/pnp/: a full HTML document with only the site's own files
# (system fonts instead of Google Fonts), and a trimmed data.json (titles kept for the two sides and what they rest on;
# lemma stories and their plain statements kept).
# Usage: site_game.py <pages/game.html> <game data.json> <out dir>
import json, os, re, sys
page, data, out = sys.argv[1:4]
os.makedirs(out, exist_ok=True)
html = open(page, encoding='utf-8').read()
html = re.sub(r'<link rel="(preconnect|stylesheet)"[^>]*fonts\.(googleapis|gstatic)\.com[^>]*>\n?', '', html)
html = html.replace('<meta name="claude:viewport-fit-sides" content="cover">\n', '')
# the site's breadcrumb (joelisjoel.github.io added it on Nov 28 with the site menu): same markup as the other pages
CRUMBS_CSS = ('.crumbs { margin: 0 0 10px; font: 12px/1.4 var(--f-mono); color: var(--muted); }\n'
              '.crumbs a { color: var(--muted); text-decoration: none; }\n'
              '.crumbs a:hover { color: var(--fg); }\n')
CRUMBS = ('<nav class="crumbs" aria-label="Breadcrumb"><a href="/">joelisjoel</a><span aria-hidden="true"> / </span>'
          '<a href="/projects/">Projects</a><span aria-hidden="true"> / </span>'
          '<a href="/projects/pequalsnp/">PequalsNP Lemma Visualizer</a></nav>')
if 'class="crumbs"' not in html:
    html = html.replace('</style>', CRUMBS_CSS + '</style>', 1)
    html = re.sub(r'(<div class="wrap">\s*<header>\n)', lambda m: m.group(1) + '    ' + CRUMBS + '\n', html, count=1)
    assert 'class="crumbs"' in html, 'breadcrumb not placed: page header changed'
title = re.search(r'<title>(.*?)</title>', html).group(1)
html = re.sub(r'<title>.*?</title>\n?', '', html, count=1)
head = ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
        f'<title>{title} · Joel is Joel</title>\n'
        '<meta name="description" content="An AI agent fleet is attacking P vs NP in public, and Lean checks every claim. Its record, sorted by the answer each result supports: proved lemmas at each end, open conjectures between, refuted attempts marked ×, and the question in the middle.">\n'
        '<meta name="theme-color" content="#090c0b">\n'
        '<style>:root{padding-top:env(safe-area-inset-top,0px)}body{margin:0}[hidden]{display:none!important}</style>\n'
        '</head>\n<body>\n')
open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(head + html + '\n</body>\n</html>\n')
d = json.load(open(data))
keys = [p['key'] for p in d['programs']]
aim = {p['key']: p['aims_at'] for p in d['programs']}
plan = {i for p in d['programs'] for i in [*p.get('chain', []), p.get('hard'), p.get('target')] if i}
# keep titles for the two sides, the plan, and neutral lemmas a side rests on (the page moves those onto that side)
rows = d['rows']; idOf = lambda i: f"L-{keys[rows[i][0]]}-{rows[i][1]:03d}"
deps = {}
for a, b in d.get('edges', []): deps.setdefault(a, []).append(b)          # [a, b]: a rests on b
stack = [b for a, b in d.get('edges', []) if aim[keys[rows[a][0]]] != 'neutral']; seen = set()
while stack:
    x = stack.pop()
    if x not in seen: seen.add(x); stack.extend(deps.get(x, []))
used = {idOf(x) for x in seen}
d['titles'] = {k: v for k, v in d['titles'].items() if aim.get(k.split('-')[1]) != 'neutral' or k in plan or k in used}
# lemma stories: keep every story's fields, and the plain statement for the lemmas that have a story
d['plain'] = {k: v for k, v in d.get('plain', {}).items() if k in d.get('story', {})}
json.dump(d, open(os.path.join(out, 'data.json'), 'w'), separators=(',', ':'), ensure_ascii=False)
print('wrote', out, os.path.getsize(os.path.join(out, 'index.html')), os.path.getsize(os.path.join(out, 'data.json')))
