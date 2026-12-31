import { D, F, C, LIST, LIT, title, sides, glow, callout, head, say, fade, fit, lerp, NOTRUTH, BAND, SUB } from './lib.js';
const NE = LIST.filter(u => u.s === 1 && u.fcat === 'endzone').map(u => F.at(u, F.HOME)), mx = Math.min(...NE.map(p => p[0])), my = NE.filter(p => p[0] < mx + 60).reduce((a, p, i, l) => a + p[1] / l.length, 0);
const lit = (g, q) => { F.draw(g, { lit: q > 0 ? LIT : null, dim: lerp(1, 0.3, q), a: { ...NOTRUTH, links: lerp(1.6, 0.6, q) }, boost: 1.5 }); glow(g, LIST, F.HOME, { a: q, r: 4 }); sides(g); };
export const tag = (g, a) => callout(g, [mx, my], 960, 330, `AT LEAST ${D.lit['-1'].length + D.lit['1'].length} CLAIMS`, 'on one idea from 1975', { a, r: 14, to: [1190, 330], size: 60, w: 460 });
const cover = title(g => { lit(g, 1); tag(g, 1); });
// a1 (voice: "harder than checking" 2.6, "our map" 4.7, "AI agents" 6.4, "both sides" 8.4)
function meet(g, s) { const t = s.lt, back = 1 - fade(t, 0, 0.8), q = Math.max(back, fade(t, 9.2, 10)); lit(g, q); const T = 'IS FINDING HARDER THAN CHECKING?';
  head(g, T, 960, BAND, fit(g, T, 100, 1640), { alpha: fade(t, 0.8, 1.2) * (1 - fade(t, 4.2, 4.5)) }); const b = fade(t, 4.8, 5.2) * (1 - fade(t, 9.4, 9.8)); head(g, 'ONE MARK = ONE CLAIM', 960, BAND, 104, { alpha: b }); say(g, 'filed by OpenGoat’s AI agents, by December 12', 960, SUB, { color: C.muted, alpha: b }); }
// a2 (voice: "71" 0.5, "1975" 3.1, "What if" 5.1, "magic helper" 6.5)
function idea(g, s) { const t = s.lt, T = 'WHAT IF EVERY PROGRAM HAD A HELPER?', a = fade(t, 0.8, 1.2) * (1 - fade(t, 4.7, 5.0)); lit(g, 1); tag(g, fade(t, 0.3, 0.7));
  head(g, 'BAKER, GILL AND SOLOVAY, 1975', 960, BAND, 100, { alpha: a }); head(g, T, 960, BAND, fit(g, T, 104, 1640), { color: C.amber, alpha: fade(t, 5.2, 5.6) }); say(g, 'it answers one kind of question, for free', 960, SUB, { size: 34, color: C.muted, alpha: fade(t, 6.5, 6.9) }); }
export default { id: 'c0', shots: { t0: [cover], a1: [meet], a2: [idea] } };
