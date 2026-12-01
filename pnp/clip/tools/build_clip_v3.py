"""Build a 16:9 clip.html (1920x1080) from the v3 page (pages/game.html, "P vs NP: the evidence so far", live at joelisjoel.org/pnp):
the same drawing code with only the field showing (the Proved zones, open conjectures, the attempts and their flips, faint × marks,
dependency chains, the question and its lean, the walls, target lines, the conditional meta-complexity band and the library shelf),
and overlays for the title, clock, tallies, captions, the date tag, a markets or X-posts panel and the end card.
The page's own panels (HUD, menus, control bar) are hidden; along the bottom (the last 108 px) runs the page's own scorecard,
kept up to date by its scoreboard() as the clock moves, with each side's experts (face, initials and name from the page's data).
The question leans as on the page (by how far each side's plans have climbed); the page's toy odds draw nothing here.
The camera follows clip.json: shots (2-5 s scenes that move to where the action is) and spotlights (zoom into a lemma, open its
story card, replay its key event), using the page's own pnpView, regionView, busy() and eventView().
The field is drawn at half size and scaled up 2x, so labels, dots and lines read on a phone held landscape.
The page uses system fonts (no third-party requests); the clip, a render, loads Big Shoulders Display and IBM Plex Mono as before.
Usage: python3 tools/build_clip_v3.py <game.html> <out clip.html>      (CLIP_SCORE=0 leaves the scorecard out)
"""
import os, sys

src, out = sys.argv[1], sys.argv[2]
s = open(src, encoding="utf-8").read()

def sub(old, new, count=1):
    global s
    if s.count(old) != count:
        sys.exit(f"pattern found {s.count(old)} times, expected {count}: {old[:70]}")
    s = s.replace(old, new)

# header, caption band and score strip (px in the frame); the field takes the rest, drawn at 1/SC size and scaled up
SCORE = os.environ.get("CLIP_SCORE", "1") != "0"
HDR, CAP, STRIP = (144, 138, 108) if SCORE else (156, 156, 0)
CARD_W = 640                                                   # the story card in spotlights, on the right
FIELD_H, SC = 1080 - HDR - CAP - STRIP, 2
CAP_FONT = "600 38px/1.17" if SCORE else "600 40px/1.22"     # three lines fit the band

# fonts for the render (the page itself loads none)
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
         '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600&display=swap">\n')
sub('<meta name="claude:viewport-fit-sides" content="cover">\n', '<meta name="claude:viewport-fit-sides" content="cover">\n' + FONTS)

# the field: a fixed 1920 x FIELD_H box, drawn at 1/SC size and scaled up (every label, dot and line SC times larger); its frame is the whole box
sub("const TZ = 'America/Los_Angeles',", f"const CLIP = {{ w: 1920, h: {FIELD_H}, sc: {SC} }}, TZ = 'America/Los_Angeles',")
sub("const CW = canvas.clientWidth, CH = canvas.clientHeight, dpr = cappedDpr();",
    "const CW = CLIP.w / CLIP.sc, CH = CLIP.h / CLIP.sc, dpr = cappedDpr() * CLIP.sc; canvas.style.width = `${CLIP.w}px`; canvas.style.height = `${CLIP.h}px`;")
sub("const fr = frameRect(CW, CH), W = fr.w,", "const fr = { x: 0, y: 0, w: CW, h: CH }, W = fr.w,")
sub("ro.observe(canvas); ro.observe($('#hud')); ro.observe($('#controls'));", "")    # a fixed frame: no relayout mid-render

