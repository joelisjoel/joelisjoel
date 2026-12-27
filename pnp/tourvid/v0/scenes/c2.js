// OPENGOAT'S ATTACK: the fleet and its judge, the two programs and Truth, the record's counters, the pull, and what the
// rope does not measure. The field is OpenGoat's record as of the snapshot (data/tug_v2.json, tug_hist.json via field.js);
// the counters are tour.json's record (TD.record). Every number is read from those files.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, lerp, clamp, rng } from '../../src/ease.js';
import { ground, TD, fmt } from '../../src/series.js';
import * as F from '../../src/field.js';
import { G } from '../../src/g.js';
import { on, off, box, chip, arrow, dashCircle, ptDay } from './lib.js';

// The snapshot field seen from a resting camera never changes, so it is drawn once here (no text in it, so fonts don't
// matter) and pasted in each frame: a full field draw costs ~180 ms, a paste under 1 ms. Three home views: as is, with
// the end zones (checked work) brought forward, and with the open field (promise) brought forward. The rope and its
// knot are drawn live on top, so the knot can lean.
function bake(o) { const cv = document.createElement('canvas'); cv.width = W; cv.height = H; F.draw(new G(cv.getContext('2d')), o); return cv; }
const BASE = bake({ a: { labels: 0, rope: 0 } });
const B_END = bake({ a: { labels: 0, rope: 0, endzone: 1.5, stands: 0.4, field: 0.4, parked: 0.4, links: 0.3 } });
const B_FIELD = bake({ a: { labels: 0, rope: 0, endzone: 0.45, stands: 0.4, field: 1.4, parked: 1, links: 1 } });
// the rope and knot as field.js draws them under the home camera, knot at `lean` (0..1) of the pull's lean
function knotRope(g, lean, a) {
  if (a <= 0) return;
  const [kx, ky] = F.knotWorld(lean), x0 = F.X(F.along(-1, 0.545)), x1 = F.X(F.along(1, 0.545));
  g.with((c) => {
    c.globalAlpha = 0.8 * a; c.strokeStyle = C.amber; c.lineWidth = 3; c.beginPath(); c.moveTo(x0, ky); c.lineTo(x1, ky); c.stroke();
    c.globalAlpha = a; c.fillStyle = C.bg; c.lineWidth = 2.5; c.beginPath(); c.roundRect(kx - 58, ky - 22, 116, 44, 22); c.fill(); c.stroke();
  });
  g.text('P ?= NP', kx, ky + 2, { size: 30, font: 'title', weight: 700, color: C.fg, alpha: a });
}
function fieldHome(g, { lean = 1, rope = 1, dim = 0, mix = [] } = {}) {
  g.ctx.drawImage(BASE, 0, 0);
  for (const [img, a] of mix) if (a > 0) g.with((c) => { c.globalAlpha = clamp(a); c.drawImage(img, 0, 0); });
  knotRope(g, lean, rope);
  if (dim > 0) box(g, 0, 0, W, H, { a: 1, fill: `rgba(9,12,11,${dim})` });
}

// the replay's clock, top centre
function clock(g, m, a = 1, y = 71) {
  if (a <= 0) return;
  box(g, W / 2 - 250, y - 34, 500, 56, { a: 0.85 * a });
  g.text(F.clockText(m), W / 2, y, { size: 34, font: 'mono', weight: 700, color: C.amber, alpha: a });
}

