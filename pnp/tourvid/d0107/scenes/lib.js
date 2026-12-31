// Jan 7: Levin's program that runs every program, in rounds. data/d0107.json (pipeline/daily_levin.py).
// The whole field stays on screen; the rounds sit under it as squares, one square per step.
import { D, F, C, SMALL, NOTRUTH, small, ring, fade, head, mono, lerp } from '../../src/fielddaily.js';
export * from '../../src/fielddaily.js';
const EQ = F.S['-1']; export const mark = c => { const u = EQ[c.k]; if (u.fcat !== c.cat) throw new Error('the field and the claim disagree'); return u; };
export const LIST = D.lit.map(k => EQ[k]), LIT = new Set(LIST), A = D.claims;
// the squares: row = round, one square = one step, the number = the program that takes it. Program three is amber; the others are greys, lighter down the list
const P = 34, SQ = 30, X0 = 262, Y0 = 560, DY = 56, GREY = ['#26302d', '#36433f', C.amber, '#4b5b55', '#64766f'];
export const row = r => Y0 + r * DY;
export const TOTAL = D.rounds.flat().reduce((a, b) => a + b, 0); if (TOTAL !== D.steps) throw new Error('the steps');
// n = how many squares of each round are on (99 = all); a = opacity; ask = rounds still to come, drawn as empty rows with a question mark
export function rounds(g, { n = [], a = 1, hot = 0, ask = [] } = {}) {
  D.rounds.forEach((R, r) => { const on = n[r] ?? 0, q = ask[r] ?? 0; if (on <= 0 && q <= 0) return; mono(g, `round ${r + 1}`, X0 - 26, row(r), { size: 30, align: 'right', alpha: a * Math.max(q, Math.min(1, on)) });
    if (q > 0) head(g, '?', X0 + 16, row(r), 44, { color: C.amber, alpha: a * q * (on > 0 ? 0 : 1) });
    let i = 0; R.forEach((steps, p) => { for (let j = 0; j < steps; j++, i++) { const v = Math.min(1, Math.max(0, on - i)); if (v <= 0) continue; const x = X0 + i * P, y = row(r) - SQ / 2, am = p === 2;
      g.with(c => { c.globalAlpha *= a * v; c.fillStyle = GREY[p]; c.fillRect(x, y, SQ, SQ); if (am && hot > 0 && r === 4) { c.globalAlpha *= hot; c.strokeStyle = '#fff'; c.lineWidth = 3; c.strokeRect(x - 1, y - 1, SQ + 2, SQ + 2); } });
      g.text(String(p + 1), x + SQ / 2, row(r) + 1, { size: 24, font: 'mono', weight: 700, color: am ? '#14100a' : '#e6ebe9', alpha: a * v }); } }); });
}
export const stage = (g, { lit = LIT, dim = 0.5, r = 3 } = {}) => { F.draw(g, { cam: SMALL, lit, dim, a: { ...NOTRUTH, links: 1.2 }, boost: 1.5 }); small(g); };
