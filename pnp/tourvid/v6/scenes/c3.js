// IN THE RECORD: OpenGoat's own signals, computed from the tour's data. The breakthrough flag (TD.breakthrough; empty in
// all 17 saved snapshots, Nov 26 to Dec 26: RESEARCH C9), the lines on OpenGoat's map when its file stopped (TD.map), the tug of war read as effort and promise (its real swings, from the replay), and their
// latest news (TD.latest_news[0]), labelled as their own report.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, clamp, lerp, blink } from '../../src/ease.js';
import { ground, rope, para, TD, fmt, RECORD_DAY } from '../../src/series.js';
import { fade, lamp, arrow, stroke, box, chip, pday } from './lib.js';

// The tug of war's replay (data/tug_hist.json, the same file field.js reads; field.js itself is not imported): each
// side's pull at hourly keys from Dec 7, 07:00 UTC to the record. pullAt/leanAt follow field.js.
const HI = await (await fetch('../data/tug_hist.json', { cache: 'no-store' })).json();
const KEYM = HI.keys.map(k => (k - HI.start) / 60), H_END = Math.round((HI.end - HI.start) / 60);
function pullAt(sd, m) {
  const P = HI.sides[sd].pull; let k = 0;
  while (k < KEYM.length - 2 && KEYM[k + 1] <= m) k++;
  const p = clamp((m - KEYM[k]) / (KEYM[k + 1] - KEYM[k]));
  return lerp(P[k], P[Math.min(k + 1, P.length - 1)], p);
}
const leanAt = m => { const e = pullAt('-1', m), n = pullAt('1', m); return e + n > 0 ? (n - e) / (n + e) : 0; };
const M_LAST = (Date.parse(TD.record_last_change) / 1000 - HI.start) / 60;
const M0 = 60;   // the replay starts at Dec 7, 00:00 Pacific (the dates on screen are Pacific, as in series.js)
const isoAt = m => new Date((HI.start + m * 60) * 1000).toISOString();

// ---- d1: three signals
const SIGNALS = ['the breakthrough flag', 'new lines on either side', 'their news'];
function three(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt;
  g.text("OPENGOAT'S RECORD", W / 2, 330, { size: 96, font: 'title', weight: 700, color: C.fg, alpha: fade(t, 0.2, 0.7) });
  g.text(`as of ${RECORD_DAY}`, W / 2, 410, { size: 32, font: 'mono', color: C.muted, alpha: fade(t, 0.4, 0.9) });
  SIGNALS.forEach((nm, i) => {
    const x = W / 2 + (i - 1) * 500, a = fade(t, 1.45 + i * 0.3, 1.8 + i * 0.3);
    lamp(g, x, 560, 34, 'open', { alpha: a });
    g.text(nm, x, 650, { size: 34, font: 'sans', weight: 700, color: C.fg, alpha: a });
  });
}

// ---- d2: the breakthrough field, empty in every saved record since Nov 26
const BT = TD.breakthrough;                 // null in this record
const SNAPS = 16;                           // saved records Nov 26 – Dec 26, all with breakthrough empty (RESEARCH C9)
function flag(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt, a = fade(t, 0.2, 0.6), bx = 460, by = 170, bw = 1000, bh = 270;
  box(g, bx, by, bw, bh, { stroke: C.rule, alpha: a });
  g.text("OPENGOAT'S EXPORT", bx + 30, by + 40, { size: 30, font: 'mono', weight: 700, color: C.muted, align: 'left', alpha: a });
  g.text('…', bx + 60, by + 100, { size: 40, font: 'mono', color: C.muted, align: 'left', alpha: a });
  const hot = fade(t, 1.5, 1.9), val = BT == null ? 'null' : JSON.stringify(BT).slice(0, 24);
  if (hot > 0) box(g, bx + 40, by + 128, bw - 80, 74, { stroke: C.amber, fill: 'rgba(255,181,71,0.08)', alpha: hot, width: 2.5 });
  const kw = g.text('"breakthrough": ', bx + 60, by + 166, { size: 48, font: 'mono', weight: 700, color: C.fg, align: 'left', alpha: a });
  g.text(val, bx + 60 + kw, by + 166, { size: 48, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: fade(t, 1.7, 2.1) });
  g.text('…', bx + 60, by + 236, { size: 40, font: 'mono', color: C.muted, align: 'left', alpha: a });
  if (BT == null) chip(g, 'NOT RAISED', bx + bw - 40, by + 166, { color: C.amber, size: 32, align: 'right', alpha: fade(t, 3.0, 3.4) });
  // every saved record: one sheet each, its flag slot empty
  const sw = 84, gap = 16, x0 = W / 2 - (SNAPS * sw + (SNAPS - 1) * gap) / 2, sy = 530;
  for (let k = 0; k < SNAPS; k++) {
    const x = x0 + k * (sw + gap), ak = fade(t, 3.3 + k * 0.1, 3.6 + k * 0.1);
    box(g, x, sy, sw, 130, { stroke: C.muted, alpha: ak, width: 2.5 });
    for (let j = 0; j < 3; j++) box(g, x + 16, sy + 22 + j * 18, sw - 32 - j * 12, 6, { stroke: null, fill: C.muted, alpha: ak * 0.5 });
    lamp(g, x + sw / 2, sy + 100, 13, 'open', { alpha: ak });
  }
  g.text('every saved record since Nov 26', W / 2, 730, { size: 36, font: 'sans', weight: 700, color: C.fg, alpha: fade(t, 4.6, 5.0) });
  g.text(`${SNAPS} snapshots · the flag empty in all`, W / 2, 784, { size: 30, font: 'mono', color: C.muted, alpha: fade(t, 5.0, 5.4) });
}

