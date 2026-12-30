#!/usr/bin/env python3
"""Writes the page for joelisjoel.org: export_site.py <site repo>. Scripts go in their own files, as the site's security policy asks."""
import json, pathlib, re, sys
r=pathlib.Path(__file__).parent.parent; out=pathlib.Path(sys.argv[1])/"projects/consciousness/viz"; out.mkdir(parents=True,exist_ok=True)
m=json.loads((r/"data/map.json").read_text()); t=(r/"viz/template.html").read_text()
js=re.search(r"<script>(.*)</script>",t,re.S)
D="An interactive tree of the debate about machine consciousness: the questions, the claims, and the thinkers who argued for and against them. A draft."
U="https://joelisjoel.org/projects/consciousness/viz/"
g="https://www.googletagmanager.com"; ga="https://*.google-analytics.com"
head=f'''<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data: {g} {ga}; style-src 'self' 'unsafe-inline'; script-src 'self' {g}; connect-src 'self' {ga} https://*.analytics.google.com https://*.googletagmanager.com; base-uri 'none'; form-action 'none'">
<title>History of Consciousness · Joel is Joel</title>
<meta name="description" content="{D}">
<meta name="theme-color" content="#000103">
<meta property="og:title" content="History of Consciousness">
<meta property="og:description" content="{D}">
<meta property="og:type" content="website">
<meta property="og:url" content="{U}">
<meta property="og:image" content="https://joelisjoel.org/images/home/consciousness.jpg">
'''
v=m["as_of"].replace("-","")
t=t.replace(js.group(0),f'<script src="data.js?v={v}"></script><script src="app.js?v={v}"></script>')
t=re.sub(r'<title>.*?</title>\n<meta name="claude:search"[^\n]*\n',lambda _:head,t)
t=t.replace("</head>",f'<script src="/assets/gtm.js"></script>\n<script async src="{g}/gtm.js?id=GTM-NVN5TL52"></script>\n</head>').replace('href="https://joelisjoel.org/projects/','href="/projects/')
(out/"index.html").write_text(t)
(out/"app.js").write_text("// Made by consciousness/tools/export_site.py in joelisjoel/joelisjoel; edit viz/template.html there.\n"+js.group(1).replace("/*DATA*/","window.MAP")+"\n")
(out/"data.js").write_text("// The argument map (argument-map-1), from consciousness/data/map.json in joelisjoel/joelisjoel.\nwindow.MAP="+json.dumps(m,ensure_ascii=False,indent=0)+";\n")
