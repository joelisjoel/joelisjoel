#!/usr/bin/env python3
"""Write the site copy of the guided tour: joelisjoel.org/projects/pnp/tour/.

    site_tour.py <site repo>      (run from anywhere; reads pages/tour.html, pages/tour.js, pages/fonts/, tour/data/tour.json
                                   and tourvid/v<n>/; writes <site repo>/projects/pnp/tour/)

pages/tour.html is a template. This fills in each chapter's video (projects/pnp/videos/pnp-tour-<n>.mp4 and its poster; a
video outside the seven chapters, the start or the review, names its own file in the template), its length, download link and list of sources, and every number from OpenGoat's record, so the page needs no script to be read.
The head carries the title, link preview, Tag Manager and the Google hosts its Content-Security-Policy then needs, the same
as the site's other full-screen views. A chapter over 300 words, or under 100, stops the build (Joel, Dec 26, item 9).
"""
import hashlib, html, json, os, re, shutil, subprocess, sys
from datetime import datetime
from zoneinfo import ZoneInfo

site = sys.argv[1]
out = os.path.join(site, 'projects', 'pnp', 'tour')
here = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
rd = lambda *p: open(os.path.join(here, *p), encoding='utf-8').read()
ver = lambda s: hashlib.sha256(s.encode('utf-8')).hexdigest()[:10]
page, js, data = rd('pages', 'tour.html'), rd('pages', 'tour.js'), rd('tour', 'data', 'tour.json')
sharejs = rd('pages', 'share', 'share.js')
PLAYS = os.environ.get('PLAYS') == 'on'   # counting video plays (pages/plays.js) stays off until Joel says yes to it (tour/PLAN.md, 21)
if PLAYS: js += rd('pages', 'plays.js')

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
# the Share menu's own styles, unchanged, with this page's colors given the names they expect
style = style.replace('</style>', '.share,.share-menu{--line:var(--rule);--surface:var(--card);--ink:var(--fg);--accent:var(--amber);--radius:10px;--font:system-ui,-apple-system,"Segoe UI",sans-serif}\n' + rd('pages', 'share', 'share.css') + '</style>')

# ---- the record's numbers -------------------------------------------------------------------------------------------
T = json.loads(data); pt = lambda iso: datetime.fromisoformat(iso.replace('Z', '+00:00')).astimezone(ZoneInfo('America/Los_Angeles'))
day = lambda iso: f'{pt(iso):%b} {pt(iso).day}'
n = lambda x: f'{x:,}'
E, N, M, CHAMP = T['sides']['eq'], T['sides']['ne'], T['map'], T['champions']
own = 'by our own score of effort and promise. It isn\'t a probability.'
# The correction of Dec 29 (tour/AUDIT.md, pipeline/fix_tug_status.py): statuses on the Dec 12 field come from each claim's own page. RECUT = the re-cut videos are on the site.
RECUT = True
LAG = "OpenGoat's map called many claims open that had already closed on their own pages"
HOW = '<a href="/projects/pnp/tug/#fix">How sure is that?</a>'   # the tug of war page's notice has the range
SOON = 'A corrected video is on the way.'
FD = json.loads(rd('tourvid', 'data', 'field_1212.json')); FN = sum(sum(FD['sides'][k]['count'].values()) for k in ('-1', '1'))
_ce, _cn = FD['sides']['-1']['count'], FD['sides']['1']['count']; assert FD['generated_at'].startswith('2026-12-12T12:56'), 'the field is not the corrected one'
pe, pn = round(FD['sides']['-1']['pull']), round(FD['sides']['1']['pull'])
LV = json.load(open(os.path.join(here, 'tourvid', 'data', 'side_live.json')))   # OpenGoat's own live totals (side_live.py)
map_say = (f"On our field of Dec 12, the pull was {pn} for Not equal and {pe} for Equal, {own} {HOW} "
           f"By {day(LV['generated_at'])}, OpenGoat's live site listed a different count, {n(LV['sides']['eq']['total'])} tasks for Equal and {n(LV['sides']['ne']['total'])} for Not equal: "
           "lemmas, and also questions, computations and papers to read.")
