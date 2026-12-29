// What it is good for: with two layers of gates, one gate for each odd pattern. Then the limit proved in the 1980s, and the one nobody has.
import { D, F, C, W, U, NEAR, odd, sw, ring, floor, plate, head, say, mono, fade, seg, easeOut, easeInOut, lerp, NOTRUTH, BAND, SUB } from './lib.js';
const N7 = 7, ODD = Array.from({ length: 2 ** N7 }, (_, i) => Array.from({ length: N7 }, (_, b) => i >> (N7 - 1 - b) & 1)).filter(odd), BIG = (2n ** 59n).toLocaleString('en-US');
if (ODD.length !== D.gates[6]) throw new Error('gates');
const far = (g, a = 0.5) => { F.draw(g, { cam: NEAR, a: { ...NOTRUTH, links: 0.4, all: a }, boost: 1.4 }); floor(g); ring(g, U, NEAR, { r: 40 }); };
const strip = (g, p, x, y, q, a) => g.with(c => { c.globalAlpha *= a; p.forEach((v, i) => { c.fillStyle = v ? C.amber : '#2a3430'; c.fillRect(x + i * q, y, q - 3, q - 3); }); });
const GX = 150, GY = 300, DX = 128, DY = 44, Q = 14;
// c1 (voice: "two layers" 3.0, "each odd pattern" 5.9), c2 ("64 gates" 1.2, "sixty switches" 2.4)
function wall(g, n, hot = -1) { ODD.forEach((p, i) => { const k = Math.min(1, Math.max(0, n - i)); if (k > 0) strip(g, p, GX + (i % 8) * DX, GY + Math.floor(i / 8) * DY, Q, k); }); }
function layers(g, s) {
  const t = s.lt, a = fade(t, 2.6, 3.0), b = fade(t, 5.6, 5.9), n = ODD.length * easeInOut(seg(t, 5.8, 8.2)); far(g); plate(g, 96, 214, 1084, 452, { edge: C.amber });
  if (b < 1) { const o = a * (1 - b); mono(g, 'ONLY TWO LAYERS', 140, 262, { align: 'left', size: 32, color: C.amber, alpha: o });
    const gx = [0, 1, 2, 3].map(i => 330 + i * 200); [1, 0, 1, 1, 0, 1, 0].forEach((v, i) => { const x = 190 + i * 146; sw(g, x, 610, 84, v, { a: o }); gx.forEach(q => g.line(x, 584, q, 500, { color: '#5d6a65', width: 1.6, glow: 0, alpha: 0.6 * o })); });
    const gate = (x, y, str, w = 128) => { g.with(c => { c.globalAlpha = o; c.fillStyle = '#16201c'; c.strokeStyle = C.fg; c.lineWidth = 3; c.beginPath(); c.roundRect(x - w / 2, y - 30, w, 60, 14); c.fill(); c.stroke(); }); head(g, str, x, y + 2, 44, { alpha: o }); };
    gx.forEach(q => g.line(q, 442, 630, 356, { color: '#7b8a84', width: 3, glow: 0, alpha: o })); gx.forEach(q => gate(q, 470, 'AND')); gate(630, 326, 'OR'); say(g, '…', 1010, 470, { size: 50, color: C.muted, alpha: o }); }
  if (b > 0) { mono(g, 'ONE GATE FOR EACH ODD PATTERN', 140, 262, { align: 'left', size: 32, color: C.amber, alpha: b }); wall(g, n); }
  head(g, 'EVERY FLIP MATTERS, SO NO GATE CAN SKIP A SWITCH', 960, BAND, 80, { alpha: fade(t, 4.3, 4.7) });
}
function count(g, s) {
  const t = s.lt, b = fade(t, 2.3, 2.7); far(g); plate(g, 96, 214, 1084, 452, { edge: C.amber });
  mono(g, 'ONE GATE FOR EACH ODD PATTERN', 140, 262, { align: 'left', size: 32, color: C.amber }); wall(g, 99);
  head(g, `7 SWITCHES: ${ODD.length} GATES`, 960, BAND, 104, { alpha: 1 - b }); head(g, `60 SWITCHES: ${BIG} GATES`, 960, BAND, 80, { alpha: b, color: C.amber }); say(g, 'with two layers', 960, SUB, { color: C.muted });
}
// c3 (voice: "proved" 2.6, "any fixed number of layers" 4.1, "not equal" 7.2, "no cap" 9.0, "SAT" 11.2, "Nobody has" 11.7): back out to the whole field
function limit(g, s) {
  const t = s.lt, p = easeInOut(seg(t, 6.6, 8.2)), cam = F.camMix(NEAR, F.HOME, p), a = fade(t, 1.6, 2.0) * (1 - fade(t, 6.4, 6.8)), b = fade(t, 8.0, 8.4);
  F.draw(g, { cam, a: { ...NOTRUTH, links: lerp(0.4, 1.4, p), all: lerp(0.5, 1, p) }, side: { '-1': lerp(1, 0.45, p) }, boost: 1.4 }); floor(g, 1 - p); ring(g, U, cam, { r: lerp(40, 24, p) });
  plate(g, 96, 270, 1084, 330, { a, edge: C.fg }); head(g, 'PROVED IN THE 1980s', 146, 350, 96, { align: 'left', alpha: a }); say(g, 'With any fixed number of layers,', 146, 450, { align: 'left', size: 44, alpha: a }); say(g, 'odd or even takes exponentially many gates.', 146, 514, { align: 'left', size: 44, alpha: a });
  head(g, 'P ≠ NP', 1440, 150, 62, { color: C.neq, alpha: p }); head(g, 'P = NP', 480, 150, 62, { color: C.eq, alpha: 0.5 * p });
  plate(g, 96, 270, 900, 330, { a: b, edge: C.neq }); head(g, 'ONE WAY TO NOT EQUAL', 146, 350, 96, { align: 'left', alpha: b, color: C.neq }); say(g, 'Prove a limit like that for SAT,', 146, 450, { align: 'left', size: 44, alpha: b }); say(g, 'with no cap on the layers.', 146, 514, { align: 'left', size: 44, alpha: fade(t, 9.0, 9.4) });
  head(g, 'NOBODY HAS', 960, BAND, 112, { color: C.amber, alpha: fade(t, 11.6, 11.9) });
}
export default { id: 'c2', shots: { c1: [layers], c2: [count], c3: [limit] } };