# labels a little larger again for a phone screen (on top of the 2x)
sub("'500 9.5px \"IBM Plex Mono\", ui-monospace, monospace', c.muted", "'500 11.5px \"IBM Plex Mono\", ui-monospace, monospace', c.muted")   # likelier true
sub("`600 ${small ? 8.5 : 10}px \"IBM Plex Mono\"", "`600 10px \"IBM Plex Mono\"")                                                # PROVED · … (fills its zone)
sub("`600 ${small ? 9.5 : 10.5}px \"Inter\"", "`600 12.5px \"Inter\"")                                                             # column names
sub("const f = small ? 8.5 : 10, zw", "const f = 11, zw")                                                                         # the bands' labels
sub("const bt = Math.max(24, H * 0.1),", "const bt = Math.max(24, H * 0.12),")                                                        # room for two band labels
sub("if (R) { const f = small ? 8.5 : 10, y = by + (small ? 22 : 40);", "if (R) { const f = 10, y = by + 42;")                      # the question's gauge
# what each target line is missing: the page's short phone wording, drawn with the flip labels, over the lemmas and refutations
sub("label(proves ? '≡ P = NP' : (geo.small ? GAPSHORT : GAPTXT)[id], mx, my, `600 ${geo.small ? 9 : 10.5}px \"Inter\", system-ui, sans-serif`, colr, 'center');",
    "later.push([proves ? '≡ P = NP' : GAPSHORT[id], mx, my, colr, 1]);")
sub("label(txt, x, y, `600 ${geo.small ? 9.5 : 11}px \"Inter\", system-ui, sans-serif`, colr, 'center');", "label(txt, x, y, '600 12px \"Inter\", system-ui, sans-serif', colr, 'center');")
# column names drawn after the dependency chains, so a thin column's chain doesn't strike through its name
ropes = next(l for l in s.split("\n") if "label(cl.name," in l) + "\n"
sub(ropes, "")
sub("    // links\n", ropes + "    // links\n")
# refutations in the bands: a ring that reads at phone size (the page draws it 2-7 px, 1 px thick)
sub("ctx.strokeStyle = c.nl; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(SX[at.v], SY[at.v], 2 + 5 * (1 - k), 0, 7);",
    "ctx.strokeStyle = c.nl; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(SX[at.v], SY[at.v], 2.5 + 6 * (1 - k), 0, 7);")
sub("label('target', SX[i] + radius(i) * rz + 5, SY[i] - (portrait ? 9 : 0), '600 10px \"Inter\"",
    "label('target', SX[i] + radius(i) * rz + 5, SY[i] - (portrait ? 9 : 0), '600 12px \"Inter\"")
sub("label('the question', bx, by + 23, '600 11px \"Inter\"", "label('the question', bx, by + 24, '600 12.5px \"Inter\"")

