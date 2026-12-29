// The bridge: a faster program can prove a limit.
import { glow, F, C, WIL, UNDER, closing, seg, easeInOut, lerp, fade, fmt, head, say, mono, plate, sides, NOTRUTH, BAND, SUB } from './lib.js';
const LIT = new Set(WIL), ALL = new Set([...UNDER.eq, ...UNDER.ne]);
// e1 (voice: "the twist" 0.6, "2010" 1.4, "Ryan Williams" 2.5, "a bridge" 3.5, "a faster program" 5.2, "proved a limit" 8.1)
function bridge(g, s) {
  const t = s.lt, a = fade(t, 4.8), b = fade(t, 7.7), k = easeInOut(seg(t, 6.4, 7.8)); F.draw(g, { lit: ALL, dim: 0.3, a: { ...NOTRUTH, links: 1.4 }, side: { '-1': 0.6, '1': 0.6 }, boost: 1.4 }); sides(g);
  const box = (x, col, h, r1, r2, q) => { plate(g, x, 300, 640, 260, { a: 0.97 * q, edge: col }); head(g, h, x + 44, 364, 80, { align: 'left', color: col, alpha: q }); say(g, r1, x + 44, 442, { align: 'left', size: 36, weight: 700, alpha: q }); say(g, r2, x + 44, 498, { align: 'left', size: 30, color: C.muted, alpha: q }); };
  box(140, C.eq, 'A FASTER PROGRAM', 'for testing circuits', 'even slightly faster than brute force', a); box(1140, C.neq, 'A LIMIT, PROVED', 'some huge problems', 'have no small circuits of that kind', b);
  if (k > 0) { const x1 = lerp(796, 1104, k); g.line(796, 430, x1, 430, { color: C.amber, width: 10, glow: 0 }); g.with(c => { c.fillStyle = C.amber; c.beginPath(); c.moveTo(x1 + 26, 430); c.lineTo(x1 - 8, 406); c.lineTo(x1 - 8, 454); c.fill(); }); }
  head(g, 'THE TWIST', 960, BAND, 118, { color: C.amber, alpha: fade(t, 0.4) * (1 - fade(t, 2.2, 2.5)) }); head(g, 'RYAN WILLIAMS’ BRIDGE, 2010', 960, BAND, 104, { color: C.amber, alpha: fade(t, 2.6, 3.0) });
}
// e2 (voice: "twenty-eight hundred" 0.9, "follow that idea" 3.9, "the long haul" 5.6, "a faster program" 7.6)
function long(g, s) {
  const t = s.lt, k = easeInOut(seg(t, 0.4, 2.2)), n = WIL.slice(0, Math.ceil(WIL.length * k)), z = fade(t, 4.9, 5.2); F.draw(g, { lit: new Set(n), dim: 0.12, a: { ...NOTRUTH, links: 1.8 }, boost: 1.4 }); glow(g, n, F.HOME, { r: 2.8 }); sides(g, 1, { eq: 0.4 });
  head(g, fmt(WIL.length * k), 960, BAND - 6, 118, { color: C.neq, alpha: fade(t, 0.4) * (1 - z) }); head(g, 'IT MAY TURN ON A FASTER PROGRAM', 960, BAND, 104, { color: C.amber, alpha: fade(t, 5.3, 5.7) }); say(g, `lit: ${fmt(WIL.length)} claims follow this idea, the most of any line we traced`, 960, SUB, { size: 30, color: C.muted, alpha: fade(t, 1.6) });
}
export default { id: 'c4', shots: { e1: [bridge], e2: [long], f1: [closing('Each side’s best shot', 4.2, 'EXPLORE BOTH SIDES')] } };
