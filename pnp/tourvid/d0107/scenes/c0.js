import { D, F, C, LIST, LIT, title, sides, glow, callout, head, say, fade, fit, lerp, NOTRUTH, BAND, SUB } from './lib.js';
const lit = (g, q) => { F.draw(g, { lit: q > 0 ? LIT : null, dim: lerp(1, 0.3, q), a: { ...NOTRUTH, links: lerp(1.6, 0.6, q) }, boost: 1.5 }); glow(g, LIST, F.HOME, { a: q, r: 4 }); sides(g); };
const xs = LIST.map(u => F.at(u, F.HOME)), mx = Math.max(...xs.map(p => p[0])), my = xs.reduce((a, p) => a + p[1], 0) / xs.length;
export const tag = (g, a, big = `${D.lit.length} CLAIMS`, small = 'on one idea from 1973') => callout(g, [mx, my], 640, 330, big, small, { a, r: 14, to: [440, 330], size: 64, w: 200 });
const cover = title(g => { lit(g, 1); tag(g, 1); });
// a1 (voice: "harder than checking" 2.3, "our map" 7.9, "one idea" 9.6)
function meet(g, s) { const t = s.lt, back = 1 - fade(t, 0, 0.8), q = Math.max(back, fade(t, 9.4, 10.6)); lit(g, q);
  const T = 'IS FINDING HARDER THAN CHECKING?'; head(g, T, 960, BAND, fit(g, T, 100, 1640), { alpha: fade(t, 0.8, 1.2) * (1 - fade(t, 3.9, 4.2)) });
  const b = fade(t, 4.8, 5.2) * (1 - fade(t, 9.0, 9.4)); head(g, 'ONE MARK = ONE CLAIM', 960, BAND, 104, { alpha: b }); say(g, 'filed by OpenGoat’s AI agents, by December 12', 960, SUB, { color: C.muted, alpha: b });
  head(g, 'ONE STRANGE IDEA', 960, BAND, 108, { color: C.amber, alpha: fade(t, 10.0, 10.4) }); }
// a2 (voice: "147" 0.6, "1973" 3, "Levin" 5.3, "one program" 6.2)
function who(g, s) { const t = s.lt, b = fade(t, 5.0, 5.4), p = fade(t, 6.3, 6.7); lit(g, 1); tag(g, fade(t, 0.4, 0.8));
  head(g, 'ONE STRANGE IDEA', 960, BAND, 108, { color: C.amber, alpha: 1 - fade(t, 4.6, 4.9) }); head(g, 'LEONID LEVIN, 1973', 960, BAND, 104, { alpha: b }); say(g, 'one program that runs every program', 960, SUB, { size: 36, alpha: p }); }
export default { id: 'c0', shots: { t0: [cover], a1: [meet], a2: [who] } };