# a hook for the renderer: set the record minute and the camera, draw, and return the clock, the tallies and the question's lean
sub("    if (document.fonts) document.fonts.ready.then(() => draw());\n    ready = true;\n",
    "    if (document.fonts) document.fonts.ready.then(() => draw());\n"
    "    // the camera, from clip.json: a shot moves to a named part of the field (the page's regionView), to the busiest part of a\n"
    "    // stretch of the record (the page's busy()), or to fit some lemmas; a cut jumps, other moves ease over up to 0.8 s.\n"
    "    // A spotlight zooms into a lemma, a tap opens its story card, the card closes just before its key event, the camera frames\n"
    "    // the event (the page's eventView: a flip from the lemma over the question to what refuted it), then zooms back out.\n"
    "    autoCam = false;\n"
    "    let spotS = null, shotS = null; const ID = { k: 1, x: 0, y: 0 }, FULL = { x0: 0, y0: 0, w: geo.W, h: geo.H };\n"
    f"    const SPOT_K = 4, SPOT_REGION = {{ x0: 0, y0: 0, w: {(1920 - CARD_W - 44) // SC}, h: {FIELD_H // SC} }};\n"
    "    const shotView = (t) => { if (!t || t === 'wide') return ID; if (typeof t === 'string') return regionView(t, FULL);\n"
    "      if (t.busy) return shotView(busy(t.busy[0] * 60, t.busy[1] * 60)[t.rank || 0] || 'wide');\n"
    "      if (t.fit) { const ps = t.fit.filter((id) => byId.has(id) && visible[byId.get(id)] && X[byId.get(id)] != null); if (!ps.length) return t.or ? shotView(t.or) : ID;\n"
    "        if (t.q) ps.push(toXY(ballU, 0.5)); const v = pnpView.fit(ps, FULL, 70, t.k || 2.6); return v.k < 1.25 && t.or ? shotView(t.or) : v; }\n"
    "      return ID; };\n"
    "    window.__clip = { maxMin, height: () => geo.H * CLIP.sc, setT(t, snap, sp, v, shot) {\n"
    "      T = Math.max(0, Math.min(maxMin, t)); update(!!snap, 1 / 30);\n"
    "      let cam = ID, tapAt = null;\n"
    "      if (sp) { const i = byId.get(sp.focus); shotS = null;\n"
    "        if (!spotS || spotS.id !== sp.focus + sp.v0) spotS = { id: sp.focus + sp.v0, from: { ...view }, inV: pnpView.at(i, SPOT_K, SPOT_REGION) || ID, actV: null, card: false };\n"
    "        if (v >= sp.cardOff && !spotS.actV) spotS.actV = eventView(i, FULL, 100);\n"
    "        if (v < sp.zin) cam = lerpView(spotS.from, spotS.inV, ease((v - sp.v0) / (sp.zin - sp.v0)));\n"
    "        else if (v < sp.cardOff) cam = spotS.inV;\n"
    "        else if (v < sp.zout) cam = lerpView(spotS.inV, spotS.actV, ease((v - sp.cardOff) / 0.7));\n"
    "        else cam = lerpView(spotS.actV, ID, ease((v - sp.zout) / (sp.v1 - sp.zout)));\n"
    "        const card = v >= sp.cardOn && v < sp.cardOff; if (card !== spotS.card) { spotS.card = card; if (card) openStory(i); else closeStory(); }\n"
    "        if (v >= sp.tap && v < sp.tap + 0.6) tapAt = { i, q: (v - sp.tap) / 0.6 };\n"
    "      } else {\n"
    "        if (spotS) { spotS = null; closeStory(); }\n"
    "        if (shot) { if (!shotS || shotS.key !== shot.key) shotS = { key: shot.key, from: shot.cut ? null : { ...view }, to: shotView(shot.target) };\n"
    "          cam = shotS.from ? lerpView(shotS.from, shotS.to, ease((v - shot.v0) / Math.max(0.05, Math.min(0.8, (shot.v1 - shot.v0) / 2)))) : shotS.to; }\n"
    "      }\n"
    "      setView(cam, false); draw();" + (" scoreboard();" if SCORE else "") + "\n"
    "      const tp = document.getElementById('clipTap'); if (tp) { tp.hidden = !tapAt; if (tapAt && X[tapAt.i] != null) { const [x, y] = toScreen(X[tapAt.i], Y[tapAt.i]), z = 34 + 110 * tapAt.q;\n"
    f"        Object.assign(tp.style, {{ left: `${{x * CLIP.sc - z / 2}}px`, top: `${{{HDR} + y * CLIP.sc - z / 2}}px`, width: `${{z}}px`, height: `${{z}}px`, opacity: String(1 - tapAt.q) }}); }} }}\n"
    "      const c = counts();   // the page's own tallies: proved on each side, open conjectures, proved in the library and in the conditional band\n"
    "      return { when: `${whenPT(t0 + T * 60000)} PT`, hour: T / 60, tallies: { Eq: c.eq, Open: c.open, Lib: c.lib, Cond: c.cond, Neq: c.neq }, knot: ballU,\n"
    "        reach: R && { neq: R.neq, eq: R.eq, goal: R.goal, by: R.by, gut: R.gut && { median: R.gut.median, n: R.gut.n }, rungs: R.rungs, rungsAll: R.rungsAll, walls: R.walls, wallsAll: R.wallsAll, targets: R.targets, targetsAll: R.targetsAll, open: R.open, longest: R.longest },\n"
    "        score: document.querySelector('.score .board')?.innerText.replace(/\\s+/g, ' ').trim() };\n"
    "    } };\n"
    + ("    // the score strip: the page's scorecard (in its People panel) moved out to the frame; each expert's name under the face,\n"
       "    // from the page's expert data; the score's label from the scorecard's own\n"
       "    document.body.append($('.score'));\n"
       "    for (const [s, sel] of [['-1', '#coachesEq'], ['1', '#coachesNeq']]) $(sel).querySelectorAll('.face').forEach((b, k) => { const co = COACHES[s][k]; if (!co) return;\n"
       "      const w = el('div', { class: 'coach' }); b.replaceWith(w); w.append(b, el('span', { class: 'cn', text: co.name })); });\n"
       "    { const m = ($('.score').getAttribute('aria-label') || '').match(/^[^:]*:\\s*([^,]+)/); if (m) $('.mid').append(el('span', { class: 'slab', text: m[1] })); }\n"
       if SCORE else "")
    + "    ready = true;\n")

