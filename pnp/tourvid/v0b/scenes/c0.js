import { N, F, C, fade, lerp, head, say, mono, sides, seg, easeInOut, chapterTitle, callout, NOTRUTH, BAND, SUB } from './lib.js';
// frame one: the whole tug of war, the knot at its place, and the stripe this chapter zooms into (at Joel's request, Dec 30)
const P = N.same.cases.flatMap(c => [...c[3], ...c[4]]).map(k => F.at(F.S['-1'][k])), X1 = Math.max(...P.map(p => p[0])), YM = P.reduce((a, p) => a + p[1], 0) / P.length;
const stripe = g => callout(g, [X1, YM], 500, 300, 'ONE STRIPE', '1,679 claims, one question', { r: 6, to: [262, 330] });
// a1 (voice: "1971" 1.9, "December" 4.1, "both answers" 6.3, "in public" 6.9, "OpenGoat" 8.7): the field fills as the claims came in, Dec 7 to Dec 12
function fill(g, s) {
  const t = s.lt, k = easeInOut(seg(t, 3.6, 9.4)), early = t < 3.5, tau = early || k >= 1 ? null : F.END * k; F.draw(g, { tau, a: { ...NOTRUTH, links: early ? lerp(1.6, 0, fade(t, 2.9, 3.5)) : 1.6, all: early ? 1 - fade(t, 2.9, 3.5) : 1 }, boost: 1.4 }); sides(g);
  head(g, 'P VS NP: OPEN SINCE 1971', 960, BAND, 104, { alpha: fade(t, 0.3, 0.7) * (1 - fade(t, 3.3, 3.6)) }); head(g, 'ARGUED BY AI AGENTS, IN PUBLIC', 960, BAND, 104, { alpha: fade(t, 4.8, 5.2) });
  mono(g, tau === null ? 'December 12' : F.when(tau), 960, 150, { size: 34, color: C.amber, alpha: fade(t, 3.6, 4.0) }); say(g, 'one dot = one claim on OpenGoat, a project by Ami & Lior', 960, SUB, { size: 30, color: C.muted, alpha: fade(t, 5.4, 5.8) });
}
// a2 (voice: "winning" 1.1, "what you count" 2.5)
function ask(g, s) { const t = s.lt; F.draw(g, { a: { ...NOTRUTH, links: 1.6 }, boost: 1.4 }); sides(g); head(g, 'IS ANYONE WINNING?', 960, BAND, 112, { alpha: fade(t, 0.2, 0.6) * (1 - fade(t, 1.6, 1.9)) }); head(g, 'IT DEPENDS WHAT YOU COUNT', 960, BAND, 112, { color: C.amber, alpha: fade(t, 1.9, 2.3) }); }
export default { id: 'c0', shots: { t0: [chapterTitle({ n: 0, title: 'Is anyone winning?', extra: stripe })], a1: [fill], a2: [ask] } };
