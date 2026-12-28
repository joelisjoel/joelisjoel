// The map of chapter 6: which results would answer P vs NP. One world, one camera; every scene shows part of it.
// What each mark means (nothing here is ornament, and nothing is random):
//   a box or a dot   one result that could be proved. Hollow: not proved. Amber: claimed, and still being checked.
//   an arrow         a proved theorem: prove the result at its tail, and the one at its head follows.
//   blue, red        the arrow's head or tail is P = NP (blue) or P ≠ NP (red). Pale: neither.
//   dashed           a 22nd dot and its arrow, which join only if the result pointing at it is proved.
// The dots are Karp's 21 problems in the order of his 1972 list (F6.10): "a fast method for this one".
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, clamp, lerp } from '../../src/ease.js';

export const KARP = ['SAT', '0-1 integer programming', 'Clique', 'Set packing', 'Node cover', 'Set covering', 'Feedback node set', 'Feedback arc set',
  'Directed Hamilton circuit', 'Undirected Hamilton circuit', '3-SAT', 'Chromatic number', 'Clique cover', 'Exact cover', 'Hitting set', 'Steiner tree',
  '3-dimensional matching', 'Knapsack', 'Job sequencing', 'Partition', 'Max cut'];
export const EQ = { x: 430, y: 640 }, NE = { x: 2770, y: 640 }, PILL = { hw: 262, hh: 122 };
const DX = 960, DY = i => 200 + i * 44;                                     // the dots' column
const CW = 456, CH = 168;                                                   // a box
export const BOX = {
  circ: { x: 2090, y: 270, rows: ['NP needs', 'big circuits'], side: 'ne' },             // NP not in P/poly: F2.19
  proofs: { x: 2090, y: 640, rows: ['long proofs,', 'in every system'], side: 'ne' }, // NP differs from coNP: F2.36
  owf: { x: 2090, y: 1010, rows: ['a one-way', 'function exists'], side: 'ne' },        // F2.11
  nexp: { x: 1500, y: 270, rows: ['NEXP needs', 'big circuits'] },                      // F6.1, F6.8
  vp: { x: 1500, y: 640, rows: ['VP ≠ VNP'], claimed: true },                           // F0.10, F0.11, F0.13
  mcsp: { x: 1500, y: 1010, rows: ['smallest circuit', 'is NP-hard'] },                  // F6.4, F6.9
};
export const FULL = { x: 1600, y: 640, z: 0.6 }, LEFT = { x: 1207, y: 640, z: 0.82 };
const MIDY = 500;   // the screen height the camera looks at: the band between the credits and the captions
export const mixCam = (a, b, e) => ({ x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e), z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), e)) });
export const at = (cam, x, y) => [(x - cam.x) * cam.z + W / 2, (y - cam.y) * cam.z + MIDY];