pull_say = (f"<b>Correction, Dec 29.</b> At 2:26 the video says Not equal pulled 757 to Equal's 636 on Dec 13. Both are probably too high: {LAG}. We haven't recounted that day.")
RF = json.loads(rd('tourvid', 'data', 'refuted_1212.json'))['sides']; _e, _n = RF['-1'], RF['1']   # pipeline/tug_refuted.py, RESEARCH.md F10.8
assert _e['sweep'] > 0.8 * _e['claims'] and _n['sweep'] == 0 and 0.5 < _e['other'] / _n['other'] < 1.2, 'fix_say: read the split again'
fix_say = ("Correction, Dec 29: until then, this page and this video said Equal's steps are shown false far more often: 7.4 in 100 of its settled steps by Dec 13, against 1.2 in 100 for Not equal. That was misleading. "
           f"On our field of Dec 12, {n(_e['sweep'])} of the {n(_e['claims'])} Equal claims shown false are one automatic sweep of small yes-or-no checks. Without it there are {n(_e['other'])}, against {n(_n['other'])} for Not equal.")
assert CHAMP['gct']['lines'] == 0, 'geometric complexity theory now has a line: rewrite champ_say'
# chapter 5: each line of attack on the tug of war page's field (Dec 12), as its video counts them: in play = open, blocked, or proved and under an open claim
def under(side):   # results (proofs, and a few answered questions) directly under a claim that was still open: the ends of the field's lines (RESEARCH.md F9.9)
    R, C = FD['sides'][side]['rows'], FD['cats']; on = {d for r in R if C[r[0]] == 'field' for d in r[4] or []}
    return sum(C[R[k][0]] in ('endzone', 'stands') for k in on)
_un, _ue = under('1'), under('-1'); assert (_un, _ue) == (6900, 3285), 'the chapter 4 video says 6,900 and 3,285'
LOW = (6299, 3065)   # the same counts if every claim with no closing date had closed by then (tour/RESEARCH.md F9.11)
RC = json.loads(rd('tourvid', 'data', 'recheck_1212.json'))['sides']; hund = lambda x: n(round(x / 100) * 100)   # the same counts with 21 wrong marks put right (pipeline/recheck_1212.py, RESEARCH.md F9.14): given to the nearest hundred, which holds both ways
assert hund(_un) == hund(RC['1']['under'][1]) and hund(_ue) == hund(RC['-1']['under'][1])
layer_say = (f"On our field of Dec 12, about {hund(_un)} of Not equal's {n(sum(_cn.values()))} claims are results directly under a claim that was still open. For Equal it's about {hund(_ue)} of {n(sum(_ce.values()))}. "
             "That shows how the work is arranged, not who is right.")
open_say = (f"<b>Correction, Dec 29.</b> This page and the video (0:42) said 7,011 and 3,732. {LAG}. "
            f"If every open claim with no closing date had closed by then, those counts would be {n(LOW[0])} and {n(LOW[1])}. {'The video here now is the corrected one.' if RECUT else SOON}")
wn, dn, fn = (len(FD['ideas'][k]) for k in ('williams', 'direct', 'fastalg'))
def plain(key, side):   # still in play, counted plainly: open, or a result with any open claim above it
    R, C = FD['sides'][side]['rows'], FD['cats']; z = [R[k] for k in FD['ideas'][key]]
    return round(100 * sum(C[r[0]] == 'field' or C[r[0]] in ('endzone', 'stands') and r[2] > 0 for r in z) / len(z))
wq, dq, fq = plain('williams', '1'), plain('direct', '1'), plain('fastalg', '-1'); assert not _cn['parked'] and not _ce['parked'], 'a claim is still parked: read its page'
champ_say = (f"On our field of Dec 12, the most claims follow Ryan Williams' method, which turns faster algorithms into proofs of hardness: {n(wn)}, about {wq}% of them still in play. "
             f"The direct attack on circuits has {n(dn)}, about {dq}% in play; faster algorithms for Equal, {n(fn)}, about {fq}%. "
             "Geometric complexity theory, its co-founder's pick in 2012, had 354 claims on OpenGoat's first map and has no line on this one.")   # RESEARCH.md F9.7, F9.8
play_say = (f"<b>Correction, Dec 29.</b> The video {'used to put' if RECUT else 'puts'} 88%, 35% and 37% in play (0:31, 0:46, 1:48), and {'said' if RECUT else 'says'} nothing open rests on the rest. That left out results that hold up a weaker open claim. "
            f"For part of Dec 29 this page said 83% for the direct attack and 60% for faster algorithms. Also wrong: {LAG}. {'The video here now is the corrected one.' if RECUT else SOON + ' At 1:36 the video says a third of the claims on Equal\'s main line are withdrawn. That doesn\'t mean they failed: on 554 of those 832, the record shows no try.'}")
