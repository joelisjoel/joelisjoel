"""Write clip.json: the clip's timeline, captions and words, from the voiceover timing and the record.
Usage: python3 tools/clip_text.py <head.json> <previous head.json> <data.json> [markets.json] [news.json]

Each voiceover line (timing.json, from tools/tts.py) gets a stretch of record time:
  o1  cold open at the busiest moment for refutations on the two sides (the first frame is the thumbnail)
  r1  the story so far: hour 0 to the previous post
  n1  overnight, up to the first new refutation on the two sides
  n3  the new refutations on the two sides (refuted attempts toward P = NP flip here)
  n2  the rest of the new hours
  m1  optional: the prediction markets since the last post, over a panel (needs markets.json)
  x1  optional: top posts on X, over a panel (needs posts.json beside clip.json, copied from the version folder)
  w1  optional, before m1: pequalnp.com news, 10-15 s, over a panel "From pequalnp.com's news desk": up to three of their
      headlines published since the last version's snapshot, word for word with their times, the two sides' programs first,
      then the newest (needs news.json, the data dir's copy of their news index); the voice summarises them
  s1, s2, …  optional spotlights (a line with "focus": a lemma id, and optionally "window": [from, to] record hours):
      the camera zooms into the lemma, a tap opens its story card, the record replays to just after its key event
      (proved, refuted or retired; a refuted attempt flips), then the card closes and the camera zooms back out
  e1  the last line, over the field at the snapshot; then the end card (timing.json "hold", 3 s): the title, where the question
      stands (render_clip.mjs takes it from the page), one line that invites a reply, and the source with "Narration: synthetic voice"
Captions are the voiceover lines, word for word. A tag above the captions names the date or the stretch shown.

Shots keep scenes to 2-5 s (style/video/20261128a): each line that isn't a spotlight is cut into shots of about 3.5 s that move
the camera to where the action is and back. Defaults: o1 wide (the thumbnail), then the refutations at the busiest moment;
n3 the new refutations and the question, then wide; e1 the Proved ≠ zone, then the empty = side as the voice says "nothing
supports", then the question as it says "the question"; m1 and x1 stay wide behind their panel; every other line wide, then the parts of the
field its words name (meta-complexity, P ≠ NP, P = NP, the library, the question), filled up with the busiest parts of its stretch
of record (the page's busy()), then wide. A line can name its own: "shots": ["wide", "meta", ["question", "words it starts on"]],
from wide, eq, eqzone, neq, neqzone, open, question, meta, shelf, busy, busy2, refuted (the line's refutations on the sides), peak.
"""
import bisect, json, os, re, sys
from datetime import datetime
from zoneinfo import ZoneInfo

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
head, prev, data = (json.load(open(p)) for p in sys.argv[1:4])
markets = json.load(open(sys.argv[4])) if len(sys.argv) > 4 and os.path.exists(sys.argv[4]) else None
news = json.load(open(sys.argv[5])) if len(sys.argv) > 5 and os.path.exists(sys.argv[5]) else None
posts_path = os.path.join(ROOT, "posts.json")
posts = json.load(open(posts_path)) if os.path.exists(posts_path) else []
# prices read at the last post (make_version.sh copies the previous version's markets.json here)
prev_path = os.path.join(ROOT, "markets_prev.json")
prev_now = {s["id"]: s["now"] for s in json.load(open(prev_path))["series"]} if os.path.exists(prev_path) else {}
timing = json.load(open(os.path.join(ROOT, "timing.json")))
iso = lambda s: datetime.fromisoformat(s.replace("Z", "+00:00"))
t0 = iso(head["started_at"])
hrs = lambda s: (iso(s) - t0).total_seconds() / 3600
H, Hprev = hrs(head["generated_at"]), hrs(prev["generated_at"])
pt = lambda d: d.astimezone(ZoneInfo("America/Los_Angeles"))
a, b = pt(t0), pt(iso(head["generated_at"]))
rng = f"{a:%b} {a.day}–{b.day}, {b.year}" if a.month == b.month else f"{a:%b} {a.day} – {b:%b} {b.day}, {b.year}"

