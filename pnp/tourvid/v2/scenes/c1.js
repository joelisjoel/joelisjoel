// Chapter 1, "The evidence": three reasons experts give. 1, the search (a timeline with no fast method), and the hit it
// took this autumn (a running-time sketch, then Aaronson's confidence 97 → 95). 2, the electric fence (best method and
// best hardness proof meet at one line; set cover; many fences). 3, the world it would make (the Mozart line).
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, clamp, rng } from '../../src/ease.js';
import { ground, wrap, TD } from '../../src/series.js';
import { fade, header, sup, box, dashed, head, gauge, gx, GZ } from './lib.js';

// ------------------------------------------------------------------ b1: fifty years of search
// "Why so sure, without a proof?" 0–1.4 s · "First, the search." 1.7–2.6 · "For half a century, with every incentive,"
// 3.0–4.9 · "nobody has found a fast method for an NP-complete problem." 5.0–8.2
const Y0 = 1971;                                              // F1.2: Cook proves SAT NP-complete, STOC 1971
const Y1 = new Date(TD.generated_at).getUTCFullYear();        // the record's year
const TL = { x0: 260, x1: 1660, y: 560 };
const tx = y => TL.x0 + (y - Y0) / (Y1 - Y0) * (TL.x1 - TL.x0);
function search(g, s) {
  ground(g);
  const t = s.lt;
  // the question, before the timeline
  const qa = fade(t, 0.05, 0.4) * (1 - fade(t, 1.35, 1.7));
  if (qa > 0) {
    g.text('Why so sure?', W / 2, 470, { size: 130, font: 'title', weight: 700, color: C.fg, alpha: qa });
    g.text('without a proof', W / 2, 580, { size: 44, font: 'sans', color: C.muted, alpha: qa });
  }
  header(g, '1 · THE SEARCH', fade(t, 1.7, 2.2));
  // the axis, 1971 to now
  const ax = easeInOut(seg(t, 1.45, 2.3));
  if (ax > 0) {
    g.line(TL.x0, TL.y, TL.x0 + (TL.x1 - TL.x0) * ax, TL.y, { color: C.tru, width: 4, glow: 0 });
    for (let y = 1980; y < Y1; y += 10) {
      const x = tx(y), a = fade(t, 1.6 + (y - Y0) / 60, 1.95 + (y - Y0) / 60);
      g.line(x, TL.y - 10, x, TL.y + 10, { color: C.muted, width: 3, glow: 0, alpha: a });
      g.text(String(y), x, TL.y + 42, { size: 28, font: 'mono', color: C.muted, alpha: a });
    }
    g.text(String(Y0), TL.x0, TL.y + 42, { size: 32, font: 'mono', weight: 700, color: C.fg, alpha: fade(t, 1.5, 1.85) });
    g.text('SAT shown NP-complete', TL.x0 - 20, TL.y + 92, { size: 28, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 2.7, 3.2) });
    g.text(String(Y1), TL.x1, TL.y + 42, { size: 32, font: 'mono', weight: 700, color: C.fg, alpha: fade(t, 2.2, 2.5) });
  }
  // the search sweeps the years: a band behind an amber head
  const sw = easeInOut(seg(t, 3.0, 7.3)), hx = TL.x0 + (TL.x1 - TL.x0) * sw;
  if (sw > 0) {
    g.with(c => {
      const gr = c.createLinearGradient(TL.x0, 0, hx, 0);
      gr.addColorStop(0, 'rgba(255,181,71,0.05)'); gr.addColorStop(1, 'rgba(255,181,71,0.28)');
      c.fillStyle = gr; c.fillRect(TL.x0, TL.y - 70, hx - TL.x0, 66);
    });
    if (sw < 1) { g.line(hx, TL.y - 90, hx, TL.y, { color: C.amber, width: 4, glow: 0 }); g.dot(hx, TL.y, 10, { color: C.amber, glow: 0 }); }
    g.text('every incentive: industry wants one', (TL.x0 + TL.x1) / 2, TL.y - 110, { size: 32, font: 'mono', weight: 700, color: C.amber, alpha: fade(t, 3.6, 4.2) });  // F2.7
  }
  // the span, computed: the record's year minus 1971
  const ba = fade(t, 4.0, 4.6);
  if (ba > 0) {
    const by = TL.y + 160;
    g.line(TL.x0, by, TL.x1, by, { color: C.muted, width: 2, glow: 0, alpha: ba });
    for (const x of [TL.x0, TL.x1]) g.line(x, by - 12, x, by + 12, { color: C.muted, width: 2, glow: 0, alpha: ba });
    box(g, W / 2 - 120, by - 28, 240, 56, { fill: C.bg, alpha: ba });
    g.text(`${Y1 - Y0} years`, W / 2, by + 2, { size: 36, font: 'mono', weight: 700, color: C.fg, alpha: ba });
  }
  // the verdict, as the sweep reaches today
  g.text('a fast method for an NP-complete problem', W / 2, 270, { size: 44, font: 'sans', color: C.fg, alpha: fade(t, 5.1, 5.7) });
  g.text('none found', W / 2, 365, { size: 100, font: 'title', weight: 700, color: C.neq, alpha: fade(t, 7.2, 7.7) });
}