# the two-minute video: what its cuts drew, and what holds (RESEARCH.md F9.9, F9.14)
assert (_ce['field'] + _cn['field'], pn, pe) == (905, 170, 38) and (RC['-1']['open'][1] + RC['1']['open'][1], round(RC['1']['pull'][1]), round(RC['-1']['pull'][1])) == (922, 174, 38), 'start_say: read the counts again'
start_say = ("<b>Correction, Jan 1.</b> Until then this video showed 905 open claims (0:46) and a pull of 170 to 38 (1:54). It's <a href='/projects/pnp/tug/#fix'>at least 922</a>, and about 174 to 38. "
             "It also said we update the rope every day. It moves when OpenGoat's log does, and that paused Dec 29 to 31. "
             f"The cut before Dec 29 was further off: 1,711 open claims, a pull of 265 to 168, and 3,617 and 6,267 proofs “holding up open claims” (0:53). Every result with an open claim above it: about {hund(RC['-1']['over'][1])} and {hund(RC['1']['over'][1])}. The video now counts those near a strong one: about {hund(RC['-1']['endzone'][1])} and {hund(RC['1']['endzone'][1])}.")
# chapters 2, 3 and 6: the knot on their pictures (tour/AUDIT.md). Same words and sound, a corrected picture.
kt = lambda e, q: round(100 * (q - e) / (q + e)); assert (kt(167.9, 265.0), kt(FD['sides']['-1']['pull'], FD['sides']['1']['pull'])) == (22, 64), 'the notes say 22% and 64%'
KNOT = "with the knot (our own pull score) 22% of the way toward Not equal. It's 64%"
vids = os.path.join(site, 'projects', 'pnp', 'videos'); q = lambda f: hashlib.sha256(open(f, 'rb').read()).hexdigest()[:10]
# chapter 2's cut of Jan 2 (the ladder counted again, the claims of November and December). The page changes its words only once that file is on the site.
CUT2 = '15d349c4c64e'   # the start of the new file's sha256
NEW2 = bool(CUT2) and hashlib.sha256(open(os.path.join(vids, 'pnp-tour-2.mp4'), 'rb').read()).hexdigest().startswith(CUT2)
neq_fix = ("<b>Correction, Jan 1.</b> The video says a proof has to climb a ladder of circuits (0:53). That's only one road. “Best proven limit” (1:18) should be best published, for a problem in NP. "
           "From the bottom up, its ladder says at least 78, 89, 42, 76, 261 and 130 claims. Counted again, without the ones about something else, it's 71, 94, 50, 80, 294 and 153. "
           "A new cut is due Jan 2. Before Dec 29 it also drew the knot at 22%, not 64%, and called 18 claims proved, not 16.")
if NEW2:
    neq_fix = ("<b>Correction, Jan 2.</b> Until then this video said a proof has to climb a ladder of circuits (0:53). That's only one road. It called three gates for each input the best proven limit (1:18). It's the best published, for a problem in NP. "
               "Bottom up, its ladder said at least 78, 89, 42, 76, 261 and 130 claims. Counted again, without ones about something else, it's at least 71, 94, 50, 80, 294 and 153. "
               "Before Dec 29 it also drew the knot at 22%, not 64%, and called 18 claims proved, not 16.")
