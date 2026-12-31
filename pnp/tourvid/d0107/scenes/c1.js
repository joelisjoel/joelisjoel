import { D, F, C, A, LIST, SMALL, mark, stage, rounds, row, ring, glow, head, say, mono, fade, seg, easeInOut, lerp, NOTRUTH, LIT, small, sides } from './lib.js';
const RX = 1602;   // the words beside the squares
const side = (g, a, b, { c = C.fg, al = 1, size = 60, y = 650 } = {}) => { head(g, a, RX, y, size, { color: c, alpha: al }); if (b) say(g, b, RX, y + 54, { size: 30, color: C.muted, alpha: al }); };
const grow = (t, at, n, d) => n * seg(t, at, at + d);
// b1 (voice: "round one" 2.9, "one step for program one" 3.7, "each new round doubles" 5.3, "one more program" 7.6): the field steps back, the first three rounds
function rules(g, s) { const t = s.lt, z = easeInOut(seg(t, 0, 1.4)), cam = F.camMix(F.HOME, SMALL, z); F.draw(g, { cam, lit: LIT, dim: lerp(0.3, 0.5, z), a: { ...NOTRUTH, links: lerp(0.6, 1.2, z) }, boost: 1.5 }); glow(g, LIST, cam, { r: lerp(4, 3, z) }); small(g, z);
  const q = 1 - fade(t, 2.6, 2.9); if (q > 0) { mono(g, 'every program, in a list', 960, 580, { size: 30, alpha: fade(t, 0.5, 0.9) * q }); for (let i = 0; i < 12; i++) { const a = fade(t, 0.8 + i * 0.09, 1.1 + i * 0.09) * q, x = 960 + (i - 5.5) * 96; if (i < 11) { g.with(c => { c.globalAlpha *= a; c.fillStyle = i === 2 ? C.amber : '#36433f'; c.fillRect(x - 34, 636, 68, 68); }); g.text(String(i + 1), x, 672, { size: 36, font: 'mono', weight: 700, color: i === 2 ? '#14100a' : '#e6ebe9', alpha: a }); } else head(g, '…', x, 662, 60, { alpha: a }); } }
  rounds(g, { n: [grow(t, 3.7, 1, 0.3), grow(t, 5.6, 3, 1.0), grow(t, 7.2, 7, 1.6)] });
  side(g, '1 SQUARE = 1 STEP', 'its number = the program', { al: fade(t, 3.7, 4.1), size: 54, y: 590 }); }
// b2 (voice: "program three" 0.3, "four steps" 2.7, "which round" 3.6, silence from 5.1)
function ask(g, s) { const t = s.lt; stage(g); glow(g, LIST, SMALL, { r: 3 }); rounds(g, { n: [99, 99, 99], ask: [0, 0, 0, fade(t, 3.6, 4.0), fade(t, 3.9, 4.3)] });
  side(g, '1 SQUARE = 1 STEP', 'its number = the program', { size: 54, y: 590, al: 1 - fade(t, 0, 0.3) }); side(g, 'PROGRAM 3', 'needs 4 steps in one round', { c: C.amber, al: fade(t, 0.4, 0.8), y: 600 }); side(g, 'WHICH ROUND?', null, { al: fade(t, 3.7, 4.1), y: 740, size: 64 }); }
// b3 (voice: "round five" 0.1, "57 steps" 1.4, "wrong programs" 3.5, "checked" 6.4): the last two rounds fill in
function got(g, s) { const t = s.lt, k = Math.round(11 + 15 * seg(t, 0, 0.5) + 31 * seg(t, 0.5, 1.5)); stage(g); glow(g, LIST, SMALL, { r: 3 });
  rounds(g, { n: [99, 99, 99, grow(t, 0, 15, 0.5), grow(t, 0.5, 31, 1.0)], hot: fade(t, 1.3, 1.7), ask: [0, 0, 0, 1 - fade(t, 0, 0.1), 1 - fade(t, 0.4, 0.5)] });
  const b = 1 - fade(t, 3.3, 3.6); head(g, 'ROUND 5', RX, 600, 60, { color: C.amber, alpha: fade(t, 0.1, 0.4) * b }); head(g, `${Math.min(57, k)} STEPS`, RX, 700, 84, { alpha: fade(t, 0, 0.2) * b }); say(g, 'instead of 4', RX, 764, { size: 32, color: C.muted, alpha: fade(t, 2.8, 3.1) * b });
  const c = fade(t, 3.7, 4.1); head(g, 'EVERY ANSWER', RX, 630, 64, { alpha: c }); head(g, 'GETS CHECKED', RX, 696, 64, { alpha: c }); say(g, 'a wrong one is thrown out', RX, 756, { size: 32, color: C.muted, alpha: fade(t, 4.6, 5.0) }); }
// b4 (voice: "proved the rule" 0.8, "never more than" 3.7, "32" 4.4, "however big" 5.8): tied to its claim on the field
function rule(g, s) { const t = s.lt, u = mark(A.reach), a = fade(t, 0.3, 0.7); stage(g); glow(g, LIST, SMALL, { r: 3 }); rounds(g, { n: [99, 99, 99, 99, 99], hot: 1, a: lerp(1, 0.55, fade(t, 3.6, 4.2)) });
  const [x, y] = ring(g, u, SMALL, { r: 20, a }); g.line(x, y - 20, x, 168, { color: C.amber, width: 4, glow: 0, alpha: a }); mono(g, 'the rule, proved', 96, 146, { size: 28, align: 'left', color: C.amber, alpha: a });
  head(g, 'NEVER OVER', RX, 600, 60, { alpha: fade(t, 3.6, 4.0) }); head(g, '32 × AS LONG', RX, 680, 80, { color: C.amber, alpha: fade(t, 4.3, 4.7) }); say(g, 'in the programs’ own steps', RX, 742, { size: 28, color: C.muted, alpha: fade(t, 5.2, 5.6) }); }
export default { id: 'c1', shots: { b1: [rules], b2: [ask], b3: [got], b4: [rule] } };
