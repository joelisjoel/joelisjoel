#!/usr/bin/env python3
"""Write the site copy of the v2 tug of war: joelisjoel.org/projects/pnp/tug/.

    site_tug.py <pages/tug_v2.html> <tug_v2.json> <site repo>/projects/pnp/tug [<tug_hist.json> [<walk.json>]]

walk.json (pipeline/build_tug_walk.py) carries the tour's stops and each claim's parent; pages/viewlink.js, the studio's view addresses and
Share menu, goes beside it.

README.md, the written map of every mark, is made from pages/tug_v2.sources.md, so the two can't drift apart. Keep it in `exclude:` in the
site's _config.yml: it's read on GitHub, not served.

The live rope's data is a file of its own, so new readings don't touch the page:

    build_tug_live.py snapshots/settled_log.csv <site repo>/projects/pnp/tug/live.json

Tag Manager (the site's container, see Analytics in the site's root CLAUDE.md): by default the new page keeps
whatever the page it replaces has, so a rebuild neither drops nor adds it (Saga #47). GTM=on or GTM=off changes it.

The page source runs as a Claude artifact, which wraps it in a document; the site copy gets its own
document head with the same Content-Security-Policy as /pnp/ (only the site's own files load), the
tour page's display face instead of a web font, and a footer link back to the live view. The page's one inline script
is written to tug.js beside it, so script-src is 'self' (plus Tag Manager's host) with no 'unsafe-inline' (Saga #120).
"""
import hashlib, os, re, shutil, sys

src, data, out = sys.argv[1:4]
hist = sys.argv[4] if len(sys.argv) > 4 else None   # tug_hist.json (pipeline/build_tug_history.py), for the replay
walk = sys.argv[5] if len(sys.argv) > 5 else None   # walk.json (pipeline/build_tug_walk.py), for the tour
page = open(src, encoding='utf-8').read()
page = re.sub(r'<meta charset="utf-8">\s*', '', page)
title = re.search(r'<title>(.*?)</title>', page).group(1)
desc = re.search(r'<meta name="claude:search" content="([^"]*)">', page).group(1)
page = re.sub(r'<title>.*?</title>\s*', '', page, count=1)
page = re.sub(r'<meta name="claude:[^>]*>\s*', '', page)
page = re.sub(r'<link rel="(?:preconnect|stylesheet)"[^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*>\s*', '', page)
assert 'googleapis' not in page and 'gstatic' not in page
page = page.replace('url(fonts/', 'url(/projects/pnp/tour/fonts/')   # the tour's copy of the display face, not a second one
foot = '<footer class="band foot"><p>'
assert page.count(foot) == 1
page = page.replace(foot, foot + 'Version 2 of <a href="/projects/pnp/">P vs NP</a> on Joel is Joel; version 1 is '
                    '<a href="/projects/pnp/tug1/">the evidence so far</a> (the record to Dec 6). ', 1)
# The page's one inline script goes to tug.js beside it, so the CSP needs no 'unsafe-inline' for scripts (Saga #120).
# ?v= is its content hash, so a rebuild's page never runs a cached older script.
scripts = re.findall(r'<script>(.*?)</script>', page, flags=re.S)
assert len(scripts) == 1 and '<script' not in page.replace('<script>', '', 1), 'expected exactly one inline script and no others'
assert not re.search(r'\son[a-z]+\s*=', page.split('<script>')[0]), 'inline event handlers need unsafe-inline'
js = scripts[0].strip('\n') + '\n'
import subprocess   # a script that doesn't parse draws nothing, so it never leaves here (Jan 1: a stray apostrophe did this in a test build)
bad = subprocess.run(['node', '--check', '-'], input=js, text=True, capture_output=True)
assert bad.returncode == 0, 'the page script does not parse: ' + bad.stderr[:600]
ver = hashlib.sha256(js.encode('utf-8')).hexdigest()[:10]
page = page.replace(f'<script>{scripts[0]}</script>', f'<script src="tug.js?v={ver}" defer></script>', 1)
old = os.path.join(out, 'index.html')
gtm = os.environ.get('GTM', 'keep')
assert gtm in ('keep', 'on', 'off'), 'GTM must be keep, on or off'
if gtm == 'keep':
    gtm = 'on' if os.path.exists(old) and 'GTM-NVN5TL52' in open(old, encoding='utf-8').read() else 'off'