// ---- c1: one project, head on, in public: OpenGoat's fleet of AI agents, Lean the only judge (F0.18) ---------------
const AG = Array.from({ length: 150 }, (_, i) => { const R = rng(500 + i); return { y: 360 + R() * 420, off: R(), v: 520 + R() * 260, ok: R() < 0.72 }; });
const GATE = 1240, KNOT = { x: 1710, y: 570 };
function fleet(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt;
  // the question, at the far end
  const aq = on(s, 0.2);
  box(g, KNOT.x - 110, KNOT.y - 38, 220, 76, { a: aq, fill: C.bg, stroke: C.amber, lw: 3, r: 38 });
  g.text('P ?= NP', KNOT.x, KNOT.y + 2, { size: 44, font: 'title', weight: 700, color: C.fg, alpha: aq });
  g.text('THE QUESTION', KNOT.x, 310, { size: 30, font: 'mono', weight: 700, color: C.muted, alpha: aq });
  // head on, in public: an arrow straight at it, until the fleet takes over
  const ha = easeInOut(seg(t, 0.7, 1.9)), hf = off(s, 5.4, 0.5);
  arrow(g, 260, KNOT.y, lerp(260, KNOT.x - 140, ha), KNOT.y, { color: C.amber, width: 8, head: 30, alpha: hf * (ha > 0 ? 1 : 0) });
  g.text('HEAD ON', 900, KNOT.y - 52, { size: 48, font: 'title', weight: 700, color: C.amber, alpha: on(s, 1.4) * hf });
  chip(g, 900, KNOT.y + 70, 'IN PUBLIC', { color: C.fg, size: 32, a: on(s, 2.15) * hf, align: 'center' });
  // the name
  g.text('OPENGOAT', 960, 160, { size: 100, font: 'title', weight: 700, color: C.fg, alpha: on(s, 3.2), spacing: 4 });
  g.text('a project by Ami & Lior', 960, 230, { size: 38, font: 'sans', color: C.muted, alpha: on(s, 4.0) });
  // the fleet: agents stream lemmas toward the question
  const ft = t - 5.55, ga = easeOut(seg(t, 7.1, 7.5));
  g.text('AI AGENTS', 300, 310, { size: 30, font: 'mono', weight: 700, color: C.muted, alpha: on(s, 5.8) });
  if (ft > 0) for (const a of AG) {
    const u = ft * a.v / 1500 - a.off * 1.6; if (u < 0) continue;
    const ph = u % 1, x = 140 + ph * 1500, fadeIn = clamp(ph * 12);
    if (x < GATE || ga <= 0) { if (x < KNOT.x - 150) g.dot(x, a.y, 6, { color: C.muted, glow: 0, alpha: 0.85 * fadeIn }); continue; }
    if (a.ok) { const xx = Math.min(x, 1555); g.dot(xx, a.y, 7, { color: C.fg, glow: 0, alpha: clamp((1640 - x) / 120) }); }
    else g.text('×', GATE + 18 + (x - GATE) * 0.12, a.y, { size: 36, font: 'sans', weight: 700, color: C.refuted, alpha: clamp(1 - (x - GATE) / 160) });
  }
  // the judge
  if (ga > 0) {
    const top = 800 - 460 * ga;
    box(g, GATE - 26, top, 52, 800 - top, { a: 1, fill: '#111815' });
    box(g, GATE - 4, top, 8, 800 - top, { a: 1, fill: C.amber });
  }
  g.text('LEAN · THE ONLY JUDGE', GATE, 310, { size: 30, font: 'mono', weight: 700, color: C.amber, alpha: on(s, 7.4) });
}

// ---- c2: since early December (the split, Dec 7 UTC), two programs: the replay to the last change of the maps ------
const M_SPLIT = F.minOf('2026-12-07T07:40:00Z'), M_MAP = F.minOf(TD.record_last_change.replace(/Z$/, ':00Z'));
function split(g, s) {
  const m = lerp(M_SPLIT, M_MAP, s.p * 0.85 + easeInOut(s.p) * 0.15);
  F.draw(g, { tau: m, tr: 140, a: { labels: 0, rope: 0, links: 0, truth: 0 } });   // Truth comes in when it is named (c3)
  clock(g, m);
  for (const [x, nm, sub, col, t0] of [[480, 'EQUAL', 'tries to prove P = NP', C.eq, 3.25], [1440, 'NOT EQUAL', 'tries to prove P ≠ NP', C.neq, 5.6]]) {
    const a = on(s, t0);
    box(g, x - 310, 300, 620, 200, { a: 0.85 * a, r: 8 });
    g.text(nm, x, 375, { size: 96, font: 'title', weight: 700, color: col, alpha: a });
    g.text(sub, x, 450, { size: 40, font: 'sans', color: C.fg, alpha: a });
  }
  // "two programs": the two halves named by colour first
  const tp = on(s, 2.35) * off(s, 3.35);   // on "two programs"
  if (tp > 0) chip(g, 960, 300, 'TWO PROGRAMS', { color: C.amber, size: 36, a: tp, align: 'center', fill: 'rgba(9,12,11,0.9)' });
}

