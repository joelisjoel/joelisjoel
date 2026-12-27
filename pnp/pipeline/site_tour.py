#!/usr/bin/env python3
"""Write the site copy of the guided tour: joelisjoel.org/projects/pnp/tour/.

    site_tour.py <site repo>      (run from anywhere; reads pages/tour.html, pages/tour.js, pages/fonts/ and
                                   tour/data/tour.json; writes <site repo>/projects/pnp/tour/)

The page in pages/ is the source: edit it there and run this again. The site copy differs only in its head (title,
description, link preview, Tag Manager and the Google hosts its Content-Security-Policy then needs, the same as the site's
other full-screen views), a breadcrumb, a footer line back to the project page, and ?v= content hashes on tour.js and
tour.json, so a rebuild never runs a cached older script or an older record.
"""
import hashlib, os, re, shutil, sys

site = sys.argv[1]
out = os.path.join(site, 'projects', 'pnp', 'tour')
here = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
rd = lambda *p: open(os.path.join(here, *p), encoding='utf-8').read()
ver = lambda s: hashlib.sha256(s.encode('utf-8')).hexdigest()[:10]
page, js, data = rd('pages', 'tour.html'), rd('pages', 'tour.js'), rd('tour', 'data', 'tour.json')

def once(s, old, new):
    assert s.count(old) == 1, f'tour source changed, expected exactly one: {old[:60]}'
    return s.replace(old, new)

URL = 'https://joelisjoel.org/projects/pnp/tour/'
TITLE = 'P vs NP guided tour · Joel is Joel'
DESC = ("Nobody has proved either answer to P vs NP. A tour in seven chapters: what each side would have to prove, the case "
        "for equal and for not equal, how the two styles of argument differ, and the leading lines, read beside "
        "OpenGoat's public attack by a fleet of AI agents.")
CSP = ("default-src 'self'; img-src 'self' data: https://www.googletagmanager.com https://*.google-analytics.com; "
       "font-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' https://www.googletagmanager.com; "
       "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com; "
       "base-uri 'none'; form-action 'none'")
head = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="{CSP}">
<title>{TITLE}</title>
<meta name="description" content="{DESC}">
<meta name="theme-color" content="#090c0b">
<link rel="canonical" href="{URL}">
<meta property="og:title" content="P vs NP: the case for each side">
<meta property="og:description" content="{DESC}">
<meta property="og:url" content="{URL}">
<meta property="og:image" content="https://joelisjoel.org/images/versions/pnp-tour.jpg">
<meta name="twitter:card" content="summary_large_image">
'''
i = page.index('<style>'); j = page.index('</style>') + len('</style>\n')
style, body = page[i:j], page[j:].strip()
style = once(style, '.asof a{color:inherit}\n', '.asof a{color:inherit}\n.crumbs{margin:0 0 10px;font:13px/1.4 var(--mono);color:var(--muted)}\n'
             '.crumbs a{color:inherit;text-decoration:none}\n.crumbs a:hover{color:var(--fg);text-decoration:underline}\n')
body = once(body, '  <h1>', '  <div class="crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">joelisjoel</a> / <a href="/projects/pnp/">'
            'P vs NP</a> / Guided tour</div>\n  <h1>')
body = once(body, '  <p>Not made by or affiliated with OpenGoat.</p>', '  <p>Version 3 of <a href="/projects/pnp/">P vs NP</a> on Joel is Joel. '
            'Version 2 is <a href="/projects/pnp/tug/">the tug of war</a>, on the record of Dec 12. '
            'An independent visualization, not made by or affiliated with OpenGoat.</p>')
js = once(js, "fetch('tour.json')", f"fetch('tour.json?v={ver(data)}')")
body = once(body, '<script src="tour.js" defer></script>', f'<script src="tour.js?v={ver(js)}" defer></script>')
assert not re.search(r'\son[a-z]+\s*=\s*"', body), 'inline event handlers need unsafe-inline'
assert body.count('<script') == 1
tags = ('<script src="/assets/gtm.js"></script>\n<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-NVN5TL52"></script>\n')
os.makedirs(os.path.join(out, 'fonts'), exist_ok=True)
w = lambda n, s: open(os.path.join(out, n), 'w', encoding='utf-8').write(s)
w('index.html', head + style + tags + '</head>\n<body>\n' + body + '\n</body>\n</html>\n'); w('tour.js', js); w('tour.json', data)
for f in ('BigShoulders-Bold.woff2', 'BigShoulders-OFL.txt'): shutil.copyfile(os.path.join(here, 'pages', 'fonts', f), os.path.join(out, 'fonts', f))
print('site tour:', out, '·', ', '.join(f'{n} {os.path.getsize(os.path.join(out, n)):,}' for n in ('index.html', 'tour.js', 'tour.json')))