// ------------------------------------------------------------------ b2: the hit this autumn
// Re-voiced line, measured: "That argument took a hit this autumn:" 0–1.62 · "a claimed new three-SAT method" 1.9–3.6 ·
// "beats the limit most experts assumed," 3.65–5.58 · "though it is still far from fast." 5.86–7.39 ·
// "Aaronson's confidence fell from 97 to 95 percent." 7.85–11.25 ("to 95" ~10.2–10.7)
// A sketch on a log-time axis (shapes, not to scale): the limit most experts assumed (ETH, a conjecture, not a proved
// limit: exponential, a straight line here), the
// claimed method (F0.7: 2^O(n log log n/√log n), faster than every 2^(εn), still far from polynomial), and polynomial
// time, which flattens out.
const CH = { x0: 280, x1: 1280, y0: 790, y1: 240 };
const cx = u => CH.x0 + (CH.x1 - CH.x0) * u;
const oldY = u => CH.y0 - 520 * u;
const newY = u => CH.y0 - 520 * (u - 0.14 * u * u);
const fastY = u => CH.y0 - 175 * Math.log(1 + 4 * u) / Math.log(5);   // starts below the others and flattens
const curve = (f, p) => { const pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60; pts.push([cx(u), f(u)]); } return pts; };
function hit(g, s) {
  ground(g);
  const t = s.lt;
  header(g, 'THIS AUTUMN', fade(t, 0.1, 0.6));
  const aa = fade(t, 0.2, 0.8);
  g.line(CH.x0, CH.y0, CH.x1 + 20, CH.y0, { color: C.muted, width: 3, glow: 0, alpha: aa });
  g.line(CH.x0, CH.y0, CH.x0, CH.y1 - 20, { color: C.muted, width: 3, glow: 0, alpha: aa });
  g.text('time needed', CH.x0 + 18, CH.y1 - 20, { size: 30, font: 'mono', color: C.muted, align: 'left', alpha: aa });
  g.text('bigger inputs →', CH.x1 + 20, CH.y0 + 40, { size: 30, font: 'mono', color: C.muted, align: 'right', alpha: aa });
  // the limit most experts assumed (ETH is a conjecture)
  const po = easeInOut(seg(t, 0.5, 1.6));
  if (po > 0) g.path(curve(oldY), { color: C.tru, width: 5, glow: 0, progress: po });
  const la = fade(t, 1.3, 1.8), lh = 0.55 + 0.45 * fade(t, 4.4, 4.9);   // brightens on "the limit most experts assumed"
  g.text('the limit most experts', CH.x1 + 40, oldY(1) - 28, { size: 32, font: 'sans', weight: 700, color: C.tru, align: 'left', alpha: la * lh });
  g.text('assumed (ETH)', CH.x1 + 40, oldY(1) + 10, { size: 32, font: 'sans', weight: 700, color: C.tru, align: 'left', alpha: la * lh });
  // the claim bends under it
  const pn = easeInOut(seg(t, 2.0, 3.6));
  if (pn > 0) g.path(curve(newY), { color: C.neq, width: 6, glow: 0, progress: pn });
  const ln = fade(t, 3.2, 3.8);
  g.text('new 3-SAT method', CH.x1 + 40, newY(1) + 6, { size: 34, font: 'sans', weight: 700, color: C.neq, align: 'left', alpha: ln });
  g.text('claimed · Oct 2026', CH.x1 + 40, newY(1) + 50, { size: 30, font: 'mono', color: C.neq, align: 'left', alpha: ln });   // F0.7
  sup(g, '2', 'O(n log log n / √log n)', CH.x1 + 40, newY(1) + 116, { size: 44, esize: 28, color: C.muted, alpha: fade(t, 3.8, 4.4) });  // F0.7
  // the dent: where it slips under that limit
  const da = fade(t, 4.0, 4.6);
  if (da > 0) { const u = 0.8, x = cx(u); g.line(x, oldY(u) + 6, x, newY(u) - 6, { color: C.amber, width: 4, glow: 0, alpha: da }); g.text('beats it', x - 16, (oldY(u) + newY(u)) / 2 - 34, { size: 32, font: 'mono', weight: 700, color: C.amber, align: 'right', alpha: da }); }
  // polynomial: fast
  const pf = easeInOut(seg(t, 5.7, 6.6));
  if (pf > 0) g.path(curve(fastY), { color: C.eq, width: 6, glow: 0, progress: pf });
  g.text('fast (polynomial)', CH.x1 + 40, fastY(1), { size: 34, font: 'sans', weight: 700, color: C.eq, align: 'left', alpha: fade(t, 6.2, 6.7) });
  // the gap that is left
  const ga = easeOut(seg(t, 6.5, 7.1));
  if (ga > 0) {
    const x = CH.x1 - 10, ya = newY(1) + 14, yb = fastY(1) - 14, ym = (ya + yb) / 2;
    g.line(x, ym, x, ym - (ym - ya) * ga, { color: C.amber, width: 4, glow: 0 });
    g.line(x, ym, x, ym + (yb - ym) * ga, { color: C.amber, width: 4, glow: 0 });
    head(g, x, ya, -Math.PI / 2, { color: C.amber, alpha: ga }); head(g, x, yb, Math.PI / 2, { color: C.amber, alpha: ga });
    g.text('still far', x - 24, ym, { size: 40, font: 'title', weight: 700, color: C.amber, align: 'right', alpha: ga });
  }
}
// Aaronson's confidence: 97 → 95 on "from 97 to 95 percent" (~9.9–10.7 s into the line). F2.15
function sure(g, s) {
  ground(g);
  const t = s.lt, k = easeInOut(seg(t, 9.9, 10.7)), v = 97 - 2 * k;
  gauge(g, { v, a: fade(s.t, 0, 0.35), ghosts: k > 0 ? [{ v: 97, a: fade(t, 9.9, 10.2) }] : [], ev: 'after the 3-SAT claim', evA: fade(t, 10.6, 11.1) });
}