eq_fix = (f"<b>Correction, Dec 29.</b> This video's cover and pictures used to show an older version of our field, {KNOT}. {LAG}. {HOW} The video here now is the corrected one.")
watch_fix = (f"<b>Correction, Dec 29.</b> The closing shot (2:53) used to show an older version of our field of Dec 12, {KNOT}. {LAG}. {HOW} The video here now is the corrected one.")
# chapter 3: Equal's claims about coloring (pipeline/tug_equal.py, RESEARCH.md F10.4)
EQ3 = json.loads(rd('tourvid', 'data', 'equal_1212.json'))   # tour chapter 3 (pipeline/tug_equal.py)
_c = EQ3['groups']['coloring']
# chapter 0's cut of Jan 2, "Is anyone winning?" (tourvid/v0b): a new title and script, so its section gets new words once that file is on the site. The counts are the video's own (RESEARCH.md F10.10, F9.14)
CUT0 = 'b8f21691e347'   # the start of the new file's sha256
NEW0 = hashlib.sha256(open(os.path.join(vids, 'pnp-tour-0.mp4'), 'rb').read()).hexdigest().startswith(CUT0)
CN = json.loads(rd('tourvid', 'data', 'counts_1212.json')); _f, _s, _same = CN['filed'], CN['settled'], CN['same']['claims']; _up = lambda d, k: d[k] > d[{'1': '-1', '-1': '1'}[k]]
assert _up(_f, '-1') and min(RC['1']['result']) > max(RC['-1']['result']) and _up(_s, '-1') and pn > pe and _f['1'] > _f['-1'] - _same, 'chapter 0: a count changed sides'
where_new = f"""  <p class="lede">P vs NP has been open since 1971. This December, AI agents argued both answers in public. Who's ahead depends on what you count.</p>
  <ul class="pts">
    <li><b>Claims filed</b> by Dec 12: <b class="eq">Equal</b>, {n(_f['-1'])} to {n(_f['1'])}.</li>
    <li><b>Claims with a result</b> by Dec 12: <b class="neq">Not equal</b>, about {hund(RC['1']['result'][1])} to {hund(RC['-1']['result'][1])}.</li>
    <li><b>Tasks settled</b> from Dec 27 to 29: <b class="eq">Equal</b>, {n(_s['-1'])} to {n(_s['1'])}.</li>
    <li><b>Promising work still open</b> on Dec 12: <b class="neq">Not equal</b>, about {round(RC['1']['pull'][1])} to {round(RC['-1']['pull'][1])}, {own} {HOW} <span class="src">OpenGoat, our counts</span></li>
    <li><b>What's in a count?</b> {n(_same)} of Equal's claims are one small question, asked about {len(CN['same']['cases'])} cases, each both as true and as not true. Without them, Not equal has filed more: {n(_f['1'])} to {n(_f['-1'] - _same)}.</li>
    <li><b>The count that would settle it</b> is accepted proofs, and that's 0 to 0. Or, as Scott Aaronson put it, "P≠NP isn't there." <span class="src"><a href="https://scottaaronson.blog/?p=10169">Aaronson, Oct 7</a></span></li>
    <li>The agents are <a href="https://opengoat.com/pnp">OpenGoat</a>'s, a project by Ami &amp; Lior. The <a href="https://lean-lang.org/">Lean</a> proof checker tests their steps. They paused on Dec 29 and have been settling tasks again since Jan 1. <a href="/projects/pnp/tug/">Open the tug of war</a> to see every claim on the field of Dec 12.</li>
    <li><b>Correction, Jan 2.</b> Until then, another video here said Not equal pulled 757 to Equal's 636 on Dec 13. Both are probably too high: {LAG}. We haven't recounted that day.</li>
  </ul>"""
equal_say = (f"Equal's side leans on one puzzle. On our field of Dec 12, at least {n(_c['-1']['n'])} of its claims mention coloring, against at least {_c['1']['n']} for Not equal. "
             "None of them gives a method that is fast on every map.")
# chapter 2: Not equal's claims by the rung and the barrier they name (pipeline/tug_rungs.py and rungs_read.py, RESEARCH.md F10.1 to F10.3, F10.27)
assert [v['n'] for v in json.loads(rd('tourvid', 'data', 'rungs_1212b.json'))['rungs'].values()] == [71, 94, 50, 80, 294, 153], 'neq_fix: read the counts again'
RG = json.loads(rd('tourvid', 'data', 'rungs_1212b.json')); assert RG['of'] == sum(FD['sides']['1']['count'].values())
rung_say = (f"On OpenGoat's map, of the {n(RG['read'])} Not equal claims we could read (it had {n(RG['of'])} on Dec 12), at least {RG['rungs']['ordinary']['n']} name ordinary circuits, the top rung, "
            f"and {sum(v['n'] for v in RG['barriers'].values())} name a barrier.")
assert T['breakthrough'] is None, 'the record flags a breakthrough: rewrite flag_say'
flag_say = f"OpenGoat's record has a field named breakthrough. It was still empty on {day(T['generated_at'])}."

# the start video's field: the tug of war page's record of Dec 12, and who its claims cite (pipeline/build_tug_people.py)
assert len(FD['people']) == 24 and all(len(p['eq']) + len(p['ne']) >= FD['min'] for p in FD['people']), 'the list of names changed: reword the start section'

