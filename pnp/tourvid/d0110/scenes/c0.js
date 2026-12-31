import { D, F, C, LIST, LIT, title, sides, glow, callout, head, say, fade, fit, lerp, NOTRUTH, BAND, SUB } from './lib.js';
const NE = LIST.filter(u => u.s === 1 && u.fcat === 'endzone').map(u => F.at(u, F.HOME)), mx = Math.min(...NE.map(p => p[0])), near = NE.filter(p => p[0] < mx + 60), my = near.reduce((a, p) => a + p[1] / near.length, 0), SUM = D.lit['-1'].length + D.lit['1'].length;
const lit = (g, q) => { F.draw(g, { lit: q > 0 ? LIT : null, dim: lerp(1, 0.3, q), a: { ...NOTRUTH, links: lerp(1.6, 0.6, q) }, boost: 1.5 }); glow(g, LIST, F.HOME, { a: q, r: 4 }); sides(g); };
export const tag = (g, a) => callout(g, [mx, my], 960, 330, `AT LEAST ${SUM} CLAIMS`, 'on circuits without “NOT”', { a, r: 14, to: [1190, 330], size: 60, w: 460 });
const cover = title(g => { lit(g, 1); tag(g, 1); });
// a1 (voice: "harder than checking" 2.6, "our map" 4.7, "AI agents" 6.4, "both sides" 8.4)
function meet(g, s) { const t = s.lt, back = 1 - fade(t, 0, 0.8), q = Math.max(back, fade(t, 9.2, 10)); lit(g, q); const T = 'IS FINDING HARDER THAN CHECKING?';
  head(g, T, 960, BAND, fit(g, T, 100, 1640), { alpha: fade(t, 0.8, 1.2) * (1 - fade(t, 4.0, 4.3)) }); const b = fade(t, 4.6, 5.0) * (1 - fade(t, 9.4, 9.8)); head(g, 'ONE MARK = ONE CLAIM', 960, BAND, 104, { alpha: b }); say(g, 'filed by OpenGoat’s AI agents, by December 12', 960, SUB, { color: C.muted, alpha: b }); }
// a2 (voice: "168 claims" 0.5, "what a circuit can do" 2.5, "without NOT" 3.5, "turns a yes into a no" 5.1)
function idea(g, s) { const t = s.lt, a = 1 - fade(t, 3.1, 3.4); lit(g, 1); tag(g, 1); head(g, `${D.lit['-1'].length} FOR EQUAL, ${D.lit['1'].length} FOR NOT EQUAL`, 960, BAND, 100, { alpha: a * fade(t, 0.4, 0.8) }); say(g, 'about circuits with no “NOT”, or few, and what it adds', 960, SUB, { size: 34, color: C.muted, alpha: a * fade(t, 0.9, 1.3) });
  head(g, 'WHAT IF A CIRCUIT HAS NO “NOT”?', 960, BAND, fit(g, 'WHAT IF A CIRCUIT HAS NO “NOT”?', 104, 1640), { color: C.amber, alpha: fade(t, 3.4, 3.8) }); say(g, '“NOT” turns a yes into a no. The other parts, AND and OR, stay', 960, SUB, { size: 34, color: C.muted, alpha: fade(t, 4.8, 5.2) }); }
export default { id: 'c0', shots: { t0: [cover], a1: [meet], a2: [idea] } };