// ---- d3: the lines on each side on Dec 13 (TD.map), the slot where a new one would stand, and OpenGoat's live list of
// open tasks by side (data/side_live.json, open_list: opengoat.com's own public file)
const LIVE = await (await fetch('../data/side_live.json', { cache: 'no-store' })).json();
const LAST = TD.map.changed_at;
const MAPS = [
  { nm: 'EQUAL MAP', n: TD.sides.eq.lines_total, color: C.eq, y: 290 },
  { nm: 'NOT EQUAL MAP', n: TD.sides.ne.lines_total, color: C.neq, y: 430 },
];
const MX0 = 560, STEP = 11.5;
function maps(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt;
  for (const [k, m] of MAPS.entries()) {
    const a = fade(t, 0.1 + k * 0.3, 0.5 + k * 0.3), shown = Math.round(m.n * easeOut(seg(t, 0.2 + k * 0.3, 1.3 + k * 0.3)));
    g.text(m.nm, 160, m.y, { size: 48, font: 'title', weight: 700, color: m.color, align: 'left', alpha: a });
    g.with(c => { c.globalAlpha = a; c.fillStyle = m.color; for (let i = 0; i < shown; i++) c.fillRect(MX0 + i * STEP, m.y - 36, 5, 72); });
    // the empty slot where a new line would appear
    const sx = MX0 + m.n * STEP + 22, on = blink(s.T, 1) ? 1 : 0.35;
    box(g, sx, m.y - 36, 28, 72, { stroke: C.amber, fill: null, width: 2.5, dash: [6, 6], alpha: fade(t, 1.4, 1.8) * on });
    g.text(`${m.n} lines`, sx + 56, m.y, { size: 34, font: 'mono', weight: 700, color: C.fg, align: 'left', alpha: fade(t, 1.3, 1.7) });
  }
  g.text(`lines on ${pday(LAST)}`, 160, 200, { size: 30, font: 'mono', weight: 700, color: C.muted, align: 'left', alpha: fade(t, 0.1, 0.5) });
  // the live list: every open task, with the side it serves
  const o = LIVE.open_list, ua = fade(t, 2.4, 2.8), x0 = 160, w = 1600, tot = o.eq + o.ne + o.truth, y = 670;
  g.text(`OPENGOAT’S LIVE LIST · ${pday(LIVE.generated_at).toUpperCase()}`, x0, 580, { size: 34, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: ua });
  g.text(`${fmt(o.total)} open tasks`, x0 + w, 580, { size: 34, font: 'mono', weight: 700, color: C.fg, align: 'right', alpha: fade(t, 3.6, 4.0) });
  let x = x0; const gr = easeInOut(seg(t, 3.4, 5.0));
  for (const [n, col] of [[o.eq, C.eq], [o.ne, C.neq], [o.truth, C.tru]]) { const bw = w * n / tot; g.with(c => { c.globalAlpha = ua; c.fillStyle = col; c.fillRect(x, y - 34, Math.max(0, Math.min(bw - 4, x0 + w * gr - x)), 68); }); x += bw; }
  const la = fade(t, 5.0, 5.4);
  g.text(`Equal ${fmt(o.eq)}`, x0, y + 74, { size: 38, font: 'mono', weight: 700, color: C.eq, align: 'left', alpha: la });
  g.text(`Not equal ${fmt(o.ne)}`, x0 + w * o.eq / tot, y + 74, { size: 38, font: 'mono', weight: 700, color: C.neq, align: 'left', alpha: la });
  g.text(`Truth ${fmt(o.truth)}`, x0 + w, y + 74, { size: 38, font: 'mono', weight: 700, color: C.tru, align: 'right', alpha: la });
  g.text('a new line shows up here, as new open tasks', W / 2, 840, { size: 36, font: 'sans', weight: 700, color: C.amber, alpha: fade(t, 6.3, 6.7) });
}