// ---- c3: Truth, a third program below both fields: re-checked facts either side can use; no side --------------------
const TRUTH_O = { side: { '-1': 0.5, '1': 0.5 }, a: { labels: 0, rope: 0.5, truth: 1.6, links: 0 } };
const B_TRUTH = bake({ cam: F.truthCam(1.3), ...TRUTH_O });   // the view once the camera has arrived
function truth(g, s) {
  const t = s.lt, zp = easeInOut(seg(t, 0, 1.3)), cam = F.camMix(F.HOME, F.truthCam(1.3), zp);
  if (zp >= 1) g.ctx.drawImage(B_TRUTH, 0, 0);
  else F.draw(g, { cam, ...TRUTH_O, a: { ...TRUTH_O.a, links: 1 - easeOut(seg(t, 0, 1.0)), truth: 1.6 * easeOut(seg(t, 0, 1.0)) } });
  const a1 = on(s, 0.4), a2 = on(s, 1.6);
  box(g, 960 - 330, 140, 660, 210, { a: 0.88 * Math.max(a1, a2), r: 8 });
  g.text('A THIRD PROGRAM', 960, 190, { size: 32, font: 'mono', weight: 700, color: C.amber, alpha: a1 });
  g.text('TRUTH', 960, 280, { size: 130, font: 'title', weight: 700, color: C.tru, alpha: a2, spacing: 8 });
  // its facts reach up to both sides
  const [, by] = F.toScreen(F.truthCam(1.3), 0, F.L.ty0);
  for (const [dx, col, t0] of [[-1, C.eq, 2.9], [1, C.neq, 3.3]]) {
    const p = easeInOut(seg(t, t0, t0 + 0.6));
    if (p > 0) arrow(g, 960 + dx * 380, by - 14, lerp(960 + dx * 380, 960 + dx * 640, p), lerp(by - 14, by - 140, p), { color: col, width: 6, head: 22 });
  }
  const nT = F.T.count.truth;
  g.text(`${fmt(nT * easeOut(seg(t, 2.1, 3.2)))} re-checked results by ${MAP_DAY}`, 960, 730, { size: 40, font: 'mono', weight: 700, color: C.tru, alpha: on(s, 2.1) });
  chip(g, 960, 810, 'TAKES NO SIDE', { color: C.amber, size: 34, a: on(s, 4.25), align: 'center' });
}

