// THE TOUR AHEAD: where it stands (open, no accepted proof either way, F0.1), then the seven chapters as stops on a
// route, the next one (Two kinds of proof) lit, the rest lighting as they are named.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, backOut, lerp, clamp } from '../../src/ease.js';
import { ground, rope, wrap, TITLES } from '../../src/series.js';
import { on, box, chip } from './lib.js';

// ---- d1: open; no accepted proof either way -------------------------------------------------------------------------
function open(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt, y = 640;
  rope(g, { y, x0: 460, x1: 1460, lean: 0, width: 6, p: easeOut(seg(t, 0.1, 1.0)) });
  const k = backOut(seg(t, 1.35, 1.8)), a = easeOut(seg(t, 1.35, 1.55));
  g.text('OPEN', 960, 400, { size: 300 * (0.6 + 0.4 * k), font: 'title', weight: 700, color: C.amber, alpha: a, spacing: 12 });
  for (const [x, sym, col, t0] of [[560, 'P = NP', C.eq, 2.5], [1360, 'P ≠ NP', C.neq, 2.75]]) {
    const b = on(s, t0);
    g.text(sym, x, 720, { size: 56, font: 'title', weight: 700, color: col, alpha: b });
    g.text('no accepted proof', x, 776, { size: 32, font: 'sans', color: C.muted, alpha: b });
  }
}

// ---- d2, d3: the route of the tour -----------------------------------------------------------------------------------
const STOP = { x0: 210, dx: 250, y: 520, r: 36 };
const sx = (i) => STOP.x0 + i * STOP.dx;
const COL = [C.muted, C.amber, C.neq, C.eq, C.amber, C.amber, C.amber];
// when each stop lights: seconds into d2 (stop 1, "Next") or d3 (stops 2-6, as each is named)
const LIT = [null, ['d2', 1.8], ['d3', 0.3], ['d3', 1.45], ['d3', 2.45], ['d3', 4.6], ['d3', 6.65]];
const lineStart = (s, id) => s.chapter.lines.find((l) => l.id === id).start;

// a key (Equal: one fast method opens every lock) and a wall (Not equal: every method must be stopped), F1.7
function key(g, x, y, col, a) {
  g.circle(x - 46, y, 22, { color: col, width: 6, glow: 0, alpha: a });
  g.line(x - 24, y, x + 52, y, { color: col, width: 6, glow: 0, alpha: a });
  g.line(x + 30, y, x + 30, y + 20, { color: col, width: 6, glow: 0, alpha: a });
  g.line(x + 48, y, x + 48, y + 26, { color: col, width: 6, glow: 0, alpha: a });
}
function wall(g, x, y, col, a) {
  const bw = 40, bh = 20;
  g.with((c) => {
    c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = 3;
    for (let r = 0; r < 4; r++) for (let q = 0; q < 3; q++) { const ox = r % 2 ? bw / 2 : 0; c.strokeRect(x - 70 + q * bw + ox, y - 40 + r * bh, bw, bh); }
  });
}

