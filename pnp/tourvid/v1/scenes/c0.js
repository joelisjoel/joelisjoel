import { F, C, fade, head, sides, chapterTitle, callout, ring, glow, SIX, COLORING, NOTRUTH, BAND } from './lib.js';
// frame one: the whole tug of war, with the two groups of claims this chapter zooms into called out (at Joel's request, Dec 30)
const two = g => { const P = SIX.map(u => F.at(u)), box = [Math.min(...P.map(p => p[0])), Math.max(...P.map(p => p[0])), P.reduce((a, p) => a + p[1], 0) / 6]; glow(g, COLORING, F.HOME, { r: 2.6, a: 0.9 }); SIX.forEach(u => ring(g, u, F.HOME, { r: 9, width: 3 }));
  callout(g, [box[1], box[2]], 470, 262, 'PRIMES', 'six claims, all proved', { r: 10, to: [270, 290] });
  const m = COLORING.filter(u => u.fcat === 'field').map(u => F.at(u)).filter(([x, y]) => Math.abs(x - 566) < 30 && y > 440 && y < 540).sort((a, b) => b[0] - a[0])[0]; callout(g, m, 900, 600, 'COLORING', `${COLORING.length.toLocaleString('en-US')}+ claims`, { r: 10, to: [772, 570] }); };
// a1 (voice: "unsolved" 1.0, "one question" 2.9, "finding" 4.3, "checking" 5.9)
function ask(g, s) {
  const t = s.lt; F.draw(g, { a: { ...NOTRUTH, links: 1.8 }, boost: 1.45, ropeAlpha: 1 }); sides(g);
  head(g, 'P VS NP: STILL UNSOLVED', 960, BAND, 104, { alpha: fade(t, 0.4, 0.8) * (1 - fade(t, 3.7, 4.0)) }); head(g, 'IS FINDING HARDER THAN CHECKING?', 960, BAND, 104, { color: C.amber, alpha: fade(t, 4.1, 4.5) });
}
export default { id: 'c0', shots: { t0: [chapterTitle({ n: 1, title: 'Is finding harder than checking?', extra: two })], a1: [ask] } };
