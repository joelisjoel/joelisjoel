// Chapter 1, "Is finding harder than checking?": the story of prime numbers, told from the six claims about primes on the tug of war field (record of Dec 12, RESEARCH.md F10.9).
// Every number in the cards is worked out here.
import { F, C, H, W, fit, clamp, fade, seg, easeInOut, lerp, head, say, mono, plate } from '../../src/fieldkit.js';
export * from '../../src/fieldkit.js';
const Q = await (await fetch('../data/equal_1212.json', { cache: 'no-store' })).json();
export const EQ = F.S['-1'], COLORING = Q.groups.coloring['-1'].at.map(k => EQ[k]);
// the six claims, in the record's order: 8c7d28d91e24, 6df1af7b1465, 4522ebea3adb, 44202a9b83bc, e89e8b8153ba, a615f40caad2
export const SIX = [4843, 4844, 4845, 4846, 4853, 4942].map(k => EQ[k]), [DIV, RULE, PRATT, S101, LUCAS, CONV] = SIX;
if (Q.groups.primes['-1'].at.slice().sort().join() !== '4843,4844,4845,4846,4853,4942' || SIX.some(u => u.fcat !== 'stands')) throw new Error('the six claims about primes have moved');
const mid = a => (Math.min(...a) + Math.max(...a)) / 2, cx = mid(SIX.map(u => u.x)), cy = mid(SIX.map(u => u.y)), Z = 12;
export const NEAR = { x: cx + (W / 2 - 524) / Z, y: cy + (H / 2 - 420) / Z, z: Z }, BLUE = { x: 770, y: 556, z: 1.2 };   // NEAR puts the six at the left, clear of the card
export const PX = 1064, PW = 760, EVEN = { truth: 0, links: 0 };
export function card(g, kicker, title, a, col = C.amber) { plate(g, PX, 150, PW, 552, { a: 0.97 * a, edge: col }); mono(g, kicker, PX + 48, 198, { align: 'left', size: 32, color: col, alpha: a }); head(g, title, PX + 48, 268, fit(g, title, 92, PW - 96), { align: 'left', alpha: a }); }
export const row = (g, s, y, a, o = {}) => say(g, s, PX + 48 + (o.dx ?? 0), y, { align: 'left', size: 40, ...o, alpha: a });
export const right = (g, s, y, a, o = {}) => mono(g, s, PX + PW - 48, y, { align: 'right', size: 40, color: C.fg, ...o, alpha: a });
export function near(g, lit, { cam = NEAR, dim = 0.42 } = {}) { F.draw(g, { cam, lit: new Set(lit), dim, a: { truth: 0, links: 0 }, boost: 1.2 }); frame(g); }
export const frame = (g, a = 1) => { plate(g, 0, 714, W, H - 714, { fill: C.bg, a }); plate(g, 0, 0, W, 112, { fill: C.bg, a }); };   // the band for words below, and the strip for the corner tag above
export function mark(g, u, a, { cam = NEAR, n = null, color = C.amber } = {}) { if (a <= 0) return; const [x, y] = F.at(u, cam), r = 17; g.with(c => { c.globalAlpha = a; c.strokeStyle = color; c.lineWidth = 4; c.strokeRect(x - r, y - r, 2 * r, 2 * r); }); if (n) mono(g, n, x, y - r - 26, { size: 32, color, alpha: a }); }
export const under = (g, s, a) => say(g, s, 960, 846, { size: 30, color: C.muted, alpha: a });
// arithmetic
export const pow = (b, e, m) => { let r = 1n, x = BigInt(b), k = BigInt(e); const M = BigInt(m); while (k > 0n) { if (k & 1n) r = r * x % M; x = x * x % M; k >>= 1n; } return Number(r); };
export const choose = n => { const r = []; let c = 1; for (let k = 1; k < n; k++) { c = c * (n - k + 1) / k; r.push(c); } return r; };   // n choose 1 ... n choose n-1
// NP and P as two boxes, one inside the other. a: NP, b: P, prime: 0 (in NP) to 1 (in P), hard: the puzzles that stand or fall together
export const HARD = ['three-coloring', 'SAT', 'clique'];
export function boxes(g, { a = 1, b = 1, prime = -1, hard = 0, tie = 0 } = {}) {
  const box = (x, y, w, h, col, al, f) => g.with(c => { c.globalAlpha = al; c.fillStyle = f; c.strokeStyle = col; c.lineWidth = 5; c.beginPath(); c.roundRect(x, y, w, h, 18); c.fill(); c.stroke(); });
  plate(g, PX, 150, PW, 552, { a: 0.97 });
  if (a > 0) { box(PX + 24, 174, PW - 48, 504, C.fg, a, 'rgba(20,26,23,0.9)'); head(g, 'NP', PX + 60, 226, 84, { align: 'left', alpha: a }); say(g, 'quick to check', PX + 158, 230, { align: 'left', size: 38, alpha: a }); }
  if (b > 0) { box(PX + 48, 410, 330, 244, C.amber, b, 'rgba(9,12,11,0.95)'); head(g, 'P', PX + 76, 456, 84, { align: 'left', color: C.amber, alpha: b }); say(g, 'quick to find, too', PX + 76, 516, { align: 'left', size: 32, alpha: b }); }
  if (prime >= 0) { const y = lerp(316, 594, easeInOut(prime)); chip(g, 'primes', PX + 76, y, fade(prime, 0, 0.05) || 1, C.amber); }
  const X = PX + 410, Y = i => 440 + i * 84;
  if (tie > 0) g.line(X + 24, Y(0), X + 24, lerp(Y(0), Y(2), tie), { color: C.eq, width: 8, glow: 0 });
  HARD.forEach((s, i) => chip(g, s, X, Y(i), fade(hard, i * 0.3, i * 0.3 + 0.3), C.eq));
}
export function chip(g, s, x, y, a, col) { if (a <= 0) return; const w = g.measure(s, { size: 34, font: 'sans', weight: 700 }) + 40; g.with(c => { c.globalAlpha = a; c.fillStyle = C.bg; c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.roundRect(x, y - 30, w, 60, 12); c.fill(); c.stroke(); }); say(g, s, x + 20, y + 2, { align: 'left', size: 34, weight: 700, alpha: a }); }