// ------------------------------------------------------------------ b3–b4: the electric fence (F2.8)
// One fence: the best method rises from below (blue: what fast methods reach), the best hardness proof comes down
// from above (red: what is NP-hard), and they meet at the same line. Sparks flicker on the wires.
function fence(g, x0, x1, y, { p = 1, a = 1, T = 0, posts = 125, spark = 1 } = {}) {
  if (a <= 0 || p <= 0) return;
  const xe = x0 + (x1 - x0) * easeInOut(p);
  for (const dy of [-26, 0, 26]) g.line(x0, y + dy, xe, y + dy, { color: C.amber, width: 3, glow: 0, alpha: a });
  for (let x = x0; x <= xe + 1; x += posts) g.line(x, y - 44, x, y + 44, { color: C.tru, width: 6, glow: 0, alpha: a });
  if (spark > 0) {
    const r = rng(1 + Math.floor(T * 10));
    for (let k = 0; k < 3; k++) {
      const sx = x0 + r() * (xe - x0), sy = y + (Math.floor(r() * 3) - 1) * 26, pts = [[sx, sy]];
      for (let j = 1; j <= 4; j++) pts.push([sx + j * 9, sy + (j % 2 ? -1 : 1) * (6 + r() * 10)]);
      g.path(pts, { color: C.amberHi, width: 3, glow: 0, alpha: a * spark * 0.9 });
    }
  }
}
// A column: blue from the floor up to the fence, red from the ceiling down to it.
function column(g, x, w, yF, { top = 230, bot = 820, up = 1, down = 1, a = 1 } = {}) {
  if (a <= 0) return;
  const hb = (bot - yF) * easeOut(up), hr = (yF - top) * easeOut(down);
  g.with(c => {
    c.globalAlpha *= a;
    c.fillStyle = 'rgba(77,163,255,0.22)'; c.fillRect(x - w / 2, bot - hb, w, hb);
    c.fillStyle = 'rgba(255,95,100,0.22)'; c.fillRect(x - w / 2, top, w, hr);
  });
  if (up > 0) g.line(x - w / 2, bot - hb, x + w / 2, bot - hb, { color: C.eq, width: 6, glow: 0, alpha: a });
  if (down > 0) g.line(x - w / 2, top + hr, x + w / 2, top + hr, { color: C.neq, width: 6, glow: 0, alpha: a });
}
// b3: "Second, the electric fence." 0–1.5 · "the best known method" ~3.0–4.0 · "the best hardness proof" ~4.1–5.4 ·
// "meet at exactly the same line" ~5.4–7.0
function electric(g, s) {
  ground(g);
  const t = s.lt, yF = 500;
  header(g, '2 · THE ELECTRIC FENCE', fade(t, 0, 0.4));
  const up = seg(t, 2.9, 4.0), down = seg(t, 4.1, 5.3);
  column(g, 960, 420, yF, { up, down });
  fence(g, 420, 1500, yF, { p: seg(t, 0.05, 1.2), T: s.T, spark: 0.4 + 0.6 * fade(t, 5.3, 5.6) });
  g.text('best known method', 720, 700, { size: 42, font: 'sans', weight: 700, color: C.eq, align: 'right', alpha: fade(t, 3.2, 3.8) });
  g.text('what fast methods reach', 720, 752, { size: 30, font: 'sans', color: C.muted, align: 'right', alpha: fade(t, 3.5, 4.0) });
  g.text('best hardness proof', 1200, 300, { size: 42, font: 'sans', weight: 700, color: C.neq, align: 'left', alpha: fade(t, 4.4, 5.0) });
  g.text('proved to be NP-hard', 1200, 352, { size: 30, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 4.7, 5.2) });
  g.text('the same line', 1530, yF + 2, { size: 38, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: fade(t, 5.6, 6.2) });
}

