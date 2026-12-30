import { top, title, callout, white, BOTH, WHITES, sides, head, say, fade, seg, easeInOut, F, C, U, NEAR, ring, floor, NOTRUTH, BAND, SUB, lerp } from './lib.js';
// frame one: the whole tug of war, with the two things this video zooms into called out (at Joel's request, Dec 30)
const mark = g => { white(g, F.HOME, 0.9); const P = BOTH.map(u => F.at(u)), right = Math.max(...P.map(p => p[0])), y = P.reduce((a, p) => a + p[1], 0) / P.length, c = ring(g, U, F.HOME, { r: 24 });
  callout(g, [right, y], 500, 262, 'ONE QUESTION', `${BOTH.length} white marks`, { r: 6, to: [345, y] }); callout(g, c, 520, 610, 'ONE CLAIM', 'refuted in under 8 minutes', { r: 24, to: [345, 640] }); };
const WHITE = new Set(WHITES);
// a1 (voice: "unsolved" 1.0, "one small claim" 5.0, "white marks" 6.9, "this one" 10.3)
function meet(g, s) {
  const t = s.lt, p = easeInOut(seg(t, 9.2, 11.4)), w = fade(t, 6.8, 7.2), cam = F.camMix(F.HOME, NEAR, p);
  F.draw(g, { cam, lit: w > 0.5 ? WHITE : null, dim: 0.3, a: { ...NOTRUTH, links: lerp(1.6, 0.3, Math.max(w, p)) }, boost: 1.4, ropeAlpha: 1 - fade(t, 6.4, 6.8) }); floor(g, p); top(g, p); sides(g, 1 - p); ring(g, U, cam, { r: lerp(24, 40, p) });
  head(g, 'P VS NP: STILL UNSOLVED', 960, BAND, 104, { alpha: fade(t, 0.6, 1.0) * (1 - fade(t, 4.4, 4.7)) }); const a = fade(t, 4.8, 5.2) * (1 - fade(t, 6.4, 6.8)); head(g, 'ONE MARK = ONE CLAIM', 960, BAND, 104, { alpha: a });
  const b = w * (1 - fade(t, 9.0, 9.3)); head(g, 'WHITE = SHOWN FALSE', 960, BAND, 104, { alpha: b }); say(g, 'OpenGoat’s record of December 12', 960, SUB, { color: C.muted, alpha: Math.max(a, b) });
  head(g, 'WHAT HAPPENED TO THIS ONE?', 960, BAND, 104, { color: C.amber, alpha: fade(t, 9.4, 9.8) });
}
export default { id: 'c0', shots: { t0: [title(mark)], a1: [meet] } };