// ---- c4: every attempt broken into lemmas; the record's counters (TD.record, as of the record day) -----------------
// One real attempt on Not equal's side: "Direction: time and space together", and the lemmas it rests on.
const NE = []; for (const u of F.U) if (u.s === 1) NE[u.k] = u;
const ATT = F.unit('og-3482ccdce732');
const DEPS = ATT.dk.map((k) => NE[k]).filter(Boolean);
const TALLY = { proved: DEPS.filter((u) => u.cat === 'endzone' || u.cat === 'stands').length, open: DEPS.filter((u) => u.cat === 'field' || u.cat === 'parked').length, refuted: DEPS.filter((u) => u.cat === 'refuted').length, withdrawn: DEPS.filter((u) => u.cat === 'withdrawn').length };
const ATT_NAME = F.title(ATT.id).replace(/^Direction:\s*/, '').split('.')[0];
const SIDECAM = { x: 1400, y: 440, z: 1.5 };
const B_SIDE = bake({ cam: SIDECAM, a: { labels: 0, rope: 0 }, side: { '-1': 0.4 } });   // the view while the camera rests there
const MAP_DAY = ptDay(TD.map.changed_at);   // Truth's count comes from the map file, so it is as of the file's last change
const REC = TD.record, REC_DAY = ptDay(TD.generated_at).toUpperCase();
function lemmas(g, s) {
  const t = s.lt, zin = easeInOut(seg(t, 0, 1.0)), zout = easeInOut(seg(t, 3.2, 4.2));
  const cam = F.camMix(F.camMix(F.HOME, SIDECAM, zin), F.HOME, zout);
  const dim = 0.74 * easeOut(seg(t, 3.4, 4.2));
  if (zout >= 1) fieldHome(g, { dim });
  else if (zin >= 1 && zout <= 0) g.ctx.drawImage(B_SIDE, 0, 0);
  else F.draw(g, { cam, a: { labels: 0, rope: 1 - zin + zout }, side: { '-1': 1 - 0.6 * zin + 0.6 * zout }, dim });
  // the attempt and its lemmas
  const la = easeOut(seg(t, 0.5, 0.9)) * (1 - easeOut(seg(t, 3.0, 3.4)));
  if (la > 0) {
    const [ax, ay] = F.toScreen(cam, ATT.wx, ATT.wy), grow = easeInOut(seg(t, 0.6, 1.9));
    g.with((c) => {
      c.lineWidth = 1.6;
      DEPS.forEach((u, i) => {
        if (i / DEPS.length > grow) return;
        const [x, y] = F.toScreen(cam, u.wx, u.wy);
        c.globalAlpha = 0.55 * la; c.strokeStyle = u.cat === 'refuted' ? C.refuted : u.cat === 'field' || u.cat === 'parked' ? C.neq : C.fg;
        c.beginPath(); c.moveTo(ax, ay); c.lineTo(x, y); c.stroke();
      });
    });
    g.circle(ax, ay, 16, { color: C.amber, width: 4, glow: 0, alpha: la });
    const x = 80, y = 170, w = 800, h = 300;
    box(g, x, y, w, h, { a: 0.95 * la, fill: 'rgba(17,24,21,0.96)', stroke: C.rule });
    box(g, x, y, 7, h, { a: la, fill: C.neq });
    g.text('ONE ATTEMPT · NOT EQUAL', x + 32, y + 44, { size: 28, font: 'mono', weight: 700, color: C.muted, align: 'left', alpha: la });
    g.text(ATT_NAME, x + 32, y + 104, { size: 44, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: la });
    g.text(`${DEPS.length} lemmas`, x + 32, y + 178, { size: 72, font: 'title', weight: 700, color: C.amber, align: 'left', alpha: la * easeOut(seg(t, 1.9, 2.3)) });
    let cx = x + 32; const ca = la * easeOut(seg(t, 2.3, 2.7));
    for (const [n, nm, col] of [[TALLY.proved, 'proved', C.fg], [TALLY.open, 'open', C.neq], [TALLY.refuted, 'refuted', C.refuted], [TALLY.withdrawn, 'withdrawn', C.muted]])
      if (n) cx += chip(g, cx, y + 252, `${n} ${nm}`, { color: col, a: ca }) + 12;
  }
  // the counters
  const da = on(s, 3.7);
  g.text(`OPENGOAT’S RECORD · ${REC_DAY}`, 960, 230, { size: 34, font: 'mono', weight: 700, color: C.amber, alpha: da });
  const pl = easeOut(seg(t, 5.45, 7.2)), pc = easeOut(seg(t, 7.6, 9.2));
  g.text(fmt(REC.lemmas * pl), 560, 450, { size: 190, font: 'title', weight: 700, color: C.fg, alpha: on(s, 5.45, 0.3) });
  g.text('lemmas', 560, 575, { size: 40, font: 'sans', color: C.muted, alpha: on(s, 5.45, 0.3) });
  g.text(fmt(REC.checked * pc), 1360, 450, { size: 190, font: 'title', weight: 700, color: C.green, alpha: on(s, 7.6, 0.3) });
  g.text('checked by Lean', 1360, 575, { size: 40, font: 'sans', color: C.muted, alpha: on(s, 7.6, 0.3) });
  // the checked share as a bar
  const ba = on(s, 5.55), bx = 360, bw = 1200, by = 690;
  if (ba > 0) {
    box(g, bx, by - 14, bw * pl, 28, { a: ba, fill: '#26332c' });
    box(g, bx, by - 14, bw * (REC.checked / REC.lemmas) * pc, 28, { a: ba, fill: C.green });
  }
}

// ---- c5: the tug of war: our pull score weighs checked work and promise; the day's pull, each side ------------------
const ZX = (s, d) => F.X(F.along(s, d));
function pull(g, s) {
  const t = s.lt, eA = on(s, 2.6) * off(s, 5.3), fA = on(s, 3.9) * off(s, 5.4);
  fieldHome(g, { lean: easeInOut(seg(t, 6.3, 8.6)), rope: on(s, 0.3, 0.8), mix: [[B_END, eA], [B_FIELD, fA]] });
  g.text('OUR PULL SCORE', 960, 84, { size: 34, font: 'mono', weight: 700, color: C.amber, alpha: on(s, 1.8) });
  for (const sd of [-1, 1]) {
    const col = sd < 0 ? C.eq : C.neq;
    g.text('CHECKED WORK', ZX(sd, 0.675), 140, { size: 44, font: 'title', weight: 700, color: col, alpha: eA });
    g.text('PROMISE', ZX(sd, 0.27), 140, { size: 44, font: 'title', weight: 700, color: col, alpha: fA });
  }
  // the pull, rounded as the narration says it
  const nA = on(s, 6.3), eAa = on(s, 8.75);
  g.text(fmt(F.N.pull), 1470, 120, { size: 130, font: 'title', weight: 700, color: C.neq, align: 'right', alpha: nA });
  g.text('NOT EQUAL', 1490, 125, { size: 56, font: 'title', weight: 700, color: C.neq, align: 'left', alpha: nA });
  g.text(fmt(F.E.pull), 450, 120, { size: 130, font: 'title', weight: 700, color: C.eq, align: 'left', alpha: eAa });
  g.text('EQUAL', 430, 125, { size: 56, font: 'title', weight: 700, color: C.eq, align: 'right', alpha: eAa });
  g.text('Dec 13 · points, not a probability', 960, 130, { size: 28, font: 'mono', color: C.muted, alpha: nA });
}

