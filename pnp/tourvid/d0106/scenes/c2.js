import { D, F, C, W, H, GAD, CLAUSE, SMALL, GROUPS, gadget, INK, small, floor, top, glow, ring, head, say, mono, fade, seg, easeInOut, lerp, NOTRUTH, BAND, SUB } from './lib.js';
const xs = GAD.map(u => u.x), ys = GAD.map(u => u.y), mid = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], z = Math.min(4, 620 / Math.max(60, Math.max(...ys) - Math.min(...ys))); export const NEAR = { x: mid[0], y: mid[1] + (H / 2 - 400) / z, z };
const L = new Set(GAD);
// c1 (voice: "gadgets" 1.3, "69" 4.1, "68" 7.3, "under six minutes" 9.2): in to the gadgets' own marks
function find(g, s) { const t = s.lt, p = easeInOut(seg(t, 0, 2.0)), cam = F.camMix(SMALL, NEAR, p), a = fade(t, 1.3, 1.7) * (1 - fade(t, 3.7, 4.0)), b = fade(t, 4.0, 4.4) * (1 - fade(t, 6.5, 6.8)), c = fade(t, 6.8, 7.2);
  F.draw(g, { cam, lit: p > 0 ? L : null, dim: lerp(1, 0.3, p), a: { ...NOTRUTH, links: lerp(1.6, 0.5, p) }, boost: 1.5 }); glow(g, GAD, cam, { a: p, r: lerp(3, 7, p) }); floor(g, p); top(g, p); ring(g, { ...GAD[0], x: mid[0], y: mid[1] }, cam, { r: lerp(20, 44, p), a: fade(t, 1.2, 1.8) }); g.with(k => { k.globalAlpha = 1 - fade(t, 0, 0.5); small(g); });
  head(g, 'THE GADGETS', 960, BAND, 104, { alpha: a }); head(g, `${D.full} WITH UP TO FIVE DOTS`, 960, BAND, 104, { alpha: b }); say(g, 'two ends, and at least two lines on every dot between', 960, SUB, { color: C.muted, alpha: b });
  head(g, `${D.gadgets.length} FOUND, FILED IN UNDER 6 MINUTES`, 960, BAND, 92, { color: C.amber, alpha: c }); say(g, 'lit: their claims, December 11', 960, SUB, { color: C.muted, alpha: c }); }
// c2 (voice: "match" 1.5, "31" 2.2, "21" 4.0, "11" 5.9, silence from 7.7): every one of them, by what it does to its two ends
const NAME = { match: 'MATCH', differ: 'DIFFER', either: 'EITHER', none: 'CAN’T' }, WHEN = { match: 0.1, differ: 2.2, either: 4.0, none: 5.7 };
function all(g, s) { const t = s.lt, p = easeInOut(seg(t, 0, 0.9)), cam = F.camMix(NEAR, SMALL, p);
  F.draw(g, { cam, lit: L, dim: lerp(0.3, 0.55, p), a: { ...NOTRUTH, links: lerp(0.5, 1, p) }, boost: 1.5 }); glow(g, GAD, cam, { r: lerp(7, 3, p) }); floor(g, 1 - p); top(g, 1 - p); g.with(k => { k.globalAlpha = fade(t, 0.7, 1.0); small(g); }); ring(g, { ...GAD[0], x: mid[0], y: mid[1] }, cam, { r: lerp(44, 20, p) });
  for (const G of GROUPS) { const a = fade(t, 0.8, 1.2), on = lerp(0.42, 1, Math.max(fade(t, WHEN[G.kind], WHEN[G.kind] + 0.3) , 0)); head(g, `${G.n} ${NAME[G.kind]}`, G.x0 + 4, 572, 54, { align: 'left', alpha: a * on }); for (const q of G.L) gadget(g, q, { a: a * on * (q.gone ? fade(t, 7.6, 8.0) : 1) }); }
  const k = fade(t, 1.0, 1.4); mono(g, 'big dots:', 1600, 322, { size: 28, align: 'left', alpha: k }); mono(g, 'the two ends', 1600, 362, { size: 28, align: 'left', alpha: k });
  mono(g, 'no claim found', GROUPS[3].x0 - 14, 832, { size: 26, align: 'right', color: C.amber, alpha: fade(t, 7.8, 8.2) }); }
export default { id: 'c2', shots: { c1: [find], c2: [all] } };
