#!/usr/bin/env python3
"""Write the site copy of the visualization: joelisjoel.org/projects/pnp/viz/.

    site_viz.py <folder with viz.json and ids.json, from build_viz.py> <out folder, e.g. <site>/projects/pnp/viz>

Fills the numbers into pages/viz.html, so the page's words always match its data. Only the site's own files load (plus Tag Manager, as on the
site's other full-screen views).
"""
import hashlib, html, json, os, shutil, subprocess, sys
src, out = sys.argv[1:3]; here = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
rd = lambda p: open(os.path.join(here, p), encoding='utf-8').read()
D = json.load(open(os.path.join(src, 'viz.json'))); e, q = D['sides']['-1'], D['sides']['1']; n = lambda x: f'{x:,}'
L = D['layers']; word = {'1': '1: nothing unproved below', '2': '2', '3': '3 or 4', '5': '5 or more'}
P = {k: round(100 * a / b) for k, (a, b) in D['parts'].items()}
O = json.loads(rd('tour/viz_outcomes_1212.json')); sha = subprocess.run(['git', '-C', here, 'log', '-1', '--format=%H', '--', 'pipeline/build_viz.py'], capture_output=True, text=True).stdout.strip()
deep = [(k, o[3], o[5] == 1) for k, s in D['sides'].items() for o in s['open'] if o[2] >= 5]; big = max({d[:2] for d in deep}, key=lambda g: sum(d[:2] == g for d in deep))   # the line with the most deep claims
rest = [d[2] for d in deep if d[:2] != big]; assert 0.45 < 1 - len(rest) / len(deep) < 0.55, 'the page says about half'
fill = {'rest': round(100 * sum(rest) / len(rest)), 'eq_lines': len(e['lines']), 'ne_lines': len(q['lines']), 'small': len(e['lines']) + len(q['lines']) - len(e['names']) - len(q['names']),
        'eq_res': n(e['count']['result']), 'ne_res': n(q['count']['result']), 'open': n(len(e['open']) + len(q['open'])),
        'rows': ''.join(f'<tr><td>{word[h]}</td><td>{n(b)}</td><td>{100 * s:.0f}%</td></tr>' for h, (a, b, s) in L.items()),
        'broken': sum(len(O[o[0]]['splits']) > 0 for s in (e, q) for o in s['open']), 'two': P['two or more open'], 'done': P['all done'],
        'gone': n(sum(s['count'][c] for s in (e, q) for c in ('refuted', 'withdrawn'))), 'source': f'https://github.com/joelisjoel/joelisjoel/blob/{sha or "main"}/pnp/pipeline/build_viz.py'}
page = rd('pages/viz.html'); js = rd('pages/viz.js')
for k, v in fill.items(): assert '{{' + k + '}}' in page, k; page = page.replace('{{' + k + '}}', str(v))
assert '{{' not in page
os.makedirs(out, exist_ok=True); data = b''
for f in ('viz.json', 'ids.json'):
    data += open(os.path.join(src, f), 'rb').read()
    if os.path.abspath(src) != os.path.abspath(out): shutil.copy(os.path.join(src, f), os.path.join(out, f))
v = lambda b: hashlib.sha256(b).hexdigest()[:10]
page = page.replace('<canvas id="field"', f'<canvas id="field" data-v="?v={v(data)}"')
for f in ('BricolageGrotesque-ExtraBold.woff2', 'BricolageGrotesque-OFL.txt'): shutil.copy(os.path.join(here, 'pages', 'fonts', f), os.path.join(out, f))
shutil.copy(os.path.join(here, 'pages', 'viewlink.js'), os.path.join(out, 'viewlink.js'))
open(os.path.join(out, 'viz.js'), 'w', encoding='utf-8').write(js)
TITLE, DESC = 'What is pulling on P vs NP? · Joel is Joel', (f"The question as a golden prize, with {len(e['lines'])} lines of attack pulling for P = NP and {len(q['lines'])} for P ≠ NP. Every dot is a claim by OpenGoat's AI agents, and it stands nearer the prize the more unproved work it rests on.")
CSP = ("default-src 'self'; img-src 'self' data: https://www.googletagmanager.com https://*.google-analytics.com; style-src 'self' 'unsafe-inline'; script-src 'self' https://www.googletagmanager.com; "
       "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com; base-uri 'none'; form-action 'none'")
head = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="{CSP}">
<title>{TITLE}</title>
<meta name="description" content="{html.escape(DESC)}">
<link rel="canonical" href="https://joelisjoel.org/projects/pnp/viz/">
<meta property="og:title" content="What is pulling on P vs NP?">
<meta property="og:description" content="{html.escape(DESC)}">
<meta property="og:url" content="https://joelisjoel.org/projects/pnp/viz/">
<meta property="og:image" content="https://joelisjoel.org/images/versions/pnp-viz.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#050706">
<script src="/assets/gtm.js"></script>
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-NVN5TL52"></script>
<script src="viz.js?v={v(js.encode())}" defer></script>
</head>
<body>
'''
open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(head + page + '</body>\n</html>\n')
print('site viz:', out, {k: v for k, v in fill.items() if k not in ('rows', 'source')}, 'page', os.path.getsize(os.path.join(out, 'index.html')), 'js', len(js))