// ---- c6: effort, not truth. No number of lemmas proves either side; one checked proof would -----------------------
function effort(g, s) {
  fieldHome(g, { dim: 0.6 * on(s, 0.1, 0.5) });
  g.text('THE ROPE MEASURES EFFORT', 960, 300, { size: 80, font: 'title', weight: 700, color: C.fg, alpha: on(s, 0.2) });
  g.text('NOT TRUTH', 960, 590, { size: 150, font: 'title', weight: 700, color: C.amber, alpha: on(s, 1.2), spacing: 6 });
}
// a heap of lemma dots, both sides' colours, built once
const HEAP = (() => { const R = rng(4242), out = []; for (let i = 0; i < 900; i++) { const u = R(), v = R(); const hgt = Math.cos((u - 0.5) * Math.PI);
  out.push({ x: 560 + (u - 0.5) * 440, y: 640 - Math.sqrt(v) * hgt * 200, c: R() < 0.5 ? C.eq : C.neq, k: R() }); } return out.sort((a, b) => b.y - a.y); })();
function verdict(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt, pile = easeOut(seg(t, 2.3, 3.6));
  g.line(960, 200, 960, 780, { color: C.rule, width: 2, glow: 0 });
  // left: all the lemmas
  g.text(fmt(TD.record.lemmas * pile), 560, 250, { size: 130, font: 'title', weight: 700, color: C.fg, alpha: on(s, 2.3, 0.3) });
  g.text('lemmas', 560, 335, { size: 38, font: 'sans', color: C.muted, alpha: on(s, 2.3, 0.3) });
  g.with((c) => { for (const d of HEAP) { if (d.k > pile) continue; c.globalAlpha = 0.8; c.fillStyle = d.c; c.beginPath(); c.arc(d.x, d.y, 5, 0, 6.2832); c.fill(); } });
  chip(g, 560, 730, 'proves neither side', { color: C.muted, size: 34, a: on(s, 3.2), align: 'center' });
  // right: one checked proof, which nobody has: drawn as an outline
  const ra = on(s, 4.4);
  g.text('1', 1360, 250, { size: 130, font: 'title', weight: 700, color: C.amber, alpha: ra });
  g.text('checked proof', 1360, 335, { size: 38, font: 'sans', color: C.muted, alpha: ra });
  dashCircle(g, 1360, 540, 70, { color: C.amber, width: 4, dash: [12, 10], alpha: ra, offset: -t * 24 });
  g.dot(1360, 540, 16, { color: C.amber, glow: 0, alpha: ra });
  chip(g, 1360, 730, 'would settle it', { color: C.amber, size: 34, a: on(s, 5.3), align: 'center' });
}

