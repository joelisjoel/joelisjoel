// October: one piece of news, two roads on the map. Both are marks on the field, a hand's width apart.
import { D, F, C, glow, SMALL, small, ROAD, STEP, OTHER, GROAD, GOTHER, CR, OCT, NOV, ALG, year, news, tag, zoomTo, ring, leader, floor, top, head, say, fade, seg, easeInOut, lerp, NOTRUTH, BAND, SUB } from './lib.js';
const LEAN = 'OpenGoat’s map of December 12', at = u => F.at(u, CR), BOTH = new Set([...GROAD, ...GOTHER]);
const field = (g, cam, lit, links = 1.8, a = 1) => { F.draw(g, { cam, lit, dim: 0.34, a: { ...NOTRUTH, links }, boost: 1.7 }); if (lit) glow(g, [...lit], cam, { a: 0.9 * a, r: 2.6 }); };
// how far the main step is lit: from the question to the claim that carries it
const step = (g, k, a) => { const [x0, y0] = at(ROAD), [x1, y1] = at(STEP), xe = lerp(x0, x1, k), ye = lerp(y0, y1, k); if (k > 0) g.line(x0 + 34, y0, Math.min(xe, x1 - 26), ye, { color: C.amber, width: 5, glow: 0, alpha: a }); if (k >= 1) ring(g, STEP, CR, { r: 24, a }); };
const believe = (g, a, sub = 'the belief this road starts from') => tag(g, 330, 590, 'IF SAT IS VERY SLOW…', sub, { a }), then = (g, a) => tag(g, 1500, 590, '…THEN P ≠ NP', 'checked in Lean, December 11', { a, align: 'center' });
// b1 (voice: "October" 0.7, "two AI labs" 1.6, "faster way" 2.9, "most experts" 5.1, "very slow" 6.9, "one of not equal's roads" 7.8, "that belief" 10.0)
function claim(g, s) { const t = s.lt, p = easeInOut(seg(t, 1.0, 2.8)), cam = zoomTo(SMALL, CR, p, [ROAD.x, ROAD.y]), q = 1 - seg(p, 0, 0.25);
  field(g, cam, p > 0.6 ? GROAD : null, lerp(0.6, 1.8, p), seg(p, 0.6, 1)); if (q > 0) g.with(c => { c.globalAlpha *= q; small(g); }); floor(g, seg(p, 0, 0.3)); top(g, seg(p, 0.1, 0.4)); if (q > 0) { year(g, { a: q }); news(g, OCT, ROAD, cam, 'SAT', { a: q, left: true }); news(g, NOV, ALG, cam, 'VP AND VNP', { a: q * (1 - fade(t, 0.5, 0.9)) }); }
  ring(g, ROAD, cam, { r: lerp(20, 34, p) }); believe(g, fade(t, 9.4, 9.8));
  const a = fade(t, 2.6, 3.0) * (1 - fade(t, 7.3, 7.6)), b = fade(t, 7.8, 8.2); head(g, 'CLAIMED: A FASTER WAY TO SOLVE SAT', 960, BAND, 100, { alpha: a }); say(g, 'OpenAI and Anthropic, October 26', 960, SUB, { color: C.muted, alpha: a * (1 - fade(t, 4.4, 4.7)) }); say(g, 'SAT: can a list of yes-or-no rules all be met? The new way is still far from fast', 960, SUB, { color: C.muted, alpha: fade(t, 4.7, 5.1) * (1 - fade(t, 7.3, 7.6)) });
  head(g, 'ONE ROAD STARTS FROM THE OLD BELIEF', 960, BAND, 100, { alpha: b }); say(g, `one question, ${D.road.deps.length} claims directly under it. ${LEAN}`, 960, SUB, { color: C.muted, alpha: b }); }
// b2 (voice: "December" 0.2, "where it leads" 2.1, "if SAT is that slow" 3.1, "then P is not NP" 4.4, "labs are right" 6.2, "isn't that slow" 7.4, "closed" 9.4)
function leads(g, s) { const t = s.lt, k = easeInOut(seg(t, 1.8, 4.2)), off = fade(t, 8.6, 9.2); field(g, CR, GROAD, lerp(1.8, 0.6, off), 1 - 0.6 * off); floor(g); top(g); ring(g, ROAD, CR, { r: 34, a: 1 - 0.6 * off }); step(g, k, 1 - 0.7 * off);
  believe(g, 1 - 0.25 * off, off > 0.5 ? 'not so, if the labs are right' : 'the belief this road starts from'); then(g, fade(t, 4.2, 4.6) * (1 - 0.3 * off));
  const a = fade(t, 4.4, 4.8) * (1 - fade(t, 8.1, 8.4)); head(g, 'A CHECKED STEP, RESTING ON A BELIEF', 960, BAND, 100, { alpha: a }); say(g, 'known since 2001; the step stays true either way', 960, SUB, { color: C.muted, alpha: a });
  head(g, 'IF THE LABS ARE RIGHT, IT’S CLOSED', 960, BAND, 100, { color: C.amber, alpha: fade(t, 8.6, 9.0) }); say(g, 'Not equal has other roads', 960, SUB, { color: C.muted, alpha: fade(t, 8.6, 9.0) }); }
// b3 (voice: "right beside it" 0.1, "needs the opposite" 1.8, "faster way" 3.1, "same news" 5.0, "close one road" 5.7, "open another" 7.1, "smaller goal" 8.8)
function other(g, s) { const t = s.lt, a = fade(t, 0.2, 0.6); field(g, CR, a > 0.5 ? GOTHER : GROAD, lerp(0.6, 1.8, a), a > 0.5 ? seg(a, 0.5, 1) : 0.4); floor(g); top(g); ring(g, ROAD, CR, { r: 34, a: 0.4 }); believe(g, 0.75, 'not so, if the labs are right'); ring(g, OTHER, CR, { r: 34, a });
  const [x, y] = at(OTHER); tag(g, x + 62, y - 60, 'IF SAT HAS A FASTER WAY…', 'marked “premise NOT known to hold”', { a: fade(t, 1.6, 2.0) });
  const b = fade(t, 2.0, 2.4) * (1 - fade(t, 5.0, 5.3)), c = fade(t, 5.4, 5.8); head(g, 'THIS ONE NEEDS THE OPPOSITE', 960, BAND, 104, { alpha: b }); say(g, LEAN, 960, SUB, { color: C.muted, alpha: b });
  head(g, t < 7.0 ? 'ONE ROAD CLOSES…' : 'ONE ROAD CLOSES, ANOTHER OPENS', 960, BAND, 104, { color: C.amber, alpha: c }); say(g, 'if October’s claim holds. The second road’s goal: a limit on small circuits, not P vs NP', 960, SUB, { color: C.muted, alpha: fade(t, 7.0, 7.4) }); }
export default { id: 'c1', shots: { b1: [claim], b2: [leads], b3: [other] } };
