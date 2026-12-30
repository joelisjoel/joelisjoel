// What they left open: 905 claims on the map of Dec 12, the 70 still open at the pause, and what those are.
import { D, F, C, sides, head, say, mono, fade, fmt, seg, lerp, easeInOut, ring, floor, plate, lights, card, OPEN, LEFT, CLOSED, DIREC, PUZZLE, CLOSE, RED, BAND, SUB, NOTRUTH, SMALL, small, leader } from './lib.js';
const N = o => fmt(o.length), E = LEFT.filter(u => u.s < 0), Q = LEFT.filter(u => u.s > 0), cl = D.closed;
// c1 (voice: "map of December 12" 2.5, "905" 4.8)
function then(g, s) { const t = s.lt, p = fade(t, 4.0, 4.8), a = fade(t, 4.7, 5.1), b = fade(t, 2.0, 2.4) * (1 - fade(t, 3.9, 4.3)); const z = easeInOut(seg(t, 0, 1.3)); lights(g, OPEN, { cam: F.camMix(SMALL, F.HOME, z), a: p, dim: lerp(1, 0.13, p), links: lerp(1.6, 0.25, p), r: 3.6 }); small(g, 1 - z);
  head(g, 'OUR MAP OF DECEMBER 12', 960, BAND, 104, { alpha: b }); say(g, 'one mark = one claim', 960, SUB, { color: C.muted, alpha: b });
  head(g, `${N(OPEN)} CLAIMS WERE OPEN`, 960, BAND, 112, { alpha: a }); say(g, 'still waiting for a proof or an answer', 960, SUB, { color: C.muted, alpha: a }); }
// c2 (voice: "all but 70" 0.9, "closed" 2.2, "Ten" 3.0, "sixty" 4.6)
function now(g, s) { const t = s.lt, p = easeInOut(seg(t, 0.9, 2.6)), a = fade(t, 1.6, 2.0) * (1 - fade(t, 2.7, 3.0)), e = fade(t, 3.0, 3.3), n = fade(t, 4.5, 4.8), w = fade(t, 5.6, 6.0); lights(g, LEFT, { soft: CLOSED, sa: 1 - p, r: lerp(3.6, 4.8, p) }); sides(g);
  head(g, `${N(OPEN)} CLAIMS WERE OPEN`, 960, BAND, 112, { alpha: 1 - fade(t, 1.0, 1.4) }); head(g, `${N(LEFT)} STILL OPEN AT THE PAUSE`, 960, BAND, 112, { color: C.amber, alpha: a });
  head(g, N(E), 480, BAND - 6, 130, { color: C.eq, alpha: e }); head(g, N(Q), 1440, BAND - 6, 130, { color: C.neq, alpha: n }); say(g, 'still open, equal', 480, SUB, { color: C.muted, size: 30, alpha: e }); say(g, 'still open, not equal', 1440, SUB, { color: C.muted, size: 30, alpha: n });
  say(g, `of the ${fmt(CLOSED.length)} closed, ${cl.settled}`, 960, BAND - 24, { color: C.muted, size: 30, alpha: w }); say(g, 'closed with a result', 960, BAND + 18, { color: C.muted, size: 30, alpha: w }); }
// c3 (voice: "Seventeen" 1.3, "big directions" 2.7, "long roads" 4.1)
const NAMES = ['proof complexity', 'threshold circuits', 'matrix rigidity', 'the natural proofs barrier'];
function direc(g, s) { const t = s.lt, p = easeInOut(seg(t, 0.2, 1.4)), cam = F.camMix(F.HOME, RED, p), k = fade(t, 1.3, 1.7), a = fade(t, 0.9, 1.3); lights(g, LEFT, { cam, a: lerp(1, 0.25, k), r: 4.8 }); sides(g, 1 - p); DIREC.forEach(u => ring(g, u, cam, { r: 15, a: k, width: 4 })); floor(g, p);
  card(g, 'STILL OPEN, FOR NOT EQUAL', 'BIG DIRECTIONS', a); NAMES.forEach((n, i) => say(g, n, 136, 452 + i * 48, { align: 'left', size: 36, alpha: fade(t, 2.6 + i * 0.45, 3.0 + i * 0.45) }));
  head(g, N(DIREC), 600, BAND - 6, 124, { color: C.amber, alpha: k }); say(g, 'broad questions, each a long road', 600, SUB, { color: C.muted, size: 30, alpha: k }); }