// b4 A: set cover, and what greedy does. A small instance where greedy needs 3 sets and the best uses 2, both computed
// here (an illustration, not data): 2 rows of 7 dots; the best cover is the two rows; greedy grabs column blocks.
const SC = { x0: 570, dx: 130, ys: [430, 570] };
const DOTS = []; for (let r = 0; r < 2; r++) for (let c = 0; c < 7; c++) DOTS.push({ r, c });
const SETS = [
  { name: 'A', cols: [0, 1, 2, 3], rows: [0, 1] }, { name: 'B', cols: [4, 5], rows: [0, 1] }, { name: 'C', cols: [6], rows: [0, 1] },
  { name: 'top', cols: [0, 1, 2, 3, 4, 5, 6], rows: [0] }, { name: 'bottom', cols: [0, 1, 2, 3, 4, 5, 6], rows: [1] },
].map(st => ({ ...st, has: DOTS.map((d, i) => st.cols.includes(d.c) && st.rows.includes(d.r) ? i : -1).filter(i => i >= 0) }));
const GREEDY = (() => {   // take the set covering the most uncovered dots, until all are covered
  const left = new Set(DOTS.map((_, i) => i)), picks = [];
  while (left.size) { let best = null, n = 0; for (const st of SETS) { const k = st.has.filter(i => left.has(i)).length; if (k > n) { n = k; best = st; } } picks.push(best); best.has.forEach(i => left.delete(i)); }
  return picks;
})();
const BEST = (() => {   // smallest cover by brute force over the 5 sets
  let best = SETS;
  for (let m = 1; m < 1 << SETS.length; m++) { const pick = SETS.filter((_, i) => m >> i & 1); const cov = new Set(pick.flatMap(st => st.has)); if (cov.size === DOTS.length && pick.length < best.length) best = pick; }
  return best;
})();
const dotXY = d => [SC.x0 + d.c * SC.dx, SC.ys[d.r]];
function hull(g, st, { stroke, fill = null, a = 1, pad = 46, width = 4, dash = null }) {
  const xs = st.cols.map(c => SC.x0 + c * SC.dx), ys = st.rows.map(r => SC.ys[r]);
  const x = Math.min(...xs) - pad, y = Math.min(...ys) - pad, w = Math.max(...xs) - Math.min(...xs) + 2 * pad, h = Math.max(...ys) - Math.min(...ys) + 2 * pad;
  box(g, x, y, w, h, { r: 26, stroke, fill, width, alpha: a, dash });
}
function setcover(g, s) {
  ground(g);
  const t = s.lt;
  g.text('SET COVER', W / 2, 165, { size: 64, font: 'title', weight: 700, color: C.fg, alpha: fade(t, 0.0, 0.4) });
  g.text('cover every dot, using as few sets as you can', W / 2, 232, { size: 34, font: 'sans', color: C.muted, alpha: fade(t, 0.1, 0.5) });
  GREEDY.forEach((st, i) => {
    const at = 0.8 + i * 0.55, a = fade(t, at, at + 0.3);
    hull(g, st, { stroke: C.muted, a: fade(t, 0.2, 0.6) * (1 - a), width: 3, dash: [8, 8], pad: 46 - i * 2 });
    hull(g, st, { stroke: C.eq, fill: 'rgba(77,163,255,0.16)', a, pad: 46 - i * 2 });
    const xs = st.cols.map(c => SC.x0 + c * SC.dx);
    g.text(String(i + 1), (Math.min(...xs) + Math.max(...xs)) / 2, SC.ys[0] - 82, { size: 34, font: 'mono', weight: 700, color: C.eq, alpha: a });
  });
  const ba = fade(t, 2.6, 3.0);
  BEST.forEach(st => hull(g, st, { stroke: C.amber, a: ba, pad: 30, width: 5 }));
  DOTS.forEach(d => { const [x, y] = dotXY(d); g.dot(x, y, 15, { color: C.fg, glow: 0, alpha: fade(t, 0.1, 0.5) }); });
  g.text(`greedy: ${GREEDY.length} sets`, 760, 740, { size: 40, font: 'mono', weight: 700, color: C.eq, alpha: fade(t, 2.1, 2.5) });
  g.text(`best: ${BEST.length} sets`, 1170, 740, { size: 40, font: 'mono', weight: 700, color: C.amber, alpha: ba });
  g.text('greedy always stays within a factor of about ln n', W / 2, 815, { size: 34, font: 'sans', color: C.fg, alpha: fade(t, 3.1, 3.6) });  // F2.8
}