# refutations of lemmas on the two sides, in record hours
rows, P = data["rows"], data["programs"]
aim = {"p_eq_np": -1, "p_neq_np": 1, "neutral": 0}
# on a side as the pages draw it: a program aiming at an answer, or a step of the P = NP search's kill chain
alg_chain = {x for p in P if p["id"] == "p_eq_np_search" for x in p.get("chain", []) if x}
uid = lambda i: P[rows[i][0]]["ids"][rows[i][1] - 1] if P[rows[i][0]].get("v2") else f"L-{P[rows[i][0]]['key']}-{rows[i][1]:03d}"   # v2 units keep their og id
on_side = lambda v: aim[P[rows[v][0]]["aims_at"]] != 0 or uid(v) in alg_chain
side_kills = sorted(rows[v][3] / 60 for v, a_ in data["attacks"] if on_side(v))
live = lambda h: bisect.bisect_right(side_kills, h) - bisect.bisect_left(side_kills, h - 110 / 60)
peak = max((k / 6 for k in range(int(H * 6))), key=live)      # busiest moment, to a tenth of an hour
new_kills = [k for k in side_kills if k > Hprev]
k_first = max(Hprev, new_kills[0] - 0.3) if new_kills else Hprev + (H - Hprev) / 3   # never before the last post (a refutation right after it)
k_last = (new_kills[-1] + 0.6) if new_kills else Hprev + 2 * (H - Hprev) / 3

span = {"o1": (peak - 0.2, peak + 2.2, True), "r1": (0, Hprev, True), "n1": (Hprev, k_first, False),
        "n3": (k_first, k_last, False), "n2": (k_last, H, False), "w1": (H, H, True), "m1": (H, H, True), "x1": (H, H, True), "e1": (H, H, True)}

# spotlights: the narration's s-lines name a lemma to zoom into ("focus") and optionally the record hours to replay ("window")
narr = json.load(open(os.path.join(ROOT, "narration.json")))
focus = {l["id"]: l for c in narr["chapters"] for l in c["lines"] if l.get("focus")}
key = [p["key"] for p in P]
byId = {uid(i): i for i in range(len(rows))}
def spot_parts(ln, sl):
    """record-time segments and camera cues for one spotlight line: hold while zooming in, fast-forward from its window's
    start to just before its key event, slow over the event, hold while zooming out"""
    i = byId.get(sl["focus"])
    if i is None: sys.exit(f"spotlight {ln['id']}: no lemma {sl['focus']} in the data")
    r = rows[i]; born = (min(r[15], r[3]) if r[15] >= 0 else r[3]) / 60
    event = r[3] / 60 if r[2] in (0, 3, 4, 5) and r[3] / 60 <= H else None
    w0, w1 = sl.get("window") or [born + 0.02, min(H, (event if event is not None else H) + 2.6)]   # from just after its birth
    ev = event if event is not None and w0 < event < w1 else None
    v0, D = ln["start"], ln["dur"]; v1 = v0 + D; zin, zout = v0 + 1.5, v1 - 1.2
    vA = v0 + max(3.4, 0.5 * D)                                  # end of the fast-forward, where the card closes
    hA = (ev - 0.15) if ev is not None else w0 + (w1 - w0) * 0.6
    segs = [(v0, zin, w0, w0, True), (zin, vA, w0, hA, False), (vA, zout, hA, max(hA, w1 - 0.2), False), (zout, v1, max(hA, w1 - 0.2), w1, False)]
    cue = {"focus": sl["focus"], "v0": v0, "v1": v1, "zin": zin, "tap": zin, "cardOn": zin + 0.3, "cardOff": vA - 0.1, "zout": zout}
    return segs, cue

# shots: the camera's 2-5 s scenes (see the top of this file)
idOf = uid
side_refuted = sorted((rows[v][3] / 60, v) for v, a_ in data["attacks"] if on_side(v))
lines_by_id = {l["id"]: l for c in narr["chapters"] for l in c["lines"]}
DEFAULT_SHOTS = {"o1": ["wide", "peak"], "n3": ["refuted", "wide"], "w1": ["wide"], "e1": [["neqzone", None], ["eq", "nothing supports"], ["question", "the question"]],
                 "m1": ["wide"], "x1": ["wide"]}
def shot_target(name, h0, h1):
    if name == "busy": return {"busy": [h0, h1], "rank": 0}
    if name == "busy2": return {"busy": [h0, h1], "rank": 1}
    if name == "peak": return {"fit": [idOf(v) for h, v in side_refuted if peak - 0.2 <= h <= peak + 2.2], "k": 2.6, "or": "neq"}
    if name == "refuted": return {"fit": [idOf(v) for h, v in side_refuted if h0 <= h <= h1 + 0.1], "q": True, "k": 2.4, "or": "question"}
    return name
def spoken_at(ln, words):
    """when the voice reaches some words of a line (in proportion to the characters before them), or None"""
    say = lines_by_id[ln["id"]].get("say", ln["text"]); k = say.lower().find(words.lower()) if words else -1
    return None if k < 0 else ln["start"] + 0.08 + ln["speech"] * k / max(1, len(say)) - 0.25
