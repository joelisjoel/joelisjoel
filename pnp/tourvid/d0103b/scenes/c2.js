import { C, stage, clue, box, arrow, line, head, mono, CX, CY, fade, seg, lerp, LX } from './lib.js';
// c1 (voice: "two choices" 1.0, "following chains" 1.9, "always settles" 3.3, "fast" 5.0)
function works(g, s) { const t = s.lt; stage(g); clue(g, 0, 1); clue(g, 1, 1); CX.forEach((x, i) => { const p = seg(t, 2.0 + i * 0.5, 2.3 + i * 0.5); box(g, x, CY, ['X IS ON', 'Y IS ON', 'X IS OFF'][i], lerp(0.35, 1, p), { c: i === 2 ? C.amber : C.fg }); if (i) arrow(g, CX[i - 1] + 118, CY, x - 118, CY, 1, { a: lerp(0.35, 1, p) }); });
  line(g, 'SO X HAS TO BE OFF', 1 - fade(t, 0, 0.2), C.amber); line(g, 'TWO CHOICES: FOLLOW THE CHAINS', fade(t, 0.9, 1.3) * (1 - fade(t, 3.0, 3.3))); line(g, 'IT ALWAYS WORKS, AND IT’S FAST', fade(t, 3.4, 3.8)); }
// The tree: each step has two ways to go, four steps deep. Columns by step, rows evenly spread.
const TX = n => 800 + n * 220, TY = (n, k) => 660 + (k - (2 ** n - 1) / 2) * (200 / 2 ** n) * 1.0, STEP = [2.7, 5.8, 7.0, 7.3];
const tree = (g, at, a = 1) => { for (let n = 0; n < 4; n++) for (let k = 0; k < 2 ** n; k++) { const p = at === null ? 1 : seg(at, STEP[n], STEP[n] + 0.4); for (const j of [0, 1]) if (p > 0) { const x0 = TX(n), y0 = TY(n, k), x1 = TX(n + 1), y1 = TY(n + 1, 2 * k + j); g.line(x0, y0, lerp(x0, x1, p), lerp(y0, y1, p), { color: C.fg, width: n < 2 ? 5 : 3, glow: 0, alpha: a }); if (p >= 1) g.dot(x1, y1, n < 2 ? 9 : 6, { color: C.fg, glow: 0, alpha: a }); } } };
const three = (g, a) => { if (a <= 0) return; g.with(q => { q.globalAlpha = a; q.fillStyle = C.field; q.fillRect(LX, 560, 420, 200); }); ['X IS OFF', 'Y IS ON', 'Z IS ON'].forEach((T, i) => { head(g, T, LX + 250, 594 + i * 66, 50, { alpha: a }); if (i) mono(g, 'or', LX + 70, 594 + i * 66, { size: 30, alpha: a }); }); };
const root = (g, a) => box(g, TX(0) - 98, 660, 'X IS ON', a, { w: 180, h: 76 });
const names = (g, a) => { mono(g, 'Y?', TX(1), TY(1, 0) - 32, { size: 32, color: C.fg, alpha: a }); mono(g, 'Z?', TX(1), TY(1, 1) + 34, { size: 32, color: C.fg, alpha: a }); };
// c2 (voice: "three choices" 0.9, "if X is on" 1.8, "Y is on" 2.9, "or Z is" 3.7, "can't tell which" 4.4, "splits" 5.9, "splits again" 6.8)
function split(g, s) { const t = s.lt, o = 1 - fade(t, 0, 0.4); stage(g); clue(g, 0, o); clue(g, 1, o); CX.forEach((x, i) => { box(g, x, CY, ['X IS ON', 'Y IS ON', 'X IS OFF'][i], o, { c: i === 2 ? C.amber : C.fg }); if (i) arrow(g, CX[i - 1] + 118, CY, x - 118, CY, 1, { a: o }); });
  three(g, fade(t, 0.6, 1.0)); root(g, fade(t, 1.7, 2.0)); tree(g, t); names(g, fade(t, 3.0, 3.4));
  line(g, 'IT ALWAYS WORKS, AND IT’S FAST', 1 - fade(t, 0, 0.2)); line(g, 'NOW GIVE EACH CLUE THREE CHOICES', fade(t, 0.4, 0.8) * (1 - fade(t, 2.4, 2.7))); line(g, 'Y OR Z? YOU CAN’T TELL', fade(t, 2.9, 3.3) * (1 - fade(t, 5.2, 5.5))); line(g, 'THE CHAIN SPLITS, AGAIN AND AGAIN', fade(t, 5.6, 6.0)); }
// c3 (voice: "nobody knows" 1.2, "always fast" 2.4, "find one" 3.4, "P equals NP" 4.4, "prove there isn't one" 5.4, "it doesn't" 6.8)
function stakes(g, s) { const t = s.lt; stage(g); three(g, 1); root(g, 1); tree(g, null); names(g, 1); line(g, 'THE CHAIN SPLITS, AGAIN AND AGAIN', 1 - fade(t, 0, 0.3)); line(g, 'THREE CHOICES: NO KNOWN WAY IS ALWAYS FAST', fade(t, 0.6, 1.0) * (1 - fade(t, 3.0, 3.3)));
  line(g, 'FIND A FAST WAY, AND P = NP', fade(t, 3.4, 3.8) * (1 - fade(t, 5.0, 5.3)), C.eq); line(g, 'PROVE THERE ISN’T ONE, AND P ≠ NP', fade(t, 5.4, 5.8), C.neq); }
export default { id: 'c2', shots: { c1: [works], c2: [split], c3: [stakes] } };