overlay = f"""
<style>
:root {{ --f-body: "Inter", system-ui, sans-serif; --f-mono: "IBM Plex Mono", ui-monospace, monospace; --vz-sans: var(--f-body); --vz-mono: var(--f-mono); }}
html, body {{ width: 1920px; height: 1080px; margin: 0; overflow: hidden; background: var(--bg); }}
#hud, #side, #controls, #loading, #tip {{ display: none !important; }}
#field.vz-canvas {{ position: absolute; inset: auto; left: 0; top: {HDR}px; cursor: default; }}
#clipHdr {{ position: absolute; left: 0; top: 0; width: 1920px; height: {HDR}px; padding: 12px 44px 0; display: grid; gap: 4px; align-content: start; z-index: 3; }}
#clipHdr .eb {{ font: 500 19px/1.2 var(--f-mono); letter-spacing: 0.07em; text-transform: uppercase; color: var(--muted); white-space: nowrap; }}
#clipHdr .row {{ display: flex; justify-content: space-between; align-items: center; gap: 24px; }}
#clipHdr h1 {{ font: 800 64px/0.95 var(--f-display); margin: 0; letter-spacing: 0.01em; }}
#clipHdr .clock {{ text-align: right; font: 600 30px/1.1 var(--f-mono); font-variant-numeric: tabular-nums; }}
#clipHdr .clock small {{ display: block; font: 500 20px/1.3 var(--f-mono); color: var(--muted); }}
#clipHdr .tal {{ display: grid; grid-template-columns: repeat(5, auto); justify-content: space-between; gap: 16px; align-items: baseline; font: 600 24px/1.1 var(--f-display); letter-spacing: 0.03em; white-space: nowrap; }}
#clipHdr .tal span:nth-child(n+2):nth-child(-n+4) {{ text-align: center; color: var(--muted); }}
#clipHdr .tal span:nth-child(5) {{ text-align: right; }}
#clipHdr .tal b {{ font-size: 34px; font-variant-numeric: tabular-nums; color: var(--fg); }}
#clipHdr .tal .eq b {{ color: var(--eq); }} #clipHdr .tal .neq b {{ color: var(--neq); }}
#clipCap {{ position: absolute; left: 0; bottom: {STRIP}px; width: 1920px; height: {CAP}px; display: grid; place-items: center; padding: 0 110px; z-index: 3; background: var(--bg); }}
#clipCap p {{ margin: 0; max-width: 1700px; font: {CAP_FONT} var(--f-body); text-align: center; text-wrap: balance; }}
#clipTag {{ position: absolute; left: 50%; bottom: {STRIP + CAP + 12}px; transform: translateX(-50%); z-index: 3; white-space: nowrap;
  font: 700 27px/1 var(--f-mono); letter-spacing: 0.06em; text-transform: uppercase; color: #0b0f0e; background: var(--hot);
  padding: 11px 22px 10px; border-radius: 999px; box-shadow: 0 0 0 4px var(--bg); }}
#clipPanel {{ position: absolute; left: 50%; top: {HDR + FIELD_H // 2}px; transform: translate(-50%, -50%); width: 1300px; z-index: 3;
  padding: 36px 46px 26px; border-radius: 20px; background: rgba(9, 12, 11, 0.94); border: 1px solid var(--rule); }}
#clipPanel h3 {{ font: 700 24px/1.2 var(--f-mono); letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted); margin: 0 0 16px; }}
#clipPanel .mk {{ display: grid; grid-template-columns: 1fr auto; gap: 4px 28px; align-items: baseline; margin: 0 0 24px; padding: 6px 14px; border-radius: 12px; border: 2px solid transparent; }}
#clipPanel .mk.on {{ border-color: var(--amber); }}
#clipPanel .mk.off, #clipPanel h3.off {{ visibility: hidden; }}
#clipPanel .mk .q {{ font: 600 36px/1.25 var(--f-body); }}
#clipPanel .mk .q small {{ display: block; font: 500 22px/1.4 var(--f-mono); color: var(--muted); }}
#clipPanel .mk .v {{ font: 800 62px/1 var(--f-display); font-variant-numeric: tabular-nums; text-align: right; }}
#clipPanel .mk .v small {{ display: block; font: 600 23px/1.3 var(--f-mono); color: var(--muted); }}
#clipPanel .news {{ margin: 0 0 20px; padding: 10px 16px; border-radius: 12px; border: 2px solid transparent; }}
#clipPanel .news.on {{ border-color: var(--amber); }} #clipPanel .news.off {{ visibility: hidden; }}
#clipPanel .news span {{ font: 500 22px/1.3 var(--f-mono); color: var(--muted); }}
#clipPanel .news p {{ font: 600 33px/1.3 var(--f-body); margin: 6px 0 0; text-wrap: balance; }}
#clipPanel .post {{ margin: 0 0 26px; }}
#clipPanel .post b {{ font: 700 31px/1.3 var(--f-body); }}
#clipPanel .post span {{ font: 500 23px/1.3 var(--f-mono); color: var(--muted); margin-left: 12px; }}
#clipPanel .post p {{ font: 500 34px/1.35 var(--f-body); margin: 8px 0 0; }}
#clipCard {{ position: absolute; inset: 0 0 {STRIP}px 0; z-index: 4; display: grid; place-items: center; text-align: center; padding: 0 180px; background: rgba(9, 12, 11, 0.9); }}
#clipCard h2 {{ font: 800 96px/1 var(--f-display); margin: 0 0 34px; text-wrap: balance; }}
#clipCard h2 .eq {{ color: var(--eq); }} #clipCard h2 .neq {{ color: var(--neq); }}
#clipCard .lean {{ font: 500 40px/1.35 var(--f-body); margin: 0 0 30px; color: var(--fg); text-wrap: balance; }}
#clipCard .invite {{ font: 700 46px/1.3 var(--f-body); margin: 0; color: var(--amber); text-wrap: balance; }}
#clipCard .credit {{ font: 500 30px/1.35 var(--f-body); margin: 34px 0 0; color: var(--fg); text-wrap: balance; }}
#clipCard .src {{ font: 500 23px/1.4 var(--f-mono); color: var(--muted); margin-top: 22px; }}
/* spotlights: the page's own story card, on the right of the field, scaled for 1920x1080; a tap ripple (amber: look here) where the finger lands */
html body .story {{ position: absolute; top: {HDR + 14}px; right: 24px; left: auto; bottom: auto; width: {CARD_W}px; max-width: none; max-height: {FIELD_H - 28}px; overflow: hidden;
  padding: 24px 30px 20px; border-radius: 18px; font-size: 24px; line-height: 1.4; z-index: 5; background: rgba(17, 24, 21, 0.97); backdrop-filter: none; }}
html body .story .vz-x, html body .story .st-acts, html body .story .st-ex, html body .story .st-ext, html body .story .peekbar,
html body .story .st-plain, html body .story .st-note, html body .story .st-open {{ display: none; }}
html body .story .st-id {{ font-size: 21px; margin-right: 0; }} html body .story .st-where {{ font-size: 38px; margin: 4px 0 12px; }} html body .story .st-title {{ font-size: 26px; }}
html body .story h4 {{ font-size: 19px; margin: 18px 0 6px; }} html body .story ul {{ padding-left: 28px; }} html body .story .lk {{ font-size: 22px; min-height: 0; padding: 2px 0; }} html body .story .lk b {{ font-size: 20px; }} html body .story q {{ font-size: 21px; }}
#clipTap {{ position: absolute; z-index: 6; border: 4px solid var(--amber); border-radius: 50%; box-shadow: 0 0 0 6px rgba(255, 181, 71, 0.25), 0 0 24px rgba(255, 181, 71, 0.5); pointer-events: none; }}
</style>""" + (f"""
<style>
/* the page's scorecard as a strip along the bottom: each side's score beside the label in the middle, its experts next to it */
html body .score {{ position: absolute; left: 0; bottom: 0; width: 1920px; height: {STRIP}px; margin: 0; padding: 0 44px; z-index: 3;
  display: grid; align-items: center; background: var(--card); border-top: 1px solid var(--rule); }}
html body .score .board {{ grid-template-columns: 1fr auto 1fr; gap: 28px; align-items: center; }}
html body .score .team {{ display: grid; grid-template-areas: ". faces nm pts" ". faces fd pts"; grid-template-columns: 1fr auto auto auto;
  align-items: center; gap: 0 24px; padding: 0; background: none; border: 0; border-radius: 0; text-align: right; }}
html body .score .team.neq {{ grid-template-areas: "pts nm faces ." "pts fd faces ."; grid-template-columns: auto auto auto 1fr; text-align: left; }}
html body .score .team .nm {{ grid-area: nm; align-self: end; font: 800 38px/1 var(--f-display); letter-spacing: 0.03em; }}
html body .score .team .fd {{ grid-area: fd; align-self: start; font: 500 22px/1.3 var(--f-mono); }}
html body .score .team .fd b {{ color: var(--fg); font-weight: 600; }}
html body .score .team .pts {{ grid-area: pts; font: 800 86px/0.9 var(--f-display); }}
html body .score .team .faces {{ grid-area: faces; display: flex; flex-wrap: nowrap; gap: 18px; margin-right: 8px; }}
html body .score .team.neq .faces {{ margin: 0 0 0 8px; }}
html body .score .coach {{ display: grid; justify-items: center; gap: 5px; }}
html body .score .face {{ width: 54px; height: 54px; border-width: 3px; font: 800 23px/1 var(--f-display); cursor: default; }}
html body .score .coach .cn {{ font: 500 19px/1.1 var(--f-body); color: var(--muted); white-space: nowrap; }}
html body .score .mid {{ display: grid; place-items: center; min-width: 0; padding: 0; }}
html body .score .mid > :not(.slab):not(.gut) {{ display: none; }}
html body .score .mid .slab {{ max-width: 300px; font: 600 15px/1.25 var(--f-mono); letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted); text-align: center; text-wrap: balance; }}
/* the agents' gut vote, from the page's scorecard: the label, the median chance that P = NP, the count */
html body .score .mid .slab {{ order: -1; white-space: nowrap; }}
html body .score .mid .gut {{ display: grid; justify-items: center; margin-top: 5px; padding-top: 4px; border-top: 1px solid var(--rule); min-width: 280px; }}
html body .score .mid .gut .gl {{ font: 600 14px/1.2 var(--f-mono); letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted); }}
html body .score .mid .gut b {{ font: 800 26px/1.05 var(--f-display); color: var(--mk-gut); letter-spacing: 0.02em; }}
html body .score .mid .gut .gn {{ font: 500 14px/1.2 var(--f-mono); color: var(--muted); }}
</style>""" if SCORE else "") + """
<div id="clipHdr">
  <div class="eb">An AI agent fleet is attacking P vs NP in public · pequalnp.com record</div>
  <div class="row"><h1><span style="color:var(--eq)">P = NP</span> vs <span style="color:var(--neq)">P ≠ NP</span></h1><div class="clock" id="clipClock"></div></div>
  <div class="tal"><span class="eq" style="color:var(--eq)">◀ proved P = NP <b id="tEq">0</b></span><span>open conjectures <b id="tOpen">0</b></span><span>library <b id="tLib">0</b></span><span>conditional (meta) <b id="tCond">0</b></span><span class="neq" style="color:var(--neq)"><b id="tNeq">0</b> proved P ≠ NP ▶</span></div>
</div>
<div id="clipCap"><p id="clipCapText"></p></div>
<div id="clipTag" hidden></div>
<div id="clipPanel" hidden></div>
<div id="clipCard" hidden></div>
<div id="clipTap" hidden></div>
"""
sub('<canvas id="field"', overlay + '\n<canvas id="field"')
open(out, "w", encoding="utf-8").write(s)
print("wrote", out, len(s))
