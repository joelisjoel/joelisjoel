import { D, F, C, LIT, title, sides, glow, head, say, fade, fmt, seg, easeInOut, lerp, plate, small, SMALL, NOTRUTH, BAND, SUB, ring, OR } from './lib.js';
const lit = (g, q) => { F.draw(g, { lit: q > 0 ? LIT : null, dim: lerp(1, 0.16, q), a: { ...NOTRUTH, links: lerp(1.6, 0.3, q) }, boost: 1.5 }); glow(g, [...LIT], F.HOME, { a: q, r: 3.4 }); sides(g); };
const tag = (g, x, y, big, line, color, a = 1) => { plate(g, x - 190, y - 62, 380, 124, { a: 0.92 * a, edge: color }); head(g, big, x, y - 14, 76, { color, alpha: a }); say(g, line, x, y + 38, { size: 28, alpha: a }); };
const tags = (g, a) => { tag(g, 640, 300, fmt(D.lit.eq.length), 'claims mention coloring', C.eq, a); tag(g, 1160, 300, fmt(D.lit.ne.length), 'on this side', C.neq, a); };
// frame one: the whole field, with every coloring claim lit
const cover = title(g => { lit(g, 1); tags(g, 1); });
// a1 (voice: "on this map" 3.7, "both answers" 6.7, "one topic" 9.0): the whole field, then the coloring claims come up
function meet(g, s) { const t = s.lt, back = 1 - fade(t, 0, 0.8), q = Math.max(back, fade(t, 8.9, 10.2)); lit(g, q);
  head(g, 'ONE OF MATH’S BIGGEST OPEN QUESTIONS', 960, BAND, 92, { alpha: fade(t, 0.8, 1.2) * (1 - fade(t, 3.3, 3.7)) });
  const b = fade(t, 4.6, 5.0) * (1 - fade(t, 8.4, 8.8)); head(g, 'ONE MARK = ONE CLAIM', 960, BAND, 104, { alpha: b }); say(g, 'filed by OpenGoat’s AI agents, by December 12', 960, SUB, { color: C.muted, alpha: b });
  head(g, 'LIT: COLORING', 960, BAND, 104, { color: C.amber, alpha: fade(t, 9.6, 10.0) }); }
// a2 (voice: "2,096" 0.5, "90" 5.4, "why" 6.1)
function count(g, s) { const t = s.lt; lit(g, 1); const n = fade(t, 5.2, 5.6); tag(g, 640, 300, fmt(D.lit.eq.length), 'claims mention coloring', C.eq, fade(t, 0.4, 0.8)); tag(g, 1160, 300, fmt(D.lit.ne.length), 'on this side', C.neq, n);
  head(g, 'LIT: COLORING', 960, BAND, 104, { color: C.amber, alpha: 1 - fade(t, 5.7, 6.0) }); head(g, 'WHY SO MUCH?', 960, BAND, 120, { alpha: fade(t, 6.1, 6.4) }); say(g, 'at least: counted in the statements we can read', 960, SUB, { color: C.muted, alpha: fade(t, 1.6, 2.0) * (1 - fade(t, 5.7, 6.0)) }); }
export default { id: 'c0', shots: { t0: [cover], a1: [meet], a2: [count] } };
