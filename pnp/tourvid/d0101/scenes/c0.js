import { title, F, sides, head, say, fade, NOTRUTH, BAND, SUB, C } from './lib.js';
// a1 (voice: "unsolved" 2.4, "ends 2026 unsolved" 3.6, "as easy as checking" 8.4, "a lot moved" 11.0)
function still(g, s) { const t = s.lt, a = fade(t, 1.0, 1.4) * (1 - fade(t, 5.7, 6.0)), b = fade(t, 6.4, 6.8) * (1 - fade(t, 10.6, 10.9));
  F.draw(g, { a: { ...NOTRUTH, links: 1.6 }, boost: 1.4, ropeAlpha: 1 }); sides(g);
  head(g, t < 3.6 ? 'JANUARY: UNSOLVED' : 'DECEMBER: UNSOLVED', 960, BAND, 112, { alpha: a }); head(g, 'IS FINDING AS EASY AS CHECKING?', 960, BAND, 104, { alpha: b }); say(g, 'P vs NP, in one question', 960, SUB, { color: C.muted, alpha: b });
  head(g, 'BUT A LOT MOVED AROUND IT', 960, BAND, 104, { color: C.amber, alpha: fade(t, 11.0, 11.4) }); }
export default { id: 'c0', shots: { t0: [title()], a1: [still] } };
