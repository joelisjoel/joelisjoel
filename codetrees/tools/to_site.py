#!/usr/bin/env python3
"""Put Code Trees into a checkout of joelisjoel.github.io.

    python3 tools/to_site.py <checkout> --commit <site commit the data was read at>

Writes the page, the viz, its short link and its notes. Adds the item and the
What's new line to _data/home.yml only if they aren't there. Safe to run twice.
"""
import hashlib, json, re, shutil, sys
from datetime import date
from pathlib import Path

here, site = Path(__file__).resolve().parent.parent, Path(sys.argv[1])
commit = sys.argv[sys.argv.index('--commit') + 1]
data = json.loads((here / 'viz/site.json').read_text())
proj = site / 'projects/codetrees'
(proj / 'viz').mkdir(parents=True, exist_ok=True)
for f in ('model.js', 'viewlink.js', 'viz-kit.css', 'site.json', 'app.js'):
    shutil.copyfile(here / 'viz' / f, proj / 'viz' / f)

# The viz page: Tag Manager, a strict policy and a link preview, and one stamp on every file so caches never mix versions.
v = hashlib.sha256(b''.join((here / 'viz' / f).read_bytes() for f in ('model.js', 'viewlink.js', 'viz-kit.css', 'site.json', 'app.js'))).hexdigest()[:8]
G = 'https://www.googletagmanager.com'
csp = (f"default-src 'self'; img-src 'self' data: {G} https://*.google-analytics.com; style-src 'self' 'unsafe-inline'; script-src 'self' {G}; "
       "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com; base-uri 'none'; form-action 'none'")
html = (here / 'viz/index.html').read_text()
about = re.search(r'<meta name="description" content="([^"]*)">', html).group(1)
html = re.sub(r'<meta name="claude:search"[^>]*>\n', '', html)
html = html.replace('<title>Code Trees</title>', f'<meta http-equiv="Content-Security-Policy" content="{csp}">\n<title>Code Trees · Joel is Joel</title>')
html = html.replace('<link rel="stylesheet" href="viz-kit.css">', f'''<meta property="og:title" content="Code Trees">
<meta property="og:description" content="{about}">
<meta property="og:type" content="website">
<meta property="og:url" content="https://joelisjoel.org/projects/codetrees/viz/">
<meta property="og:image" content="https://joelisjoel.org/images/versions/codetrees.jpg">
<link rel="stylesheet" href="viz-kit.css?v={v}">''')
html = html.replace('  <h1>Code Trees</h1>', '  <p class="vz-crumbs"><a href="/">joelisjoel</a> / <a href="/projects/">Projects</a> / <a href="/projects/codetrees/">Code Trees</a></p>\n  <h1>Code Trees</h1>')
html = html.replace('src="app.js"', f'src="app.js?v={v}"')
tree = (site / 'projects/treeofmath/viz/index.html').read_text()
tags = re.findall(r'<script[^>]*(?:gtm\.js)[^>]*></script>', tree)
assert len(tags) == 2, 'expected the site\'s two Tag Manager tags'
html = html.replace('</head>', '\n'.join(tags) + '\n</head>')
(proj / 'viz/index.html').write_text(html)
app = proj / 'viz/app.js'
app.write_text(app.read_text().replace("'./model.js'", f"'./model.js?v={v}'").replace("'./viewlink.js'", f"'./viewlink.js?v={v}'").replace("fetch('site.json')", f"fetch('site.json?v={v}')"))

(proj / 'index.html').write_text('---\nlayout: project\nsection: projects\nitem: codetrees\ntitle: "Code Trees"\n---\n')
shutil.copyfile(here / 'site/CLAUDE.md', proj / 'CLAUDE.md')
stub = (site / 'treeofmath/index.html').read_text().replace('treeofmath', 'codetrees').replace('The Tree of Math', 'Code Trees')
stub = re.sub(r'<!-- Short link.*?-->', '<!-- Short link for sharing: joelisjoel.org/codetrees opens the project page. Keeps ?query and #hash. -->', stub)
(site / 'codetrees').mkdir(exist_ok=True)
(site / 'codetrees/index.html').write_text(stub)
for a, b in (('home', 'home'), ('versions', 'versions')):
    shutil.copyfile(here / f'site/{a}.jpg', site / f'images/{b}/codetrees.jpg')

cfg = site / '_config.yml'
line = '  - projects/codetrees/CLAUDE.md\n'
if line not in cfg.read_text():
    cfg.write_text(cfg.read_text().replace('  - projects/treeofmath/CLAUDE.md\n', '  - projects/treeofmath/CLAUDE.md\n' + line))

dead, files = set(), {}
for s in data['steps']:
    for i, _, _, n in s.get('add', []): files[i] = n
    for i in s.get('del', []): files.pop(i, None)
to = date.fromisoformat(data['to'])
fill = {'DATE': data['to'], 'DATES': f"{to:%b} {to.day}, {to.year}", 'FILES': sum(n is not None for n in files.values()),
        'CHANGES': len(data['changes']), 'TEAMS': sum(a['kind'] == 'agents' and a['name'] != 'Other agents' for a in data['authors']), 'COMMIT': commit}
item = re.sub(r'@(\w+)@', lambda m: str(fill[m.group(1)]), (here / 'site/item.yml').read_text())
home = site / '_data/home.yml'
y = home.read_text()
if '- id: codetrees\n' not in y:
    y = y.replace('      - id: dendros\n', item + '      - id: dendros\n', 1)
if 'series: codetrees\n' not in y:
    y = y.replace('    dawg: { name: Data Arts }\n', '    dawg: { name: Data Arts }\n    codetrees: { name: Code Trees }\n', 1)
    news = f'''    - date: {data['to']}
      series: codetrees
      title: "This website, drawn as a tree"
      subtitle: "Folders are branches, files are tips, and the agents who made each change float above. Press play to watch it grow."
      url: /projects/codetrees/viz/
'''
    y = y.replace('  items:\n    - date:', '  items:\n' + news + '    - date:', 1)
home.write_text(y)
print('site updated:', fill, 'files', v)