// b4 B: the fence for set cover, then many fences. Re-voiced line, measured: "gets within a factor of about log n," 2.0–3.8 ·
// "and doing noticeably better is NP-hard." 4.05–6.21 · "If P equals NP," 6.67–7.92 ·
// "why would so many fences line up so neatly?" 8.05–10.12. The other fences are unnamed: "for many problems" (F2.8).
const MANY = [{ x: 330, yF: 500 }, { x: 650, yF: 410 }, { x: 960, yF: 600 }, { x: 1270, yF: 360 }, { x: 1590, yF: 540 }];
function fences(g, s) {
  ground(g);
  const t = s.lt, z = easeInOut(seg(t, 6.6, 7.5));
  g.text('SET COVER', W / 2, 165, { size: 64, font: 'title', weight: 700, color: C.fg, alpha: 1 - z });
  header(g, 'MANY PROBLEMS, ONE PATTERN', fade(t, 7.4, 7.9), 165);
  // the set cover column, shrinking into the first of many
  const x = 960 + (MANY[0].x - 960) * z, w = 420 + (170 - 420) * z, fx0 = x - w / 2 - 120 * (1 - z) - 20 * z, fx1 = x + w / 2 + 120 * (1 - z) + 20 * z;
  column(g, x, w, 500, { up: 1, down: seg(t, 4.5, 5.3) });
  fence(g, fx0, fx1, 500, { T: s.T, posts: 1 - z > 0.5 ? 125 : 95 });
  const la = 1 - fade(t, 6.6, 7.0);
  g.text('greedy', 720 - 0, 700, { size: 42, font: 'sans', weight: 700, color: C.eq, align: 'right', alpha: la });
  g.text('fast, within ≈ ln n', 720, 752, { size: 30, font: 'sans', color: C.muted, align: 'right', alpha: la });
  g.text('doing noticeably better:', 1200, 300, { size: 42, font: 'sans', weight: 700, color: C.neq, align: 'left', alpha: la * fade(t, 4.8, 5.3) });
  g.text('NP-hard', 1200, 352, { size: 42, font: 'sans', weight: 700, color: C.neq, align: 'left', alpha: la * fade(t, 5.6, 6.0) });
  g.text('≈ ln n', fx1 + 30, 502, { size: 40, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: la });
  g.text('set cover', MANY[0].x, 862, { size: 32, font: 'mono', weight: 700, color: C.fg, alpha: fade(t, 7.2, 7.6) });
  // the others, each meeting at its own line; they light up in turn on "line up so neatly"
  MANY.slice(1).forEach((f, i) => {
    const a = fade(t, 7.1 + i * 0.12, 7.5 + i * 0.12);
    column(g, f.x, 170, f.yF, { a, up: seg(t, 7.2 + i * 0.12, 7.8 + i * 0.12), down: seg(t, 7.2 + i * 0.12, 7.8 + i * 0.12) });
    fence(g, f.x - 105, f.x + 105, f.yF, { a, T: s.T + i, posts: 105, spark: fade(t, 8.2 + i * 0.35, 8.5 + i * 0.35) });
  });
  const lit = Math.floor(clamp((t - 8.1) / 0.4, 0, 5));
  MANY.forEach((f, i) => { if (i < lit) g.line(f.x - 85, f.yF, f.x + 85, f.yF, { color: C.amberHi, width: 9, glow: 0 }); });
}