const bez = (p, u) => { const v = 1 - u, k = [v * v * v, 3 * v * v * u, 3 * v * u * u, u * u * u]; return [0, 1].map(d => k.reduce((s, w, i) => s + w * p[i][d], 0)); };
// a curved arrow: p 0..1 draws it out from its tail; the head rides at the tip
function curve(g, pts, { color, width, head, p = 1, a = 1, dash = null }) {
  if (p <= 0 || a <= 0) return;
  const N = 40, n = Math.max(2, Math.round(N * p)), tip = bez(pts, p), back = bez(pts, Math.max(0, p - 0.05)), an = Math.atan2(tip[1] - back[1], tip[0] - back[0]);
  g.with(c => {
    c.globalAlpha *= a; c.strokeStyle = c.fillStyle = color; c.lineWidth = width; c.lineCap = 'round'; c.lineJoin = 'round'; if (dash) c.setLineDash(dash);
    c.beginPath(); for (let i = 0; i <= n; i++) { let [x, y] = bez(pts, p * i / n); if (i === n) { x -= Math.cos(an) * head * 0.7; y -= Math.sin(an) * head * 0.7; } i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.setLineDash([]);
    c.beginPath(); c.moveTo(tip[0], tip[1]); for (const s of [-0.5, 0.5]) c.lineTo(tip[0] - Math.cos(an + s) * head, tip[1] - Math.sin(an + s) * head); c.closePath(); c.fill();
  });
}
const rim = (P, th) => [P.x + Math.sign(Math.cos(th)) * (PILL.hw - PILL.hh) + (PILL.hh + 8) * Math.cos(th), P.y + (PILL.hh + 8) * Math.sin(th)];   // a point on a pill's round end
const dotArrow = i => { const y = DY(i), th = lerp(-1.36, 1.36, i / 21), e = rim(EQ, th); return [[DX - 18, y], [DX - 120, y], [e[0] + 110 * Math.cos(th) + 30, e[1] + 110 * Math.sin(th)], e]; };
const boxArrow = b => { const th = Math.PI - (b.y - 640) / 370 * 0.95, e = rim(NE, th), x = b.x + CW / 2 + 6; return [[x, b.y], [x + 80, b.y], [e[0] + 100 * Math.cos(th), e[1] + 100 * Math.sin(th)], e]; };
const nexpArrow = [[EQ.x, EQ.y - PILL.hh - 6], [EQ.x, 20], [1010, 0], [BOX.nexp.x - CW / 2 - 8, BOX.nexp.y - 20]];
const mcspArrow = [[BOX.mcsp.x - CW / 2 - 6, BOX.mcsp.y + 40], [1160, 1040], [1080, DY(21)], [DX + 24, DY(21)]];

export function pill(g, P, { a = 1, lit = 0 } = {}) {
  if (a <= 0) return; const col = P === EQ ? C.eq : C.neq;
  g.with(c => { c.globalAlpha *= a; c.fillStyle = C.bg; c.strokeStyle = col; c.lineWidth = 9; c.beginPath(); c.roundRect(P.x - PILL.hw, P.y - PILL.hh, PILL.hw * 2, PILL.hh * 2, PILL.hh); c.fill(); if (lit > 0) { c.fillStyle = col; c.globalAlpha *= 0.32 * lit; c.fill(); c.globalAlpha /= 0.32 * lit; } c.stroke(); });
  g.text(P === EQ ? 'P = NP' : 'P ≠ NP', P.x, P.y + 11, { size: 158, font: 'title', weight: 700, color: C.fg, alpha: a, spacing: 2 });
}
export function card(g, b, { a = 1, T = 0, hot = 0 } = {}) {
  if (a <= 0) return; const col = b.claimed ? C.amber : b.side === 'ne' ? C.neq : C.tru;
  g.with(c => { c.globalAlpha *= a; c.fillStyle = '#0f1412'; c.strokeStyle = col; c.lineWidth = 5 + 5 * hot; c.beginPath(); c.roundRect(b.x - CW / 2, b.y - CH / 2, CW, CH, 22); c.fill(); c.stroke(); });
  b.rows.forEach((r, i) => g.text(r, b.x, b.y + (i - (b.rows.length - 1) / 2) * 60 + 3, { size: b.rows.length > 1 ? 50 : 76, font: b.rows.length > 1 ? 'sans' : 'title', weight: 700, color: C.fg, alpha: a }));
}

// The map. Each value is 0..1: how much of that part is there.
//   eq, ne: the answers · dots: the 21 dots, in list order · fan: their arrows · one: how far the first dot's arrow stands out
//   all: every dot solved together · names: the problems' names · circ, proofs, owf, nexp, vp, mcsp: the boxes
//   ways: the three red arrows, or one value each · true: the arrow from P = NP to the landmark · extra: the 22nd dot, dashed
//   dim: everything but `keep` steps back · heavy: thicker arrows, for the cover
export function map(g, cam, v = {}, T = 0) {
  const o = { eq: 1, ne: 1, dots: 1, fan: 1, one: 0, all: 0, names: 0, circ: 1, proofs: 1, owf: 1, nexp: 0, vp: 0, mcsp: 0, ways: [1, 1, 1], true: 0, extra: 0, dim: 0, keep: [], heavy: 1, hot: {}, litEq: 0, litNe: 0, ...v };
  const k = n => o.keep.includes(n) ? 1 : 1 - 0.72 * o.dim;
  g.with(c => {
    c.translate(W / 2, MIDY); c.scale(cam.z, cam.z); c.translate(-cam.x, -cam.y);
    for (let i = 0; i < 21; i++) {
      const on = clamp(o.dots * 21 - i), f = clamp(o.fan * 21 - i), a = k('dots'), first = i === 0 ? o.one : 0; if (on <= 0) continue;
      curve(g, dotArrow(i), { color: C.eq, width: (3.4 + 7 * first) * o.heavy, head: (22 + 16 * first) * (o.heavy > 1 ? 1.35 : 1), p: easeOut(f), a: a * (0.85 - 0.45 * (o.one > 0 && i ? o.one * (1 - o.all) : 0)) });
      g.circle(DX, DY(i), 14 * easeOut(on), { color: C.eq, width: 4.5, glow: 0, alpha: a, fill: C.bg });
      if (o.all > 0 || first > 0) g.dot(DX, DY(i), 14, { color: C.eq, glow: 0, alpha: a * Math.max(first, o.all) });
      if (o.names > 0) g.text(KARP[i], DX + 40, DY(i) + 2, { size: 36, font: 'sans', weight: i === 0 && o.one > 0 ? 700 : 400, color: C.fg, align: 'left', alpha: a * on * o.names });
    }
    ['circ', 'proofs', 'owf'].forEach((n, i) => { curve(g, boxArrow(BOX[n]), { color: C.neq, width: 9 * o.heavy, head: 40 * (o.heavy > 1 ? 1.3 : 1), p: easeOut(o.ways[i]), a: k(n) * o[n] }); });   // an arrow fades with the box it starts from
    curve(g, nexpArrow, { color: C.eq, width: 9, head: 40, p: easeInOut(o.true), a: k('nexp') * o.nexp });
    if (o.extra > 0) {
      const y = DY(21); curve(g, mcspArrow, { color: C.tru, width: 6, head: 30, p: easeInOut(seg(o.extra, 0, 0.5)), a: k('mcsp') });
      const e = seg(o.extra, 0.5, 0.7); if (e > 0) { g.with(cc => { cc.setLineDash([9, 8]); g.circle(DX, y, 14 * easeOut(e), { color: C.eq, width: 4.5, glow: 0, alpha: k('mcsp'), fill: C.bg }); }); }
      curve(g, dotArrow(21), { color: C.eq, width: 4, head: 24, p: easeOut(seg(o.extra, 0.6, 1)), a: k('mcsp'), dash: [14, 12] });
    }
    for (const n of Object.keys(BOX)) card(g, BOX[n], { a: o[n] * k(n), hot: o.hot[n] || 0, T });
    pill(g, EQ, { a: o.eq * k('eq'), lit: o.litEq }); pill(g, NE, { a: o.ne * k('ne'), lit: o.litNe });
  });
}

// The cover: the whole map without its words, so the shape reads at thumbnail size: many arrows into one answer, three into the
// other, and three famous results in between with none.
export function hero(g, t) {
  const cam = { x: 1600, y: 700, z: 0.6 };
  map(g, cam, { nexp: 1, vp: 1, mcsp: 1, heavy: 1.7 }, t);
}

// How an arrow reads: two boxes and the theorem between them.
export function demo(g, t, a) {
  if (a <= 0) return; const y = 500, w = 300, h = 130, x0 = 640, x1 = 1280;
  const bx = (x, s, al) => { g.with(c => { c.globalAlpha *= al * a; c.fillStyle = '#0f1412'; c.strokeStyle = C.tru; c.lineWidth = 5; c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, 18); c.fill(); c.stroke(); }); g.text(s, x, y + 2, { size: 40, font: 'sans', weight: 700, color: C.fg, alpha: al * a }); };
  bx(x0, 'prove this', easeOut(seg(t, 1.5, 1.9))); bx(x1, 'that follows', easeOut(seg(t, 2.3, 2.7)));
  curve(g, [[x0 + w / 2 + 8, y], [900, y], [1000, y], [x1 - w / 2 - 10, y]], { color: C.tru, width: 8, head: 32, p: easeOut(seg(t, 1.9, 2.4)), a });
}
// The key, one row under the map.
export function legend(g, a, { y = 850, more = 0 } = {}) {   // more: the amber box and the dashed dot too
  if (a <= 0) return; let x = more ? 236 : 500; const o = { size: 30, font: 'sans', color: C.muted, align: 'left', alpha: a };
  curve(g, [[x, y], [x + 20, y], [x + 40, y], [x + 70, y]], { color: C.tru, width: 5, head: 20, a }); x += 88;
  x += g.text('a proved link', x, y + 2, o) + 60;
  g.circle(x + 12, y, 11, { color: C.tru, width: 4, glow: 0, alpha: a }); g.with(c => { c.globalAlpha *= a; c.strokeStyle = C.tru; c.lineWidth = 4; c.beginPath(); c.roundRect(x + 36, y - 14, 46, 28, 6); c.stroke(); }); x += 100;
  x += g.text('not proved yet', x, y + 2, o) + 60;
  if (!more) return;
  g.with(c => { c.globalAlpha *= a; c.strokeStyle = C.amber; c.lineWidth = 4; c.beginPath(); c.roundRect(x, y - 14, 46, 28, 6); c.stroke(); }); x += 64;
  x += g.text('claimed, being checked', x, y + 2, o) + 60;
  g.with(c => { c.setLineDash([7, 6]); g.circle(x + 12, y, 11, { color: C.eq, width: 4, glow: 0, alpha: a }); }); x += 42;
  g.text('would join, if proved', x, y + 2, o);
}
// A short verdict in a thin box, centred.
export function verdict(g, s, x, y, a, color = C.amber, size = 30) {
  if (a <= 0) return; const w = g.measure(s, { size, font: 'mono', weight: 700 }) + 36;
  g.with(c => { c.globalAlpha *= a; c.fillStyle = 'rgba(9,12,11,0.94)'; c.strokeStyle = color; c.lineWidth = 2.5; c.beginPath(); c.rect(x - w / 2, y - 25, w, 50); c.fill(); c.stroke(); });
  g.text(s, x, y + 2, { size, font: 'mono', weight: 700, color, alpha: a });
}
export { curve };
