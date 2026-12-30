// 1640 and 1990, side by side under one open question of Equal's.
import { D, F, C, SMALL, small, ALL, SUMQ, UNDER, FER, LFKN, F0, OLD, CC, CQ, stage, pulled, tag, zoomTo, ring, leader, glow, floor, top, head, say, mono, fade, seg, clamp, easeInOut, lerp, NOTRUTH, BAND, SUB, far } from './lib.js';
// c1 (voice: "1640" 0.8, "Pierre de Fermat" 2.6, "a pattern" 3.9, "prime numbers" 4.4, "a letter" 5.9, "the proof" 6.5, "too long to send" 7.9)
function fermat(g, s) { const t = s.lt, p = easeInOut(seg(t, 0.1, 2.3)), cam = zoomTo(SMALL, CC, p, [F0.x, F0.y]), q = 1 - seg(p, 0, 0.3);
  stage(g, cam, p > 0.5 ? OLD : ALL, { links: lerp(0.35, 1.2, p), hot: [...OLD], a: 0.8 }); if (q > 0) g.with(c => { c.globalAlpha *= q; small(g); }); floor(g, seg(p, 0, 0.3)); top(g, seg(p, 0.1, 0.4));
  ring(g, F0, cam, { r: lerp(16, 34, p), a: fade(t, 0.6, 1.0) }); const [x, y] = F.at(F0, CC); tag(g, x + 62, y - 60, 'PIERRE DE FERMAT, 1640', 'his pattern in the primes, filed as a claim', { a: fade(t, 2.6, 3.0) });
  const a = fade(t, 2.6, 3.0) * (1 - fade(t, 6.1, 6.4)), b = fade(t, 6.5, 6.9); head(g, 'A PATTERN IN PRIME NUMBERS', 960, BAND, 104, { alpha: a }); say(g, 'for a prime p that doesn’t divide a, dividing a to the power p − 1 by p leaves 1', 960, SUB, { color: C.muted, alpha: fade(t, 3.7, 4.1) * (1 - fade(t, 6.1, 6.4)) });
  head(g, 'THE PROOF: TOO LONG TO SEND', 960, BAND, 104, { alpha: b }); say(g, 'his letter to Frénicle de Bessy, October 18, 1640', 960, SUB, { color: C.muted, alpha: b }); }
const L = { x: 690, y0: 146, dy: 27 }, R = { x: 1230, y0: 134, dy: 14 };
// c2 (voice: "December" 0.2, "filed" 1.5, "76 seconds later" 2.9, "checked a proof" 5.5, "twenty more" 6.7, "count" 8.1, "three-colorings" 8.4)
function filed(g, s) { const t = s.lt, k = easeInOut(seg(t, 6.4, 7.6)), o = 1 - fade(t, 6.1, 6.5); stage(g, CC, OLD, { links: 1.2, hot: [...OLD], a: 0.8 }); floor(g); top(g);
  ring(g, F0, CC, { r: 34, a: o }); const [x, y] = F.at(F0, CC); tag(g, x + 62, y - 60, 'PIERRE DE FERMAT, 1640', 'his pattern in the primes, filed as a claim', { a: o });
  const a = fade(t, 2.6, 3.0) * o, b = fade(t, 6.7, 7.1); head(g, `CHECKED BY COMPUTER ${D.fermat.secs} SECONDS LATER`, 960, BAND, 100, { color: C.amber, alpha: a }); say(g, 'December 10. Its math library already had the theorem', 960, SUB, { color: C.muted, alpha: a });
  if (k > 0) { pulled(g, FER, CC, L.x, L.y0, L.dy, { p: k, a: fade(t, 6.4, 6.7) }); tag(g, L.x - 44, 330, '1640: FERMAT', `${FER.length} claims`, { a: b, align: 'right' }); }
  head(g, 'NOW IT HELPS COUNT THREE-COLORINGS', 960, BAND, 100, { alpha: b }); say(g, 'ways to color a graph with three colors so no neighbors match', 960, SUB, { color: C.muted, alpha: b }); }
// c3 (voice: "beside them" 0.1, "thirty-nine" 1.0, "1990" 2.9, "one open question" 4.8, "350 years apart" 7.1)
const BOTH = new Set([...FER, ...LFKN, SUMQ]), KIN = new Set([...UNDER, SUMQ]);
function apart(g, s) { const t = s.lt, k = easeInOut(seg(t, 0.4, 1.6)), z = easeInOut(seg(t, 4.0, 5.6)), cam = zoomTo(CC, CQ, z, [278, 400]), o = 1 - fade(t, 3.7, 4.0), f = fade(t, 5.2, 5.6);
  stage(g, cam, z > 0.4 ? KIN : BOTH, { links: lerp(1.2, 2, z), hot: z > 0.4 ? [...BOTH] : [...FER, ...LFKN], a: 0.8 }); floor(g); top(g);
  if (o > 0) { pulled(g, FER, CC, L.x, L.y0, L.dy, { a: o }); tag(g, L.x - 44, 330, '1640: FERMAT', `${FER.length} claims`, { a: o, align: 'right' }); if (k > 0) pulled(g, LFKN, CC, R.x, R.y0, R.dy, { p: k, a: o * fade(t, 0.4, 0.7) }); tag(g, R.x + 44, 330, '1990: A PAPER', `${LFKN.length} claims`, { a: o * fade(t, 1.2, 1.6) }); }
  const a = fade(t, 1.4, 1.8) * o; head(g, 'BESIDE THEM: AN IDEA FROM 1990', 960, BAND, 104, { alpha: a }); say(g, 'Carsten Lund, Lance Fortnow, Howard Karloff and Noam Nisan', 960, SUB, { color: C.muted, alpha: a });
  if (f > 0) { const [x, y] = ring(g, SUMQ, cam, { r: 36, a: f }); tag(g, x - 60, y + 120, 'ONE OPEN QUESTION OF EQUAL’S', `${UNDER.length} claims directly under it`, { a: f, align: 'right' }); for (const [l, w, dy] of [[FER, '1640', -52], [LFKN.slice(-9), '1990', 0]]) { const [ux, uy] = F.at(l[l.length >> 1], cam); leader(g, [ux, uy], [ux - 74, uy + dy], { r: 10, a: f }); head(g, w, ux - 84, uy + dy, 56, { align: 'right', color: C.amber, alpha: f }); } }
  head(g, 'IDEAS 350 YEARS APART', 960, BAND, 112, { color: C.amber, alpha: fade(t, 6.6, 7.0) }); say(g, 'open on the map of December 12', 960, SUB, { color: C.muted, alpha: fade(t, 5.6, 6.0) }); }
export default { id: 'c2', shots: { c1: [fermat], c2: [filed], c3: [apart] } };
