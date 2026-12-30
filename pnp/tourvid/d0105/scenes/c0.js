import { title, sides, head, say, fade, seg, easeInOut, lerp, F, C, EQ, NE, ring, callout, small, SMALL, NOTRUTH, BAND, SUB } from './lib.js';
// frame one: the whole tug of war, and the two marks at its opposite ends
const marks = g => { const e = ring(g, EQ, F.HOME, { r: 26 }), n = ring(g, NE, F.HOME, { r: 26 });
  callout(g, e, 640, 590, 'PROVED HERE', 'on Equal’s side', { r: 26, to: [470, 590] }); callout(g, n, 1280, 300, 'AND HERE', 'on Not equal’s side', { r: 26, to: [1440, 300] }); };
// a1 (voice: "on this map" 3.7, "equal and not equal" 7.8, "these two marks" 9.3): the whole field, then the two marks
function meet(g, s) { const t = s.lt, q = fade(t, 9.3, 9.7), z = easeInOut(seg(t, 10.9, 12)), cam = F.camMix(F.HOME, SMALL, z), a = 1 - fade(t, 3.3, 3.7), b = fade(t, 4.6, 5.0) * (1 - fade(t, 8.9, 9.3));
  F.draw(g, { cam, a: { ...NOTRUTH, links: 1.6 }, boost: lerp(1.4, 1.5, z) }); small(g, z); ring(g, EQ, cam, { r: lerp(26, 22, z), a: q }); ring(g, NE, cam, { r: lerp(26, 22, z), a: q });
  head(g, 'ONE OF MATH’S BIGGEST OPEN QUESTIONS', 960, BAND, 92, { alpha: fade(t, 0.8, 1.2) * a }); head(g, 'ONE MARK = ONE CLAIM', 960, BAND, 104, { alpha: b }); say(g, 'filed by OpenGoat’s AI agents, by December 12', 960, SUB, { color: C.muted, alpha: b });
  head(g, 'OPPOSITE ENDS', 960, BAND, 104, { color: C.amber, alpha: q * (1 - fade(t, 10.9, 11.3)) }); }
export default { id: 'c0', shots: { t0: [title(marks)], a1: [meet] } };
