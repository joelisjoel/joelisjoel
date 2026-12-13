#!/usr/bin/env python3
"""Write the site copy of the v2 tug of war: joelisjoel.org/projects/pnp/tug/.

    site_tug.py <pages/tug_v2.html> <tug_v2.json> <site repo>/projects/pnp/tug

The page source runs as a Claude artifact, which wraps it in a document; the site copy gets its own
document head with the same Content-Security-Policy as /pnp/ (only the site's own files load), no web
fonts (system fonts show, as on /pnp/), and a footer link back to the live view.
"""
import os, re, shutil, sys

src, data, out = sys.argv[1:4]
hist = sys.argv[4] if len(sys.argv) > 4 else None   # tug_hist.json (pipeline/build_tug_history.py), for the replay
page = open(src, encoding='utf-8').read()
page = re.sub(r'<meta charset="utf-8">\s*', '', page)
title = re.search(r'<title>(.*?)</title>', page).group(1)
desc = re.search(r'<meta name="claude:search" content="([^"]*)">', page).group(1)
page = re.sub(r'<title>.*?</title>\s*', '', page, count=1)
page = re.sub(r'<meta name="claude:[^>]*>\s*', '', page)
page = re.sub(r'<link rel="(?:preconnect|stylesheet)"[^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*>\s*', '', page)
assert 'googleapis' not in page and 'gstatic' not in page
foot = '<footer class="band foot"><p>'
assert page.count(foot) == 1
page = page.replace(foot, foot + 'Version 2 of <a href="/projects/pnp/">P vs NP</a> on Joel is Joel; version 1 is '
                    '<a href="/projects/pnp/tug1/">the evidence so far</a> (the record to Dec 6). ', 1)
head = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self'; base-uri 'none'; form-action 'none'">
<title>{title} · Joel is Joel</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#090c0b">
<style>body{{margin:0}}[hidden]{{display:none!important}}</style>
</head>
<body>
'''
os.makedirs(out, exist_ok=True)
with open(os.path.join(out, 'index.html'), 'w', encoding='utf-8') as f:
    f.write(head + page.strip() + '\n</body>\n</html>\n')
if os.path.abspath(data) != os.path.abspath(os.path.join(out, 'tug_v2.json')):   # regenerating in place
    shutil.copyfile(data, os.path.join(out, 'tug_v2.json'))
if hist:   # the page needs no ids (they match tug_v2.json's, checked here), so the copy leaves them out
    import json
    H, V = json.load(open(hist)), json.load(open(data))
    for k in ('-1', '1', '0'):
        assert H['sides'][k]['ids'] == V['sides'][k]['ids'], f'replay ids differ from the record on side {k}'
        H['sides'][k].pop('ids')
    with open(os.path.join(out, 'tug_hist.json'), 'w') as f: json.dump(H, f, separators=(',', ':'))
print('site tug:', os.path.join(out, 'index.html'), os.path.getsize(data), 'bytes of data')
