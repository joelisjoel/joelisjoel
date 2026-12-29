import { title, sides, head, say, fade, seg, easeInOut, F, C, U, NEAR, ring, floor, NOTRUTH, BAND, SUB, lerp } from './lib.js';
const mark = g => { const [x, y] = ring(g, U, F.HOME, { r: 24 }); return [x, y]; };
// a1 (voice: "every mark" 3.8, "this one" 7.5): the whole field, then in to the one mark
function meet(g, s) {
  const t = s.lt, p = easeInOut(seg(t, 6.9, 9.4)), cam = F.camMix(F.HOME, NEAR, p);
  F.draw(g, { cam, a: { ...NOTRUTH, links: lerp(1.6, 0.6, p), all: lerp(1, 0.7, p) }, boost: 1.4, ropeAlpha: 1 - fade(t, 6.6, 7.0) }); floor(g, p); sides(g, 1 - p);
  const o = 1 - fade(t, 6.6, 7.0), a = fade(t, 3.8, 4.2) * o; ring(g, U, cam, { r: lerp(24, 40, p) });
  head(g, 'ONE OF MATH’S BIGGEST OPEN QUESTIONS', 960, BAND, 92, { alpha: fade(t, 0.8, 1.2) * (1 - fade(t, 3.4, 3.8)) }); head(g, 'ONE MARK = ONE CLAIM', 960, BAND, 104, { alpha: a }); say(g, 'OpenGoat’s record of December 12', 960, SUB, { color: C.muted, alpha: a });
  head(g, 'FOLLOW THIS ONE', 960, BAND, 104, { color: C.amber, alpha: fade(t, 7.1, 7.5) });
}
export default { id: 'c0', shots: { t0: [title(mark)], a1: [meet] } };