# where a line's words point: the parts of the field it names, in the order it names them
KEYWORDS = [(r"meta-?complexity|meta complexity", "meta"), (r"P ≠ NP|not equal", "neq"), (r"P = NP", "eq"), (r"\blibrary\b", "shelf"), (r"\bthe question\b", "question")]
def named(text):
    return [n for _, n in sorted((m.start(), n) for rx, n in KEYWORDS for m in [re.search(rx, text, re.I)] if m)]
def line_shots(ln, h0, h1, cut):
    words = named(ln["text"])
    spec = lines_by_id[ln["id"]].get("shots") or DEFAULT_SHOTS.get(ln["id"]) or (["wide"] + words[:2] + ["busy", "busy2"][:max(0, 2 - len(words))] + ["wide"])
    items = [(x[0], x[1] if len(x) > 1 else None) if isinstance(x, list) else (x, None) for x in spec]
    v0, v1 = ln["start"], ln["start"] + ln["dur"]
    if any(a for _, a in items[1:]):          # shots that start on words
        starts = [v0] + [spoken_at(ln, a) for _, a in items[1:]]
        starts = [v0] + [min(v1 - 1.2, max(v0 + 1.2, t if t is not None else v0 + (v1 - v0) * k / len(items))) for k, t in enumerate(starts[1:], 1)]
    else:
        items = items[:max(1, min(len(items), round((v1 - v0) / 3.5)))]
        starts = [v0 + (v1 - v0) * k / len(items) for k in range(len(items))]
    ends = starts[1:] + [v1]
    return [{"key": f"{ln['id']}:{k}", "v0": a, "v1": b, "target": shot_target(t, h0, h1), "cut": cut and k == 0}
            for k, ((t, _), a, b) in enumerate(zip(items, starts, ends))]

# the tag above the captions: the date for what's new, the stretch for the story so far
pp = pt(iso(prev["generated_at"]))
clock = lambda d: f"{d:%a} {d.hour % 12 or 12}{f':{d.minute:02d}' if d.minute else ''}{'am' if d.hour < 12 else 'pm'}"
# CLIP_DATE (the version's date, YYYY-MM-DD) dates a catch-up clip whose record ends earlier (Dec 8: the old record stops Dec 6)
cd = datetime.strptime(os.environ["CLIP_DATE"], "%Y-%m-%d") if os.environ.get("CLIP_DATE") else b
catchup = cd.date() != b.date()
today = f"{cd:%a}, {cd:%b} {cd.day}"
TAG = {"o1": f"New since {pp:%a}, {pp:%b} {pp.day} · {today}" if catchup else f"New today · {today}", "r1": f"The story so far · since {a:%a}, {a:%b} {a.day}",
       "n1": f"New since {clock(pp)} PT", "n3": f"New since {clock(pp)} PT", "n2": f"New since {clock(pp)} PT",
       "m1": f"The markets · {today}", "x1": f"On X · {today}", "w1": f"OpenGoat news · {today}"}

# market moves since the last post: value then (last point at or before it) and now
def at_minute(points, m):
    v = None
    for t, p in points:
        if t <= m: v = p
        else: break
    return v
market_rows = []
if markets:
    for s in sorted(markets["series"], key=lambda s: s["kind"] != "truth"):
        then = prev_now.get(s["id"], at_minute(s["points"], Hprev * 60))
        market_rows.append({"source": s["source"], "question": s["question"], "kind": s["kind"], "money": s.get("money", ""),
                            "then": then, "now": s["now"]})

# pequalnp.com's news since the last post: up to three headlines, word for word, the two sides' programs first, then the newest
sides = {p["id"] for p in P if p["aims_at"] in ("p_eq_np", "p_neq_np")}
ptitle = {p["id"]: p["title"] for p in P}
fresh = [x for x in (news or {}).get("articles", []) if x.get("published_at") and Hprev < hrs(x["published_at"]) <= H + 0.05]
fresh.sort(key=lambda x: (x.get("program") not in sides, -iso(x["published_at"]).timestamp()))
# a w1 line may name its headlines ("news": [article ids], in order) instead
pick = next((ln.get("news") for ch in narr["chapters"] for ln in ch["lines"] if ln["id"] == "w1" and ln.get("news")), None)
if pick:
    byid = {x["id"]: x for x in (news or {}).get("articles", [])}
    missing = [i for i in pick if i not in byid]
    if missing: sys.exit(f"w1 names news that isn't in news.json: {missing}")
    fresh = [byid[i] for i in pick]
headlines = [{"id": x["id"], "title": x["title"], "when": f"{clock(pt(iso(x['published_at'])))} PT", "program": ptitle.get(x.get("program"), "")}
             for x in fresh[:3]]

