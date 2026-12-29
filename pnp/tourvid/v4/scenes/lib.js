// Chapter 4, "Overnight, or the long haul?": one list of every program, set over the tug of war field (record of Dec 12). Equal needs one of them; Not equal has to rule out all of them.
// Lines of attack: data/field_1212.json `ideas`. Claims that mention SAT: data/equal_1212.json.
import { F, C, H, W, fit, clamp, fade, head, say, mono, plate } from '../../src/fieldkit.js';
export * from '../../src/fieldkit.js';
export const EQ = F.S['-1'], NE = F.S['1'], BLUE = { x: 770, y: 556, z: 1.2 }, RED = { x: 1150, y: 556, z: 1.2 };
const idea = (k, s) => F.D.ideas[k].map(i => F.S[s][i]), Q = await (await fetch('../data/equal_1212.json', { cache: 'no-store' })).json();
export const WIL = idea('williams', '1'), ALG = idea('alg', '1'), FAST = idea('fastalg', '-1'), SAT = Q.groups.sat['-1'].at.map(k => EQ[k]);
const under = z => { const on = new Set(z.filter(u => u.fcat === 'field').flatMap(u => u.fdeps)); return z.filter((u, k) => on.has(k) && (u.fcat === 'endzone' || u.fcat === 'stands')); };
export const UNDER = { eq: under(EQ), ne: under(NE) };   // results (proofs, and a few answered questions) directly under a claim that was still open: the ends of the field's lines (RESEARCH.md F9.9)
if (UNDER.ne.length !== 6900 || UNDER.eq.length !== 3285) throw new Error('F9.9 and the voice say 6,900 and 3,285');
if (Math.max(...['direct', 'alg', 'pcx', 'meta'].map(k => F.D.ideas[k].length), FAST.length) >= WIL.length) throw new Error('Williams’ line is no longer the largest: rewrite e2');
// The list: every string of zeros and ones, shortest first. A program is one of these strings, so every program has a place in it.
export const nth = i => (i + 2).toString(2).slice(1);
if (['0', '1', '00', '01', '10', '11', '000'].some((s, i) => nth(i) !== s)) throw new Error('the list is out of order');
export const COLS = 4, ROWS = 7, CW = 172, RH = 50, PW = 760;
// from: rows already scrolled away; mark(i) -> 0 none, 1 looked at now (amber frame), 2 struck out
export function list(g, px, { a = 1, from = 0, shown = 1e9, mark = () => 0, strike = C.neq } = {}) {
  if (a <= 0) return; const X = px + 36, Y = 352, r0 = Math.floor(from), off = from - r0;
  g.with(c => { c.beginPath(); c.rect(px, Y - 30, PW, ROWS * RH + 8); c.clip();
    for (let r = 0; r <= ROWS; r++) for (let q = 0; q < COLS; q++) { const i = (r0 + r) * COLS + q; if (i >= shown) continue; const x = X + q * CW, y = Y + (r - off) * RH, m = mark(i), s = nth(i);
      mono(g, s, x + CW / 2 - 4, y, { size: 32, color: m === 2 ? C.muted : C.fg, alpha: a * (m === 2 ? 0.55 : 1) });
      if (m === 1) { c.globalAlpha = a; c.strokeStyle = C.amber; c.lineWidth = 4; c.strokeRect(x + 2, y - 22, CW - 12, 42); }
      if (m === 2) { const w = g.measure(s, { size: 32, font: 'mono', weight: 700 }); c.globalAlpha = a; c.strokeStyle = strike; c.lineWidth = 4; c.beginPath(); c.moveTo(x + CW / 2 - 10 - w / 2, y); c.lineTo(x + CW / 2 + 2 + w / 2, y); c.stroke(); } } });
}
export function card(g, px, kicker, title, a, col) { plate(g, px, 150, PW, 552, { a: 0.97 * a, edge: col }); mono(g, kicker, px + 48, 198, { align: 'left', size: 32, color: col, alpha: a }); head(g, title, px + 48, 268, fit(g, title, 92, PW - 96), { align: 'left', alpha: a }); }
