// What it is good for: with two layers of gates, one gate for each odd pattern. Then the limit proved in the 1980s, and the one nobody has.
import { D, F, C, W, U, STRIP, EDGE, WEB, odd, sw, ring, under, tie, top, sides, head, say, mono, fade, seg, easeInOut, lerp, NOTRUTH, BAND, SUB, CUT } from './lib.js';
const N7 = 7, ODD = Array.from({ length: 2 ** N7 }, (_, i) => Array.from({ length: N7 }, (_, b) => i >> (N7 - 1 - b) & 1)).filter(odd), BIG = (2n ** 59n).toLocaleString('en-US');
if (ODD.length !== D.gates[6]) throw new Error('gates');
const near = (g, p = 1) => { F.draw(g, { cam: p < 1 ? F.camMix(WEB, STRIP, p) : STRIP, a: { ...NOTRUTH, links: 0.6, all: 0.8 }, boost: 1.4 }); under(g, lerp(CUT, EDGE, p)); top(g); };
const strip = (g, p, x, y, q, a) => g.with(c => { c.globalAlpha *= a; p.forEach((v, i) => { c.fillStyle = v ? C.amber : '#2a3430'; c.fillRect(x + i * q, y, q - 3, q - 3); }); });
const Q = 13, DX = 105, DY = 34, GX = 960 - (15 * DX + 7 * Q - 3) / 2, GY = 596;
// c1 (voice: "two layers" 3.0, "each odd pattern" 5.9), c2 ("64 gates" 1.2, "sixty switches" 2.4)
const wall = (g, n) => ODD.forEach((p, i) => { const k = Math.min(1, Math.max(0, n - i)); if (k > 0) strip(g, p, GX + (i % 16) * DX, GY + Math.floor(i / 16) * DY, Q, k); });
function layers(g, s) {
  const t = s.lt, q = easeInOut(seg(t, 0.7, 1.7)), a = fade(t, 1.8, 2.2), b = fade(t, 5.6, 5.9), n = ODD.length * easeInOut(seg(t, 5.8, 8.2)); near(g, q); if (q < 1) ring(g, U, F.camMix(WEB, STRIP, q), { r: lerp(22, 40, q) }); else tie(g, fade(t, 1.7, 2.0));
  if (b < 1) { const o = a * (1 - b), X = i => 960 + (i - 1.5) * 260, gy = 652, sy = 744; [1, 0, 1, 1, 0, 1, 0].forEach((v, i) => { const x = 960 + (i - 3) * 156; for (let j = 0; j < 4; j++) g.line(x, sy - 22, X(j), gy + 28, { color: '#5d6a65', width: 1.6, glow: 0, alpha: 0.6 * o }); sw(g, x, sy, 84, v, { a: o }); });
    const gate = (x, y, str, w = 128) => { g.with(c => { c.globalAlpha = o; c.fillStyle = '#16201c'; c.strokeStyle = C.fg; c.lineWidth = 3; c.beginPath(); c.roundRect(x - w / 2, y - 28, w, 56, 14); c.fill(); c.stroke(); }); head(g, str, x, y + 2, 42, { alpha: o }); };
    [0, 1, 2, 3].forEach(j => g.line(X(j), gy - 28, 960, 592, { color: '#7b8a84', width: 3, glow: 0, alpha: o })); [0, 1, 2, 3].forEach(j => gate(X(j), gy, 'AND')); gate(960, 564, 'OR'); say(g, '…', X(3) + 110, gy, { size: 50, color: C.muted, alpha: o }); say(g, 'two layers of gates', 1160, 566, { align: 'left', size: 32, color: C.muted, alpha: o }); }
  if (b > 0) { mono(g, 'ONE GATE FOR EACH ODD PATTERN', 960, 556, { size: 32, color: C.amber, alpha: b }); wall(g, n); }
  head(g, 'NO GATE CAN SKIP A SWITCH', 960, 822, 84, { alpha: fade(t, 4.3, 4.7) });
}
function count(g, s) {
  const t = s.lt, b = fade(t, 2.3, 2.6), z7 = 1 - fade(t, 2.0, 2.25); near(g); tie(g); mono(g, 'ONE GATE FOR EACH ODD PATTERN', 960, 556, { size: 32, color: C.amber }); wall(g, 99);
  head(g, `7 SWITCHES: ${ODD.length} GATES`, 960, 786, 96, { alpha: z7 }); head(g, `60 SWITCHES: ${BIG} GATES`, 960, 786, 80, { alpha: b, color: C.amber }); say(g, 'with two layers', 960, 850, { color: C.muted, size: 30 });
}
// c3 (voice: "proved" 2.6, "any fixed number of layers" 4.1, "not equal" 7.2, "no cap" 9.0, "SAT" 11.2, "Nobody has" 11.7): back out to the whole field first, and all of it plays there
function limit(g, s) {
  const t = s.lt, p = easeInOut(seg(t, 0, 1.6)), cam = F.camMix(STRIP, F.HOME, p), o = 1 - fade(t, 6.4, 6.8), a = fade(t, 1.5, 1.9) * o, b = fade(t, 7.9, 8.3) * (1 - fade(t, 11.3, 11.6)), z = fade(t, 11.6, 11.9), k = fade(t, 6.9, 7.6);
  F.draw(g, { cam, a: { ...NOTRUTH, links: lerp(0.6, 1.4, p), all: lerp(0.8, 1, p) }, side: { '-1': lerp(1, 0.45, k) }, boost: 1.4 }); under(g, lerp(EDGE, CUT, p), 1 - p); top(g, 1 - p); if (p > 0) ring(g, U, cam, { r: lerp(40, 24, p) }); else tie(g);
  head(g, 'PROVED IN THE 1980s', 960, BAND, 104, { alpha: a }); say(g, 'with any fixed number of layers, odd or even takes exponentially many gates', 960, SUB, { size: 34, alpha: a }); sides(g, p, { eq: lerp(1, 0.5, k) });
  head(g, 'PROVE IT FOR SAT, WITH NO CAP ON LAYERS', 960, BAND, 92, { alpha: b }); say(g, 'one way to show P ≠ NP', 960, SUB, { color: C.neq, alpha: b }); head(g, 'NOBODY HAS', 960, BAND, 112, { color: C.amber, alpha: z });
}
export default { id: 'c2', shots: { c1: [layers], c2: [count], c3: [limit] } };
