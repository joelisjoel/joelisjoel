// The work Not equal names most, the person named most on both sides, and the closing shot.
import { D, F, C, CQ, CP, PUD, CUTQ, NIS, ALL, SUMQ, UNDER, stage, tag, go, ring, glow, floor, top, sides, head, say, mono, fade, seg, easeInOut, lerp, NOTRUTH, BAND, SUB } from './lib.js';
const P = new Set([...PUD, CUTQ]), K = new Set([...UNDER, SUMQ]), M = new Set(NIS);
// d1 (voice: "most named" 0.7, "1997" 2.0, "one style of proof" 4.7, "enormous" 6.3, "sixty-two" 7.8)
function pudlak(g, s) { const t = s.lt, p = easeInOut(seg(t, 0, 2.2)), cam = F.camMix(CQ, CP, p); stage(g, cam, p > 0.5 ? P : K, { links: 1.5, hot: p > 0.5 ? PUD : null, a: 0.9 * seg(p, 0.5, 1) }); floor(g); top(g);
  if (p > 0.97) { const [x, y] = ring(g, CUTQ, cam, { r: 30, a: fade(t, 2.4, 2.8) }); tag(g, x + 54, y + 150, 'THE NEAREST OPEN QUESTION', 'about cutting planes, a style of proof', { a: fade(t, 4.4, 4.8), size: 44 }); }
  const a = fade(t, 1.9, 2.3) * (1 - fade(t, 7.3, 7.6)), b = fade(t, 7.7, 8.1); head(g, 'NOT EQUAL’S MOST NAMED WORK: 1997', 960, BAND, 104, { alpha: a }); say(g, 'Pavel Pudlák: for some facts, every cutting planes proof is enormous', 960, SUB, { color: C.muted, alpha: a });
  head(g, `${PUD.length} CLAIMS NAME IT`, 960, BAND, 112, { color: C.amber, alpha: b }); say(g, 'lit: every claim that names Pudlák, 1997', 960, SUB, { color: C.muted, alpha: b }); }
// d2 (voice: "one researcher" 0.3, "more than anyone" 1.4, "both sides" 2.8, "66" 3.9, "128" 6.0)
function nisan(g, s) { const t = s.lt, p = easeInOut(seg(t, 0, 1.8)), cam = F.camMix(CP, F.HOME, p); F.draw(g, { cam, lit: p > 0.5 ? M : P, dim: 0.24, a: { ...NOTRUTH, links: lerp(1.5, 0.4, p) }, boost: 1.6 }); if (p > 0.5) glow(g, NIS, cam, { a: 0.95 * seg(p, 0.5, 1), r: 3.4 }); if (p < 1) { floor(g, 1 - p); top(g, 1 - p); } sides(g, fade(t, 1.8, 2.2));
  head(g, 'NOAM NISAN', 960, BAND, 116, { alpha: fade(t, 1.2, 1.6) }); say(g, 'of the Hebrew University of Jerusalem. Named for work from 1989 to 1997', 960, SUB, { color: C.muted, alpha: fade(t, 1.6, 2.0) });
  tag(g, 640, 300, `${D.nisan.eq.length} CLAIMS`, 'of Equal’s', { a: fade(t, 3.7, 4.1), size: 64, align: 'center', color: C.eq }); tag(g, 1080, 300, `${D.nisan.ne.length} CLAIMS`, 'of Not equal’s', { a: fade(t, 5.9, 6.3), size: 64, align: 'center', color: C.neq }); }
// d3 (voice: "an idea" 0.1, "pick a side" 1.0, "a tool" 2.1, "both teams" 3.0)
function tool(g, s) { const t = s.lt, q = fade(t, 0.2, 1.4); F.draw(g, { lit: q > 0.5 ? ALL : M, dim: 0.24, a: { ...NOTRUTH, links: 0.4 }, boost: 1.6 }); glow(g, NIS, F.HOME, { a: 0.95 * (1 - q), r: 3.4 }); glow(g, [...ALL], F.HOME, { a: 0.75 * q, r: 2.2 }); sides(g);
  head(g, 'AN IDEA DOESN’T PICK A SIDE', 960, BAND, 112, { color: C.amber, alpha: fade(t, 0.3, 0.7) }); say(g, 'lit: every claim that names a published idea and its year', 960, SUB, { color: C.muted, alpha: fade(t, 1.9, 2.3) }); }
export default { id: 'c3', shots: { d1: [pudlak], d2: [nisan], d3: [tool], e1: [go('what are the agents talking about?', 4.7)] } };
