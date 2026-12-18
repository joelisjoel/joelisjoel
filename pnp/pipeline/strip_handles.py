#!/usr/bin/env python3
"""Copy an OpenGoat head.json without its outside contributors' usernames.

    strip_handles.py <head.json> <copy.json>

The copies we keep in this public repo (snapshots/, clip/versions/<date>/head*.json) don't need who the outside
contributors are, only how many, so outside.faces[].github and outside.newest.github are dropped (studio privacy
rule, Dec 18). Nothing in the pipeline reads those fields. The data dir's own head.json is left as fetched.
"""
import json, sys

src, dst = sys.argv[1:3]
d = json.load(open(src, encoding='utf-8'))
o = d.get('outside')
if isinstance(o, dict):
    for f in o.get('faces') or []:
        if isinstance(f, dict): f.pop('github', None)
    if isinstance(o.get('newest'), dict): o['newest'].pop('github', None)
with open(dst, 'w', encoding='utf-8') as f:
    json.dump(d, f, ensure_ascii=False, separators=(',', ':'))