// c4 (voice: "twenty" 0.3, "one stubborn puzzle" 1.3, "fourteen rectangles" 2.9, "this table" 5.6): the affine plane of order five
const CELLS = []; for (let x = 0; x < 5; x++) for (let y = 0; y < 5; y++) for (let l = 0; l < 30; l++) if (l < 25 ? (Math.floor(l / 5) * x + l % 5) % 5 === y : l - 25 === x) CELLS.push([x * 5 + y, l]);
if (CELLS.length !== 150 || new Set(CELLS.map(c => c[1])).size !== 30) throw new Error('the table is not the affine plane of order five');
function puzzle(g, s) { const t = s.lt, k = fade(t, 0.3, 0.7), a = fade(t, 1.2, 1.6), q = 15.2, x0 = 262, y0 = 238, w = 30 * q, h = 25 * q; lights(g, LEFT, { cam: RED, a: 0.25, r: 4.8 }); DIREC.forEach(u => ring(g, u, RED, { r: 15, a: 1 - k, width: 4 })); PUZZLE.forEach(u => ring(g, u, RED, { r: 15, a: k, width: 4 })); floor(g);
  card(g, 'STILL OPEN, FOR NOT EQUAL', 'BIG DIRECTIONS', 1 - k); plate(g, 96, 214, 760, 470, { edge: C.neq, a: Math.max(k, a) });
  g.with(c => { c.globalAlpha = a; c.fillStyle = C.neq; for (const [r, l] of CELLS) c.fillRect(x0 + l * q + 1.5, y0 + r * q + 1.5, q - 3, q - 3); c.strokeStyle = '#4a5650'; c.lineWidth = 1; c.beginPath(); for (let i = 0; i <= 30; i++) { c.moveTo(x0 + i * q, y0); c.lineTo(x0 + i * q, y0 + h); } for (let i = 0; i <= 25; i++) { c.moveTo(x0, y0 + i * q); c.lineTo(x0 + w, y0 + i * q); } c.stroke(); });
  const L = PUZZLE.map(u => F.at(u, RED)).sort((p, q) => p[0] - q[0])[0]; leader(g, L, [856, L[1]], { r: 15, a: Math.max(k, a) });
  mono(g, `25 rows, 30 columns, ${750 - CELLS.length} empty squares`, 476, y0 + h + 36, { size: 26, alpha: a });
  head(g, N(PUZZLE), 600, BAND - 6, 124, { color: C.amber, alpha: k * (1 - fade(t, 2.5, 2.9)) }); say(g, 'one puzzle, and the pieces it was cut into', 600, SUB, { color: C.muted, size: 30, alpha: k * (1 - fade(t, 2.5, 2.9)) });
  head(g, 'CAN 14 RECTANGLES COVER THEM?', 960, BAND, 104, { alpha: fade(t, 2.9, 3.3) }); say(g, 'a rectangle = any set of rows with any set of columns, no red inside', 960, SUB, { color: C.muted, size: 30, alpha: fade(t, 3.6, 4.0) }); }
// c5 (voice: "closest to the middle" 0.4, "equal's" 1.7, "which step" 2.9, "barrier" 4.7, "1975" 5.5)
const NEAR = { x: CLOSE.x + 250, y: CLOSE.y + 60, z: 2.1 };
function close(g, s) { const t = s.lt, p = easeInOut(seg(t, 0.1, 1.8)), cam = F.camMix(RED, NEAR, p), k = fade(t, 1.3, 1.7); lights(g, LEFT, { cam, a: 0.9, r: 4.8 }); PUZZLE.forEach(u => ring(g, u, cam, { r: 15, a: 1 - fade(t, 0, 0.4), width: 4 })); leader(g, ring(g, CLOSE, cam, { r: 40, a: k }), [960, F.at(CLOSE, cam)[1]], { r: 40, a: k }); floor(g);
  card(g, 'STILL OPEN, FOR EQUAL', 'CLOSEST TO THE MIDDLE', k, { x: 960, w: 830, col: C.eq }); [['Which step of its three-coloring plan', 2.6], ['gets past the barrier found by', 3.8], ['Baker, Gill and Solovay?', 4.5]].forEach(([l, at], i) => say(g, l, 1000, 460 + i * 52, { align: 'left', size: 40, alpha: fade(t, at, at + 0.4) }));
  head(g, 'A BARRIER PROVED IN 1975', 960, BAND, 104, { color: C.amber, alpha: fade(t, 4.6, 5.0) }); say(g, 'some ways of arguing can’t settle P vs NP, either way', 960, SUB, { color: C.muted, alpha: fade(t, 5.4, 5.8) }); }
// c6 (voice: "the old map" 0.9, "whole project" 2.3, "26 thousand" 3.8)
const W0 = D.waiting;
function rest(g, s) { const t = s.lt, p = easeInOut(seg(t, 0, 1.4)), a = fade(t, 3.3, 3.8); lights(g, LEFT, { cam: F.camMix(NEAR, F.HOME, p), r: 4.8 }); floor(g, 1 - p); sides(g, p);
  head(g, `${fmt(W0.total)} TASKS WAITING`, 960, BAND, 116, { color: C.amber, alpha: a }); say(g, `${fmt(W0.eq)} for equal, ${fmt(W0.ne)} for not equal, ${fmt(W0.truth)} for checking known results`, 960, SUB, { color: C.muted, size: 30, alpha: fade(t, 4.4, 4.8) }); }
export default { id: 'c2', shots: { c1: [then], c2: [now], c3: [direc], c4: [puzzle], c5: [close], c6: [rest] } };
