// Not equal has to rule out every program on the list, and builds up in layers.
import { glow, F, C, EQ, NE, UNDER, BLUE, RED, COLS, list, card, seg, easeInOut, lerp, fade, fmt, head, say, floor, sides, NOTRUTH, BAND, SUB } from './lib.js';
const PX = 96, LIT = new Set(NE), open = z => z.filter(u => u.fcat === 'field' || u.fcat === 'parked'), TOP = { ne: open(NE), eq: open(EQ) };   // the claims still open or blocked: a line runs from each to the proofs under it
// c1 (voice: "rule out" 2.2, "the whole list" 2.8, "nobody has written" 5.0, "never ends" 7.0): struck out in order, faster and faster; the list runs on
function all(g, s) {
  const t = s.lt, cam = F.camMix(BLUE, RED, easeInOut(seg(t, 0, 1.4))), done = t < 2.2 ? 0 : 3 * (Math.exp(0.62 * (t - 2.2)) - 1) * 1.6, from = Math.max(0, done / COLS - 4);
  F.draw(g, { cam, lit: LIT, dim: 0.3, a: { ...NOTRUTH, links: 1.6 }, side: { '1': 0.75, '-1': 0.45 }, boost: 1.4 }); floor(g); card(g, PX, 'NOT EQUAL NEEDS', 'ALL OF THEM RULED OUT', fade(t, 0.8), C.neq); list(g, PX, { a: fade(t, 0.8), from, mark: k => k < done ? 2 : 0 });
  head(g, 'RULE OUT THE WHOLE LIST', 960, BAND, 104, { color: C.neq, alpha: fade(t, 2.2, 2.6) * (1 - fade(t, 6.2, 6.5)) }); head(g, 'THE LIST NEVER ENDS', 960, BAND, 104, { color: C.neq, alpha: fade(t, 6.6, 7.0) }); say(g, 'a picture of the task: nobody has done it', 960, SUB, { size: 30, color: C.muted, alpha: fade(t, 2.4) });
}
// c2 (voice: "layers" 1.1, "over six thousand" 2.5, "still open" 5.0, "equal" 6.0, "thirty-six hundred" 7.1)
function layers(g, s) {
  const t = s.lt, cam = F.camMix(RED, F.HOME, easeInOut(seg(t, 0, 1.6))), k = easeInOut(seg(t, 2.3, 3.6)), e = fade(t, 5.9, 6.5), n = UNDER.ne.slice(0, Math.ceil(UNDER.ne.length * k)), on = new Set([...n, ...TOP.ne, ...(e > 0 ? [...UNDER.eq, ...TOP.eq] : [])]);
  F.draw(g, { cam, lit: on, dim: lerp(0.3, 0.14, fade(t, 0.6, 1.8)), a: { ...NOTRUTH, links: 2.2 }, boost: 1.4 }); glow(g, n, cam, { r: 2.2 }); glow(g, UNDER.eq, cam, { r: 2.2, a: e }); floor(g, 1 - seg(t, 0, 1.0)); sides(g, fade(t, 1.0, 1.6));
  head(g, 'IT BUILDS IN LAYERS', 960, BAND, 104, { color: C.neq, alpha: fade(t, 0.6, 1.0) * (1 - fade(t, 2.0, 2.3)) }); const lab = (x, v, of, col, a) => { head(g, fmt(v), x, BAND - 6, 118, { color: col, alpha: a }); say(g, `proofs under a claim still open on Dec 12 (of ${fmt(of)})`, x, SUB, { size: 28, color: C.muted, alpha: a }); };
  lab(1440, UNDER.ne.length * k, NE.length, C.neq, fade(t, 2.3)); lab(480, UNDER.eq.length, EQ.length, C.eq, e);
}
export default { id: 'c2', shots: { c1: [all], c2: [layers] } };
