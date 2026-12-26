#!/usr/bin/env python3
"""Stage the guided tour for its private preview artifact ("P vs NP guided tour (preview)", RUNBOOK step 3).

    preview_tour.py <out dir>      (run from anywhere; reads pages/tour.html, pages/tour.js and tour/data/tour.json)

An artifact page may load styles only from fonts.googleapis.com and is wrapped in a document by the host, so the page's
own Content-Security-Policy line goes and the vendored display face (pages/fonts/, which the artifact doesn't carry) is
swapped for the same family from Google Fonts. Everything else is the page as it is in the repo. Publish the three
files with publish_files (index.html, tour.js, tour.json) to the existing artifact; never to the site.
"""
import os, re, shutil, sys

out = sys.argv[1]
here = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
page = open(os.path.join(here, 'pages', 'tour.html'), encoding='utf-8').read()
csp = re.compile(r'<meta http-equiv="Content-Security-Policy"[^>]*>\n')
face = re.compile(r'@font-face\{font-family:"Big Shoulders";[^}]*\}\n')
assert len(csp.findall(page)) == 1 and len(face.findall(page)) == 1, 'tour.html changed: update preview_tour.py'
page = csp.sub('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@600;800'
               '&display=swap">\n', page)
page = face.sub('', page)
os.makedirs(out, exist_ok=True)
open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(page)
shutil.copy(os.path.join(here, 'pages', 'tour.js'), os.path.join(out, 'tour.js'))
shutil.copy(os.path.join(here, 'tour', 'data', 'tour.json'), os.path.join(out, 'tour.json'))
print('staged', ', '.join(sorted(os.listdir(out))), 'in', out)