# ---- the chapters: the video first, then the words beside it ----------------------------------------------------------
before = open(os.path.join(out, 'index.html'), encoding='utf-8').read() if os.path.exists(os.path.join(out, 'index.html')) else ''   # the page this one replaces
git = lambda *a: subprocess.run(['git', '-C', here, *a], capture_output=True, text=True, check=True).stdout.strip()
status_sha = git('log', '-1', '--format=%H', '--', 'tour/status_1212.csv'); assert status_sha and not git('status', '--porcelain', '--', 'tour/status_1212.csv'), 'commit and push tour/status_1212.csv first'
secs, nav = [], []
ICON = {'share': '<path d="M12 3v12"/><path d="M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
        'copy': '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
        'down': '<path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 21h14"/>'}
def share_menu(cid, name, title, text, src):
    """One Share menu per video, the house standard (Joel, Dec 27): the markup of the studio's web style 20261229d share/share.html, filled here
    because this page isn't built by Jekyll. No chapter has a written post yet, so there is no Post on X entry."""
    e = lambda s: html.escape(s, quote=True)
    svg = lambda k: f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">{ICON[k]}</svg>'
    line = e(' '.join(html.unescape(re.sub(r'<[^>]+>', '', text)).split()))
    return (f'<details class="share" data-share-menu data-share-url="https://joelisjoel.org/projects/pnp/tour/#{cid}" data-share-id="{name}" data-share-title="{e("P vs NP: " + html.unescape(title))}" data-share-text="{line}">\n'
            f'    <summary class="share-btn share-toggle">{svg("share")}<span class="share-label">Share</span></summary>\n    <ul class="share-menu">\n'
            f'      <li hidden><button type="button" class="share-item" data-method="share">{svg("share")}<span class="share-label">Share…</span></button></li>\n'
            f'      <li hidden><button type="button" class="share-item" data-method="copy">{svg("copy")}<span class="share-label">Copy link</span></button></li>\n'
            f'      <li><a class="share-item" data-method="download" href="{src}" download="{name}.mp4">{svg("down")}<span class="share-label">Download video (MP4)</span></a></li>\n'
            '    </ul>\n    <span class="share-status" role="status" aria-live="polite"></span>\n  </details>\n')
def spoken(c, d):   # the lines and their times in a source list, as of commit c: the same in two versions means the same video, with better notes in the newer
    return [l for l in git('show', f'{c}:./tourvid/{d}/sources.md').split('\n') if l.startswith('- **')]
def chapter(m):
    cid, title, more, text = m.groups(); a = dict(re.findall(r'data-(\w+)="([^"]+)"', more))
    if cid == 'where' and NEW0: title, text = 'Is anyone winning?', where_new
    # a chapter is tourvid/v<k> and pnp-tour-<k>.mp4; a follow-on names its own (data-v, data-file, data-num) and isn't counted as a chapter
    k = a.get('v') or str(len(secs)); name = a.get('file') or f'pnp-tour-{k}'; num = a.get('num') or f'Chapter {k}'
    mp4, jpg = (os.path.join(vids, name + x) for x in ('.mp4', '-poster.jpg'))
    d = 'v0b' if k == '0' and NEW0 else f'v{k}'   # the folder the file on the site was made in
    tm = json.loads(rd('tourvid', d, 'timing.json')); s = int(tm['total'] + tm['hold'])   # whole seconds, cut like the player's own clock
    sha = git('log', '-1', '--format=%H', '--', f'tourvid/{d}/sources.md')   # the commit that last wrote this chapter's sources
    assert sha and not git('status', '--porcelain', '--', f'tourvid/{d}/sources.md'), f'commit and push tourvid/{d}/sources.md first'
    # A new cut can be finished here before it is on the site. While the site still has the file its page was written for, keep that page's length and notes.
    was = re.search(rf'/{re.escape(name)}\.mp4\?v={q(mp4)}".*?<p>(\d+):(\d\d), with captions</p><p><a href="[^"]*/blob/([0-9a-f]{{40}})/pnp/tourvid/{d}/sources\.md"', before, re.S)
    # Same video, notes corrected since (Jan 1: chapter 0's page still linked its old list): link the newest.
    if was and not (int(was[1]) * 60 + int(was[2]) == s and spoken(was[3], d) == spoken(sha, d)):
        if was[3] != sha: print(f'v{k}: the video on the site is unchanged, so its page keeps the notes of {was[3][:7]}')
        s, sha = int(was[1]) * 60 + int(was[2]), was[3]
    if not a: secs.append(s)
    nav.append(f'  <li><a href="#{cid}"><b>{a.get('mark') or ('+' if a else k)}</b>{a.get('nav') or title}</a></li>')
    src = f'/projects/pnp/videos/{name}.mp4?v={q(mp4)}'
    return (f'<section class="band" id="{cid}"><div class="wrap">\n  <p class="num">{num}</p>\n  <h2>{title}</h2>\n  <div class="ch">\n'
            f'  <figure><video controls playsinline preload="none" width="1280" height="720" poster="/projects/pnp/videos/{name}-poster.jpg?v={q(jpg)}" src="{src}" aria-label="Video: {title}"></video>\n  {share_menu(cid, name, title, re.search(r'<p class="lede">(.*?)</p>', text, re.S).group(1), src)}'
            f'    <figcaption><p>{s // 60}:{s % 60:02d}, with captions</p>'
            f'<p><a href="https://github.com/joelisjoel/joelisjoel/blob/{sha}/pnp/tourvid/{d}/sources.md" aria-label="Sources, line by line: {title}">Sources, line by line</a></p></figcaption></figure>\n'
            f'  <div class="txt">\n{text.strip(chr(10))}\n  </div>\n  </div>\n</div></section>')
