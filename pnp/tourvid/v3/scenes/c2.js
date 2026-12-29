// Reason 2: fast methods do turn up.
import { glow, ring, F, C, G, MARK, BLUE, card, seg, easeInOut, lerp, fade, fmt, head, say, floor, NOTRUTH, BAND, SUB } from './lib.js';
// c1 (voice: "linear programming" 2.4, "1979" 4.2, "testing for primes" 6.3, "2002" 8.6, "this October" 10.1, "3-SAT" 13.1)
const ROWS = [['1979', 'Linear programming', 'planning and scheduling', 2.3], ['2002', 'Testing for primes', 'a fast test that’s always right', 6.2], ['2026', '3-SAT: faster', 'a claim, still far from fast', 10.6]];
function surprises(g, s) {
  const t = s.lt, p = fade(t, 6.9, 7.4), q = fade(t, 10.6, 11.2), on = [MARK.aks, MARK.binomial, ...(t > 10.6 ? G.sat.eq.u : [])];
  F.draw(g, { cam: BLUE, lit: new Set(on), dim: lerp(0.6, 0.16, p), a: { ...NOTRUTH, links: 1.6 }, side: { '1': 0.45 }, boost: 1.4 }); glow(g, G.sat.eq.u, BLUE, { r: 5, a: q }); for (const u of [MARK.aks, MARK.binomial]) { glow(g, [u], BLUE, { a: p }); ring(g, u, BLUE, { r: 17, a: p }); } floor(g);
  card(g, 'REASON 2', 'SURPRISES HAPPEN', fade(t, 0.3));
  ROWS.forEach(([y, n, m, w], i) => { const a = fade(t, w), yy = 392 + i * 98; head(g, y, 1112, yy, 82, { align: 'left', color: i === 2 ? C.amber : C.fg, alpha: a }); say(g, n, 1290, yy - 20, { align: 'left', size: 42, weight: 700, alpha: a }); say(g, m, 1290, yy + 26, { align: 'left', size: 32, color: C.muted, alpha: a }); });
  const one = fade(t, 1.0) * (1 - fade(t, 10.0, 10.3)); head(g, 'FAST METHODS DO TURN UP', 960, BAND, 104, { alpha: one }); head(g, 'FASTER, BUT NOT FAST ENOUGH', 960, BAND, 104, { color: C.amber, alpha: fade(t, 10.6, 10.9) });
  say(g, 'ringed: two steps behind the 2002 test, proved again in OpenGoat’s record, Dec 10', 960, SUB, { size: 30, color: C.muted, alpha: p * (1 - fade(t, 10.0, 10.3)) }); say(g, `bright: ${fmt(G.sat.eq.n)} of Equal’s claims, at least, mention SAT`, 960, SUB, { size: 30, color: C.muted, alpha: q });
}
export default { id: 'c2', shots: { c1: [surprises] } };