segments, captions, tags, panels, spots, shots, end_start = [], [], [], [], [], [], None
for ch in timing["chapters"]:
    for ln in ch["lines"]:
        if ln["id"] == "m1" and not market_rows: sys.exit("line m1 needs markets.json")
        if ln["id"] == "x1" and not posts: sys.exit("line x1 needs posts.json in the version folder")
        if ln["id"] == "w1" and not headlines: sys.exit("line w1 needs pequalnp.com news published since the last post (news.json)")
        v0, v1 = ln["start"], ln["start"] + ln["dur"]
        if ln["id"] in focus:
            segs, cue = spot_parts(ln, focus[ln["id"]]); spots.append(cue); TAG[ln["id"]] = f"Spotlight · {cue['focus']}"
            segments += [{"v0": a, "v1": b, "h0": c, "h1": d_, "snap": e} for a, b, c, d_, e in segs]
        else:
            h0, h1, snap = span[ln["id"]]
            segments.append({"v0": v0, "v1": v1, "h0": h0, "h1": h1, "snap": snap})
            shots += line_shots(ln, h0, h1, snap or not shots)
        captions.append([v0, v1 - 0.15, ln["text"]])
        if ln["id"] in TAG:
            if tags and tags[-1][2] == TAG[ln["id"]] and abs(tags[-1][1] - v0) < 0.01: tags[-1][1] = v1   # one tag across lines
            else: tags.append([v0, v1, TAG[ln["id"]]])
        if ln["id"] == "m1":   # each market's row comes up as the voice names it, the newest outlined
            reveal = [v0 if k == 0 else max(v0, spoken_at(ln, m["source"]) or v0) for k, m in enumerate(market_rows)]
            panels.append([v0, v1, "markets", reveal])
        if ln["id"] == "x1": panels.append([v0, v1, "posts"])
        if ln["id"] == "w1":   # the headlines come up one at a time, a scene each
            panels.append([v0, v1, "news", [v0 + (v1 - v0) * k / (len(headlines) + 0.5) for k in range(len(headlines))]])
end_start, hold = timing["total"], timing.get("hold", 3.0)   # the end card follows the last line

out = {
    "hours": round(H), "total": timing["total"], "hold": hold, "segments": segments, "captions": captions, "endStart": end_start,
    "eyebrow": f"{'Update' if catchup else 'Daily update'} · {today} · an AI agent fleet attacking P vs NP in public · opengoat.com/pnp",
    # the end card: the title, where the question stands (render_clip.mjs writes it from the page's reach), one line inviting a reply
    "endTitle": "P vs NP: the evidence so far",
    "endInvite": f"Which lemma should we zoom into {'next' if catchup else 'tomorrow'}? Reply.",
    # the credit, above the source line (the names as pequalnp.com's own footer gives them)
    "credit": "Data and news: OpenGoat (opengoat.com/pnp), a project by Ami & Lior. Proofs by its fleet of agents and outside contributors. Thank you.",
    "source": f"Data: OpenGoat public record (data.pequalnp.com), {rng} · independent visualization · Narration: synthetic voice",
    "tags": tags, "panels": panels, "spots": spots, "shots": shots, "markets": market_rows, "since": f"{clock(pp)} PT", "posts": posts,
    "news": headlines,
}
json.dump(out, open(os.path.join(ROOT, "clip.json"), "w"), ensure_ascii=False, indent=1)
for h_ in headlines: print(f"  news {h_['when']} · {h_['program'] or 'no program'} · {h_['title']}")
print(f"peak {peak:.1f}h ({live(peak)} lasers) · previous post at {Hprev:.1f}h · now {H:.1f}h · new side kills {[round(k, 1) for k in new_kills]}")
for s in segments: print(f"  {s['v0']:5.1f}-{s['v1']:5.1f}s  hours {s['h0']:6.1f} -> {s['h1']:6.1f}{'  (cut)' if s['snap'] else ''}")
for c in spots: print(f"  spotlight {c['focus']}: zoom in to {c['zin']:.1f}s, card {c['cardOn']:.1f}-{c['cardOff']:.1f}s, zoom out from {c['zout']:.1f}s")
for c in shots: print(f"  shot {c['key']:5} {c['v0']:5.1f}-{c['v1']:5.1f}s ({c['v1'] - c['v0']:.1f}s){' cut' if c['cut'] else ''}: {json.dumps(c['target'])[:90]}")
print(f"  end card {end_start:.1f}-{end_start + hold:.1f}s · total {end_start + hold:.1f}s")
