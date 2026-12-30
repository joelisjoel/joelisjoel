#!/usr/bin/env python3
"""Fails on broken links, loops, orphans or unsourced entries in data/map.json."""
import json, pathlib, sys
m=json.loads((pathlib.Path(__file__).parent.parent/"data/map.json").read_text())
err=[]; ix={}
for k in("questions","definitions","claims","arguments"):
    for n in m[k]:
        if n["id"] in ix: err.append("duplicate "+n["id"])
        ix[n["id"]]=k
def ref(who,ids,*kinds):
    for i in ids:
        if ix.get(i) not in kinds: err.append(f"{who}: bad link {i}")
for q in m["questions"]: ref(q["id"],q["under"],"questions")
for d in m["definitions"]: ref(d["id"],d["not_the_same_as"],"definitions")
for c in m["claims"]:
    ref(c["id"],c["answers"],"questions"); ref(c["id"],c["needs"],"definitions"); ref(c["id"],c["rests_on"],"claims")
    if not c["answers"] or set(c["answers"].values())-{"yes","no","bears"}: err.append(c["id"]+": answers")
    if not any(i in a["supports"] for a in m["arguments"] for i in [c["id"]]+c["rests_on"]): err.append(c["id"]+": nobody argues for it, or for what it rests on")
year={a["id"]:a["year"] for a in m["arguments"]}
for a in m["arguments"]:
    ref(a["id"],a["supports"]+a["attacks"],"claims"); ref(a["id"],a["replies_to"],"arguments")
    if any(year.get(r,0)>a["year"] for r in a["replies_to"]): err.append(a["id"]+": replies to a later argument")
    if any(p not in m["people"] for p in a["authors"]): err.append(a["id"]+": unknown author")
for p in m["positions"]:
    ref("position",[p["claim"]],"claims")
    if p["person"] not in m["people"]: err.append("position: unknown person")
    if p["stance"] not in("for","against","leans-for","leans-against","unsure","working-assumption"): err.append("stance "+p["stance"])
for o in m["opinion"]: ref("opinion",[o["about"]],"claims","questions")
used=[x["source"] for k in("definitions","arguments","positions","opinion") for x in m[k]]
err+=["no source "+s for s in used if s not in m["sources"]]
err+=["unused source "+s for s in m["sources"] if s not in used]
err+=["bad check level "+k for k,s in m["sources"].items() if s["checked"] not in("abstract","excerpt","full")]
def loop(key,kind):
    g={n["id"]:n[key] for n in m[kind]}
    def go(i,path):
        if i in path: err.append(f"loop in {key}: {i}"); return
        for j in g.get(i,[]): go(j,path|{i})
    for i in g: go(i,frozenset())
loop("under","questions"); loop("rests_on","claims"); loop("replies_to","arguments")
if err: print("\n".join(err)); sys.exit(1)
print("ok:",", ".join(f"{len(m[k])} {k}" for k in("questions","claims","definitions","arguments","positions","opinion","people","sources")),"| nodes",len(ix))