body = re.sub(r'<section class="band" id="(\w+)" data-t="([^"]+)"([^>]*)>\n(.*?)</section>', chapter, body, flags=re.S)
assert len(secs) == 7 and 'data-t=' not in body
WORD = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine']
t0 = pt(T['generated_at'])
for key, val in {'n_videos': WORD[len(secs)], 'minutes': str(round(sum(secs) / 60)), 'nav': '\n'.join(nav), 'asof': f'{t0:%b} {t0.day}, {t0:%-I:%M %p} PT', 'record_day': day(T['generated_at']),
                 'lemmas': n(T['record']['lemmas']), 'checked': n(T['record']['checked']), 'map_say': map_say, 'pull_say': pull_say, 'fix_say': fix_say, 'layer_say': layer_say, 'open_say': open_say, 'neq_fix': neq_fix, 'eq_fix': eq_fix, 'watch_fix': watch_fix, 'status_sha': status_sha, 'play_say': play_say, 'start_say': start_say, 'champ_say': champ_say, 'rung_say': rung_say, 'equal_say': equal_say, 'flag_say': flag_say,
                 'claims': n(FN), 'cites': n(sum(FD['cites'].values())), 'cite_first': str(FD['years'][0]), 'cite_last': str(FD['years'][1]), 'cite_names': 'Twenty-four', 'cite_min': str(FD['min'])}.items():
    if NEW0 and key in ('record_day', 'lemmas', 'checked', 'map_say', 'pull_say') and '{' + key + '}' not in body: continue   # only chapter 0's old words used them
    body = once(body, '{' + key + '}', val)
assert not re.search(r'\{\w+\}', body), 'a placeholder was left unfilled'
words = []
for sec in re.findall(r'<section.*?</section>', body, flags=re.S):
    words.append(len(html.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<details.*?</details>', '', sec, flags=re.S))).split()))   # the menu's labels aren't reading
assert all(100 <= w <= 300 for w in words), f'words per chapter out of 100 to 300: {words}'
assert not re.search(r'\son[a-z]+\s*=\s*"', body) and '<script' not in body, 'inline handlers and scripts need unsafe-inline'
tags = ('<script src="/assets/gtm.js"></script>\n<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-NVN5TL52"></script>\n')
os.makedirs(os.path.join(out, 'fonts'), exist_ok=True)
w = lambda f, s: open(os.path.join(out, f), 'w', encoding='utf-8').write(s)
w('index.html', head + style + f'<script src="tour.js?v={ver(js)}" defer></script>\n<script src="share.js?v={ver(sharejs)}" defer></script>\n' + tags + '</head>\n<body>\n' + body + '\n</body>\n</html>\n'); w('tour.js', js); w('tour.json', data); w('share.js', sharejs)
for f in ('BigShoulders-Bold.woff2', 'BigShoulders-OFL.txt'): shutil.copyfile(os.path.join(here, 'pages', 'fonts', f), os.path.join(out, 'fonts', f))
print('site tour:', out, '·', ', '.join(f'{f} {os.path.getsize(os.path.join(out, f)):,}' for f in ('index.html', 'tour.js', 'tour.json')), '· words per chapter:', words, '·', sum(secs), 's of video · counting plays:', 'on' if PLAYS else 'off')