// ------------------------------------------------------------------ b5: the world it would make (F2.7)
// "Third, the world it would make." 0–1.4 · "If P equals NP, Aaronson wrote," 1.8–4.1 · "everyone who could appreciate a
// symphony would be Mozart." 4.3–6.9. P = NP would make finding as easy as checking (F1.1).
const MOZART = 'Everyone who could appreciate a symphony would be Mozart.';   // F2.7, Aaronson 2006
function mozart(g, s) {
  ground(g);
  const t = s.lt;
  header(g, '3 · THE WORLD IT WOULD MAKE', fade(t, 0.1, 0.6));
  g.text('if P = NP', W / 2, 290, { size: 110, font: 'title', weight: 700, color: C.eq, alpha: fade(t, 1.8, 2.3) });
  g.text('finding would be as easy as checking', W / 2, 385, { size: 40, font: 'sans', color: C.muted, alpha: fade(t, 2.3, 2.9) });
  const size = 64, x = 300, w = 1320, lh = size * 1.28, y0 = 530;
  const rows = wrap(g, `“${MOZART}”`, w, size, 'sans', 700), rev = seg(t, 4.3, 6.4);
  rows.forEach((r, i) => g.text(r, x, y0 + i * lh, { size, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: clamp(rev * rows.length - i) }));
  g.with(c => { c.globalAlpha = fade(t, 4.2, 4.6); c.fillStyle = C.amber; c.fillRect(x - 40, y0 - size * 0.62, 7, (rows.length - 1) * lh + size * 1.24); });
  g.text('SCOTT AARONSON · 2006', x, y0 + (rows.length - 1) * lh + 86, { size: 34, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: fade(t, 3.2, 3.8), spacing: 3 });
}

export default {
  id: 'c1',
  shots: {
    b1: [search],
    b2: [{ draw: hit, w: 7.6 }, { draw: sure, w: 5.4 }],   // cut at 7.6 s, before "Aaronson's confidence" (7.85)
    b3: [electric],
    b4: [{ draw: setcover, w: 4.0 }, { draw: fences, w: 7.5 }],   // cut at 4.0 s, as "and doing noticeably better" starts
    b5: [mozart],
  },
};
