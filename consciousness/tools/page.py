#!/usr/bin/env python3
"""viz/template.html + data/map.json in, viz/index.html (one self-contained page) out."""
import json, pathlib
r=pathlib.Path(__file__).parent.parent
d=json.dumps(json.loads((r/"data/map.json").read_text()),ensure_ascii=False,separators=(",",":")).replace("<","\\u003c")
(r/"viz/index.html").write_text((r/"viz/template.html").read_text().replace("/*DATA*/",d))