// ---- c7: a different count from the pull: OpenGoat's own live task totals for each side (data/side_live.json, from
// opengoat.com's public files) as two piles, a dot for each 100 tasks. A task can be a question, a reading or a computation
// as well as a lemma, so this opens on its own title and never on the field or the pull's date (Quality, Dec 27: seen after
// the pull, "that picture is two weeks old" read as Equal catching up). -----------------------------------------------
const LIVE = await (await fetch('../data/side_live.json', { cache: 'no-store' })).json(), LIVE_DAY = ptDay(LIVE.generated_at).toUpperCase();
const PILE = { cols: 42, d: 17, base: 742, x: { eq: 133, ne: 1073 } }, PW = (PILE.cols - 1) * PILE.d;
const topOf = (k) => PILE.base - (LIVE.sides[k].total / 100 / PILE.cols) * PILE.d;
const W7 = { count: 0.45, tasks: 2.34, by: 3.1, n: 5.1, kinds: [6.88, 7.85, 8.92], even: 11.0 };   // when the voice says each (pauses in vo_medi/c7.wav)
function piles(g, s) {
  const t = s.lt, go = easeInOut(seg(t, W7.by, W7.by + 0.5));
  if (go < 1) {   // its own title: something else is being counted
    ground(g, { grid: 0.3 });
    g.text('OPENGOAT’S OWN SITE', 960, 300, { size: 36, font: 'mono', weight: 700, color: C.muted, alpha: 1 });
    g.text('A DIFFERENT COUNT', 960, 410, { size: 110, font: 'title', weight: 700, color: C.fg, alpha: on(s, W7.count), spacing: 2 });
    g.text('TASKS', 960, 620, { size: 230, font: 'title', weight: 700, color: C.amber, alpha: on(s, W7.tasks), spacing: 6 });
  }
  if (go <= 0) return;
  g.with((c) => { c.globalAlpha = go; c.fillStyle = C.bg; c.fillRect(0, 0, W, H); });
  g.text(`OPENGOAT’S LIVE COUNT · ${LIVE_DAY}`, 960, 110, { size: 36, font: 'mono', weight: 700, color: C.amber, alpha: go });
  const up = easeOut(seg(t, 3.7, 5.9)), aN = on(s, W7.n), aL = on(s, 6.0);
  for (const [k, nm, col] of [['eq', 'EQUAL', C.eq], ['ne', 'NOT EQUAL', C.neq]]) {
    const d = LIVE.sides[k], x0 = PILE.x[k], cx = x0 + PW / 2, n = Math.round(d.total / 100), nf = Math.round(d.finished / 100), no = Math.round((d.open + d.drafted) / 100);
    g.text(nm, cx, 200, { size: 64, font: 'title', weight: 700, color: col, alpha: on(s, 3.5) });
    g.text(fmt(d.total), cx, 305, { size: 128, font: 'title', weight: 700, color: C.fg, alpha: aN });
    // finished at the bottom, then unfinished (open, in work or drafted), then dropped
    for (const [i0, i1, fill, al] of [[0, nf, col, 0.9], [nf, nf + no, '#ffffff', 0.95], [nf + no, n, C.muted, 0.5]]) g.with((c) => {
      c.fillStyle = fill; c.globalAlpha = al * go; c.beginPath();
      for (let i = i0; i < Math.min(i1, n * up); i++) { const x = x0 + (i % PILE.cols) * PILE.d, y = PILE.base - Math.floor(i / PILE.cols) * PILE.d; c.moveTo(x + 6, y); c.arc(x, y, 6, 0, 6.2832); }
      c.fill();
    });
    const row = [[`${fmt(d.finished)} finished`, col], [`${fmt(d.open + d.drafted)} unfinished`, '#ffffff'], [`${fmt(d.dropped)} dropped`, C.muted]];
    const f = { size: 24, font: 'mono', weight: 700 }, wd = row.map(([txt]) => g.measure(txt, f)), xl = x0 - 6, xr = x0 + PW + 6;
    row.forEach(([txt, cc], i) => g.text(txt, [xl, (xl + wd[0] + xr - wd[2]) / 2, xr][i], 786, { ...f, color: cc, align: ['left', 'center', 'right'][i], alpha: aL }));
  }
  g.text('1 dot', 960, 560, { size: 30, font: 'sans', color: C.muted, alpha: aL }); g.text('= 100', 960, 598, { size: 30, font: 'sans', color: C.muted, alpha: aL }); g.text('tasks', 960, 636, { size: 30, font: 'sans', color: C.muted, alpha: aL });
  // what a task is: the three kinds come up together, on both piles' behalf, and each lights as it is named
  [['LEMMAS TO PROVE', 480], ['QUESTIONS TO ANSWER', 960], ['PAPERS TO READ', 1440]].forEach(([txt, x], i) => chip(g, x, 850, txt, { color: C.fg, size: 32, a: 0.45 * on(s, W7.kinds[0] - 0.3, 0.3) + 0.55 * on(s, W7.kinds[i], 0.3), align: 'center' }));
  // almost even: one level line across both tops
  const lv = easeInOut(seg(t, W7.even - 0.7, W7.even + 0.1)), y = Math.min(topOf('eq'), topOf('ne')) - 15;
  if (lv > 0) { g.line(960 - 850 * lv, y, 960 + 850 * lv, y, { color: C.amber, width: 4, glow: 0 });
    g.text('almost even', 960, y - 36, { size: 36, font: 'sans', weight: 700, color: C.amber, alpha: on(s, W7.even) }); }
}

export default {
  id: 'c2',
  shots: {
    c1: [fleet],
    c2: [split],
    c3: [truth],
    c4: [lemmas],
    c5: [pull],
    c6: [{ draw: effort, w: 2.3 }, { draw: verdict, w: 4.7 }],
    c7: [piles],
  },
};