// ---- d3b: the tug of war is effort and promise. Its real swings (the replay, Dec 7 to the record) were news about
// the fleet; the question in the middle did not move.
const RX0 = 260, RX1 = 1660, RY = 560, MID = (RX0 + RX1) / 2;
const LEAN_NOW = (TD.sides.ne.pull - TD.sides.eq.pull) / (TD.sides.ne.pull + TD.sides.eq.pull);
function tug(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt, rp = seg(t, 0.1, 1.2), la = fade(t, 0.6, 1.0);
  // the replay: minutes since Dec 7, 07:00 UTC (from M0), played from 3.7 s to 6.2 s into the line; the days up to the last
  // change on the maps (when the swings happened) take the first 70% of it, then it rests
  const rpl = seg(t, 3.7, 6.2), lp = easeInOut(rpl);
  const m = lp < 0.7 ? lerp(M0, M_LAST, lp / 0.7) : lerp(M_LAST, H_END, (lp - 0.7) / 0.3), lean = rpl > 0 && rpl < 1 ? leanAt(m) : LEAN_NOW;
  // the question: a fixed mark in the middle
  const qa = fade(t, 0.8, 1.2), hot = fade(t, 5.8, 6.2);
  stroke(g, [[MID, RY - 120], [MID, RY + 120]], { color: C.amber, width: 3, dash: [8, 8], alpha: qa });
  g.text('the question', MID, RY - 150, { size: 30, font: 'sans', color: C.amber, alpha: qa });
  rope(g, { y: RY, x0: RX0, x1: RX1, lean, p: rp, width: 8 });
  g.text('Equal', RX0, RY - 60, { size: 56, font: 'title', weight: 700, color: C.eq, align: 'left', alpha: la });
  g.text('Not equal', RX1, RY - 60, { size: 56, font: 'title', weight: 700, color: C.neq, align: 'right', alpha: la });
  g.text(`pull ${fmt(TD.sides.eq.pull)}`, RX0, RY + 56, { size: 32, font: 'mono', weight: 700, color: C.fg, align: 'left', alpha: fade(t, 2.3, 2.7) });
  g.text(`pull ${fmt(TD.sides.ne.pull)}`, RX1, RY + 56, { size: 32, font: 'mono', weight: 700, color: C.fg, align: 'right', alpha: fade(t, 2.3, 2.7) });
  chip(g, 'PULL = EFFORT AND PROMISE', W / 2, 250, { color: C.fg, size: 40, align: 'center', alpha: fade(t, 2.2, 2.6) });
  // the swing, dated
  if (rpl > 0) {
    const kx = MID + lean * (RX1 - RX0) * 0.12, ca = fade(t, 3.7, 3.9) * (1 - fade(t, 6.2, 6.6));
    g.text(pday(isoAt(m)), kx, RY + 60, { size: 30, font: 'mono', weight: 700, color: C.amber, alpha: ca });
    g.text('a swing: news about the fleet', W / 2, 340, { size: 34, font: 'sans', weight: 700, color: C.fg, alpha: fade(t, 4.2, 4.6) });
  }
  g.text('not about the answer', MID, RY + 160, { size: 38, font: 'sans', weight: 700, color: C.amber, alpha: hot });
  g.text(`our own score on ${pday(LAST)}, not a probability`, W / 2, 800, { size: 28, font: 'sans', color: C.muted, alpha: fade(t, 6.4, 6.8) });
}

// ---- d4: their latest news, as they report it
const NEWS = TD.latest_news[0];
const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const GRID = (/(\w+)-by-(\w+)/.exec(NEWS.title) || []).slice(1).map((w) => +w || WORDS.indexOf(w)).filter((n) => n > 0);   // the grid size, read from the title ("4-by-4", "five-by-five")
function news(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt;
  g.text('THEIR NEWS', 200, 220, { size: 80, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: fade(t, 0.1, 0.5) });
  chip(g, "OPENGOAT'S OWN REPORT, NOT CHECKED BY US", 1720, 220, { color: C.amber, size: 28, align: 'right', alpha: fade(t, 0.5, 0.9) });
  const da = fade(t, 1.5, 1.9);
  g.text(`${pday(NEWS.published_at, true)} · the latest`, 200, 340, { size: 34, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: da });
  const ta = fade(t, 3.4, 3.7);
  g.with(c => { c.globalAlpha = ta; c.fillStyle = C.amber; c.fillRect(170, 392, 6, 300); });
  para(g, NEWS.title + '.', 200, 400, 1000, { size: 52, font: 'sans', weight: 700, color: C.fg, lh: 1.25, reveal: easeOut(seg(t, 3.5, 6.05)) });
  // the grid the report is about, its size read from the title ("4-by-4")
  if (GRID.length !== 2) return;
  const [nr, nc] = GRID, cell = Math.min(80, 320 / Math.max(nr, nc)), gx = 1400, gy = 380, ga = fade(t, 3.8, 4.2);
  for (let i = 0; i < nr; i++) for (let j = 0; j < nc; j++) {
    const k = i * nc + j, a = ga * fade(t, 3.8 + k * 0.04, 4.0 + k * 0.04);
    box(g, gx + j * cell, gy + i * cell, cell - 10, cell - 10, { stroke: C.fg, fill: '#111815', width: 2.5, alpha: a });
  }
  g.text(`${nr} × ${nc}`, gx + nc * cell / 2 - 5, gy + nr * cell + 50, { size: 34, font: 'mono', weight: 700, color: C.muted, alpha: ga });
}

export default {
  id: 'c3',
  shots: {
    d1: [three],
    d2: [flag],
    d3: [maps],
    d3b: [tug],
    d4: [news],
  },
};