if gtm == 'on':   # the same tags and CSP hosts as the site's other standalone pages (site PR #7)
    csp_img = " https://www.googletagmanager.com https://*.google-analytics.com"
    csp_script = " https://www.googletagmanager.com"
    csp_connect = " https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com"
    tags = ('<script src="/assets/gtm.js"></script>\n'
            '<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-NVN5TL52"></script>\n')
else:
    csp_img = csp_script = csp_connect = tags = ''
head = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:{csp_img}; style-src 'self' 'unsafe-inline'; script-src 'self'{csp_script}; connect-src 'self'{csp_connect}; base-uri 'none'; form-action 'none'">
<title>{title} · Joel is Joel</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#090c0b">
<style>body{{margin:0}}[hidden]{{display:none!important}}</style>
{tags}</head>
<body>
'''
os.makedirs(out, exist_ok=True)
with open(os.path.join(out, 'index.html'), 'w', encoding='utf-8') as f:
    f.write(head + page.strip() + '\n</body>\n</html>\n')
with open(os.path.join(out, 'tug.js'), 'w', encoding='utf-8') as f:
    f.write(js)
if os.path.abspath(data) != os.path.abspath(os.path.join(out, 'tug_v2.json')):   # regenerating in place
    shutil.copyfile(data, os.path.join(out, 'tug_v2.json'))
if hist:   # the page needs no ids (they match tug_v2.json's, checked here), so the copy leaves them out
    import json
    H, V = json.load(open(hist)), json.load(open(data))
    for k in ('-1', '1', '0'):
        assert H['sides'][k]['ids'] == V['sides'][k]['ids'], f'replay ids differ from the record on side {k}'
        H['sides'][k].pop('ids')
    with open(os.path.join(out, 'tug_hist.json'), 'w') as f: json.dump(H, f, separators=(',', ':'))
if walk:
    import json
    K, V = json.load(open(walk)), json.load(open(data))
    assert K['record'] == V['generated_at'] and all(len(K['up'][s]) == len(V['sides'][s]['ids']) for s in ('-1', '1')), 'walk.json belongs to another record'
    shutil.copyfile(walk, os.path.join(out, 'walk.json')); shutil.copyfile(os.path.join(os.path.dirname(os.path.abspath(src)), 'viewlink.js'), os.path.join(out, 'viewlink.js'))
marks = open(os.path.join(os.path.dirname(os.path.abspath(src)), 'tug_v2.sources.md'), encoding='utf-8').read().split('## What each mark shows\n', 1)[1].strip()
with open(os.path.join(out, 'README.md'), 'w', encoding='utf-8') as f:
    f.write(f'''# P vs NP: the tug of war

The page: https://joelisjoel.org/projects/pnp/tug/

## What each mark shows

Every mark is data unless it says "layout only". Nothing is placed at random.

{marks}

## Data

- `live.json`: the rope. Counts only, one entry per block of hours, from [OpenGoat's public log](https://data.pequalnp.com/c/pnp/events.json).
- `tug_v2.json`: the field, OpenGoat's record of Dec 12, 2026, with our score for each lemma. `tug_hist.json`: its replay from Dec 7.
- `walk.json`: the tour's stops, and which lemma each one serves.

Where each number comes from, and the scripts that build these files:
https://github.com/joelisjoel/joelisjoel/blob/claude/p-np-project-overview-vf39gz/pnp/pages/tug_v2.sources.md
''')
print('site tug:', os.path.join(out, 'index.html'), f'+ tug.js?v={ver},', 'Tag Manager', gtm + ',', os.path.getsize(data), 'bytes of data')