function route(g, s) {
  ground(g, { grid: 0.3 });
  const T = s.T, d2 = lineStart(s, 'd2'), ct = T - d2;
  const litAt = (i) => (LIT[i] ? lineStart(s, LIT[i][0]) + LIT[i][1] : -1e9);
  const lit = (i) => easeOut(seg(T, litAt(i), litAt(i) + 0.45));
  g.text('P VS NP  ·  A GUIDED TOUR', 960, 150, { size: 34, font: 'mono', weight: 700, color: C.amber, spacing: 6, alpha: easeOut(seg(ct, 0, 0.5)) });
  // the traveller: the rope's knot, moving to the stop being named
  let tx = sx(0);
  for (let i = 1; i < 7; i++) { const p = easeInOut(seg(T, litAt(i) - 0.1, litAt(i) + 0.55)); if (p <= 0) break; tx = lerp(sx(i - 1), sx(i), p); }
  const ra = easeOut(seg(ct, 0, 0.6));
  g.line(sx(0), STOP.y, sx(6), STOP.y, { color: C.rule, width: 6, glow: 0, alpha: ra });
  g.line(sx(0), STOP.y, tx, STOP.y, { color: C.amber, width: 6, glow: 0, alpha: ra });
  // the knot travels along the line, under the stops; at a stop it shows as a ring around it
  g.with((c) => { c.globalAlpha = ra; c.fillStyle = C.bg; c.strokeStyle = C.amber; c.lineWidth = 4; c.beginPath(); c.arc(tx, STOP.y, 13, 0, 6.2832); c.fill(); c.stroke(); });
  g.dot(tx, STOP.y, 7, { color: C.amber, glow: 0, alpha: ra });
  for (let i = 0; i < 7; i++) {
    const x = sx(i), L = i === 0 ? 1 : lit(i), a = easeOut(seg(ct, 0.1 + i * 0.07, 0.5 + i * 0.07));
    const col = i === 0 ? C.muted : L > 0 ? COL[i] : C.rule;
    g.with((c) => { c.globalAlpha = a; c.fillStyle = i > 0 && L > 0 ? `rgba(9,12,11,1)` : '#0d1210'; c.beginPath(); c.arc(x, STOP.y, STOP.r, 0, 6.2832); c.fill(); });
    g.circle(x, STOP.y, STOP.r, { color: col, width: 4 + 2 * L, glow: 0, alpha: a });
    g.text(String(i), x, STOP.y + 2, { size: 32, font: 'mono', weight: 700, color: i === 0 ? C.muted : L > 0 ? C.fg : C.muted, alpha: a });
    wrap(g, TITLES[i].toUpperCase(), 226, 40, 'title', 700).forEach((row, k) =>
      g.text(row, x, STOP.y + 84 + k * 44, { size: 40, font: 'title', weight: 700, color: i === 0 ? C.muted : C.fg, alpha: a * (i === 0 ? 0.9 : 0.35 + 0.65 * L) }));
  }
  g.text('THIS VIDEO', sx(0), STOP.y - 70, { size: 28, font: 'mono', weight: 700, color: C.muted, alpha: easeOut(seg(ct, 0.3, 0.7)) });
  chip(g, sx(1), STOP.y - 72, 'NEXT', { color: C.amber, size: 32, a: lit(1), align: 'center', fill: 'rgba(9,12,11,0.95)' });
  for (let i = 0; i < 7; i++) { const near = clamp(1 - Math.abs(tx - sx(i)) / 40); if (near > 0) g.circle(sx(i), STOP.y, STOP.r + 12, { color: C.amber, width: 3, glow: 0, alpha: ra * near }); }
  // d2: why the next chapter: two different kinds of proof, a key and a wall (fades as d3 begins)
  const d3 = lineStart(s, 'd3'), ka = easeOut(seg(ct, 3.9, 4.4)) * (1 - easeOut(seg(T, d3 + 0.1, d3 + 0.6)));
  if (ka > 0) {
    const px = 560, py = 300;
    box(g, px - 330, py - 80, 660, 180, { a: 0.9 * ka, fill: 'rgba(17,24,21,0.96)', stroke: C.rule, r: 8 });
    key(g, px - 160, py - 14, C.eq, ka);
    wall(g, px + 175, py - 4, C.neq, ka);
    g.text('EQUAL: ONE KEY', px - 160, py + 60, { size: 36, font: 'title', weight: 700, color: C.eq, alpha: ka });
    g.text('NOT EQUAL: A WALL', px + 165, py + 60, { size: 36, font: 'title', weight: 700, color: C.neq, alpha: ka });
    g.line(px, py - 60, px, py + 80, { color: C.rule, width: 2, glow: 0, alpha: ka });
  }
}

export default {
  id: 'c3',
  shots: {
    d1: [open],
    d2: [route],
    d3: [route],
  },
};
