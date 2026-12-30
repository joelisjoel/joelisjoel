#!/usr/bin/env python3
"""data/map.json in, OUTLINE.md out."""
import json, pathlib
root=pathlib.Path(__file__).parent.parent
m=json.loads((root/"data/map.json").read_text())
S=m["sources"]; P=m["people"]; D={d["id"]:d for d in m["definitions"]}; C={c["id"]:c for c in m["claims"]}
A=m["arguments"]; o=[]
src=lambda s:f"[source]({S[s]['url']})"
def who(a):
    n=[P[x] for x in a["authors"]]
    return (", ".join(n) if n else "Several critics")+f", {a['year']}"
def arg(a,ind,label):
    o.append(f"{'  '*ind}- **{label}: {a['name']}** ({who(a)}). {a['gist']} {src(a['source'])}")
    for r in A:
        if a["id"] in r["replies_to"]: arg(r,ind+1,"Reply")
def opinion(i):
    for x in m["opinion"]:
        if x["about"]==i:
            n=f", {x['n']} people" if x["n"] else ""
            note=f" {x['note']}." if x["note"] else ""
            o.append(f"- *{'Experts' if x['kind']=='expert-survey' else 'Public'}:* {x['measure']}: **{x['value']}** ({x['year']}{n}).{note} {src(x['source'])}")
o+=["# The machine consciousness debate, as a tree","",f"Made from `data/map.json` by `tools/outline.py`; don't edit by hand. As of {m['as_of']}.",
"",f"{len(m['questions'])} questions, {len(m['claims'])} claims, {len(m['definitions'])} definitions and {len(A)} arguments. A claim is something people disagree about; being here doesn't make it true.",""]
WORD={"yes":"Points to yes","no":"Points to no","bears":"Bears on it"}
for q in m["questions"]:
    o+=["## "+q["text"],""]; opinion(q["id"]); o.append("")
    for c in m["claims"]:
        if q["id"] not in c["answers"]: continue
        o+=["### "+c["text"],"",f"*{WORD[c['answers'][q['id']]]}.*"+(" Rests on: "+" ".join(C[r]["text"] for r in c["rests_on"]) if c["rests_on"] else "")+(" Uses: "+", ".join(D[d]["term"].lower() for d in c["needs"])+"." if c["needs"] else ""),""]
        if not any(c["id"] in a["supports"] for a in A): o+=["*Nobody in this map argues for it directly yet. Its support comes from the claim it rests on.*",""]
        for key,label in(("supports","For"),("attacks","Against")):
            for a in A:
                # a reply sits under what it answers, when that is already shown here
                if c["id"] in a[key] and not any(c["id"] in b["supports"]+b["attacks"] for b in A if b["id"] in a["replies_to"]): arg(a,0,label)
        for p in m["positions"]:
            if p["claim"]==c["id"]: o.append(f"- *Position:* {P[p['person']]}, {p['stance'].replace('-',' ')}. {p['note']} {src(p['source'])}")
        opinion(c["id"]); o.append("")
rest=[a for a in A if not a["supports"]+a["attacks"]+a["replies_to"]]
if rest:
    o+=["## Roots","","Earlier arguments that the later ones grew from.",""]
    for a in rest: arg(a,0,"Root")
    o.append("")
o+=["## Words people use differently",""]
for d in m["definitions"]:
    x=" Not the same as: "+", ".join(D[i]["term"].lower() for i in d["not_the_same_as"])+"." if d["not_the_same_as"] else ""
    o.append(f"- **{d['term']}.** {d['meaning']}{x} {src(d['source'])}")
o+=["","## Sources","","*Abstract*: we read the abstract on arXiv. *Excerpt*: we saw only search excerpts of the work, or of a reference work about it, so the full text still needs a read.",""]
o+=[f"- [{s['cite']}]({s['url']}). *{s['checked'].capitalize()}.*" for s in S.values()]
(root/"OUTLINE.md").write_text("\n".join(o)+"\n")
