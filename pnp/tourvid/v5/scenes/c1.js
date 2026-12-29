// The lines for not equal, one at a time.
import { F, C, seg, easeInOut, easeOut, lerp, fade, fmt, head, say, NOTRUTH, BAND, SUB, WIL, DIR, ALG, PCX, GCT, RED } from './lib.js';
import { field, panel, zones, box, total, split, three } from './show.js';
const AT = { quote: 5.1, first: 8.0, none: 10.9 };   // b7, from the words' own times
const T_BACK = 4.7;   // b4: "over half of those"
const grow = (t, a, b) => easeInOut(seg(t, a, b));
const wil = [WIL, '1 · FOR NOT EQUAL', 'WILLIAMS’ METHOD'], dir = [DIR, '2 · FOR NOT EQUAL', 'HEAD ON'];
// b1 (voice: "find a faster program" 2.1, "proves a limit" 4.8, "Lipton" 6.7)
function williams(g, s) { const t = s.lt; field(g, WIL, grow(t, 0.6, 4.6), { dim: lerp(0.6, 0.09, fade(t, 0, 1)) });
  panel(g, ...wil, [['Find a faster program for one problem,', 2.0], ['and it proves a limit on another.', 4.5]], ['“the best chance”', 'Richard Lipton, 2012, on the approach', 7.3, 'that Ryan Williams uses'], t, [0.4]); total(g, WIL, grow(t, 0.6, 4.6), fade(t, 0.6, 1.0)); }
// b2 (voice: "look where they are" 2.8, "nearly all" 3.9)
function wilPlay(g, s) { const t = s.lt, k = fade(t, 3.8, 4.2); field(g, WIL, 1, k > 0.5 ? { spot: new Set(WIL.play) } : {}); zones(g, WIL, fade(t, 2.6, 3.0));
  panel(g, ...wil, [['Find a faster program for one problem,', -1], ['and it proves a limit on another.', -1]], ['“the best chance”', 'Richard Lipton, 2012, on the approach', -1, 'that Ryan Williams uses'], t, [-1]); total(g, WIL, 1, 1 - fade(t, 3.4, 3.8)); split(g, WIL, k); }
// b3 (voice: "simple circuits" 2.3, "stronger" 3.9, "Gowers" 6.3)
function direct(g, s) { const t = s.lt; field(g, DIR, grow(t, 0.6, 5.0));
  panel(g, ...dir, [['Show that simple circuits fail,', 1.9], ['then stronger ones, rung by rung.', 3.7]], ['“still the best way to go”', 'Timothy Gowers, 2012, on a direct attack', 6.9], t, [0.1]); total(g, DIR, grow(t, 0.6, 5.0), fade(t, 0.6, 1.0)); }
// b4 (voice: "almost as many" 0.4, "four in five" 2.6, "over half" 4.7, "further back" 5.8, "weaker claims" 7.2)
function dirPlay(g, s) { const t = s.lt, k = fade(t, 2.3, 2.7), m = fade(t, T_BACK, T_BACK + 0.4); field(g, DIR, 1, k > 0.5 ? { spot: new Set(DIR.play) } : {}); zones(g, DIR, k); box(g, DIR, 0.805, 0.99, m);
  panel(g, ...dir, [['Show that simple circuits fail,', -1], ['then stronger ones, rung by rung.', -1]], ['“still the best way to go”', 'Timothy Gowers, 2012, on a direct attack', -1], t, [-1]); total(g, DIR, 1, 1 - fade(t, 1.9, 2.3)); split(g, DIR, k * (1 - fade(t, T_BACK - 0.5, T_BACK - 0.1))); three(g, DIR, m, m); }
// b5 (voice: "algebra version" 1.0, "in November" 2.5, "VP ≠ VNP" 6.5, "still checking" 8.7)
function algebra(g, s) { const t = s.lt; field(g, ALG, grow(t, 0.6, 3.4));
  panel(g, ALG, '3 · FOR NOT EQUAL', 'ALGEBRA FIRST', [['Win the algebra version: VP ≠ VNP.', 0.9], ['People are still checking the proofs.', 8.2]], ['Proofs posted November 23, 2026', 'by Anthropic’s, then OpenAI’s, AI systems', 2.7], t, [0.1]); total(g, ALG, grow(t, 0.6, 3.4), fade(t, 0.6, 1.0)); }
// b6 (voice: "true statements" 1.3, "no short proof" 2.4)
function proofs(g, s) { const t = s.lt; field(g, PCX, grow(t, 0.4, 3.0));
  panel(g, PCX, '4 · FOR NOT EQUAL', 'NO SHORT PROOFS', [['Show that some true statements', 0.8], ['have no short proof, in any system.', 2.2]], ['Known for weak systems', 'open for ordinary step-by-step proofs', 3.6], t, [0.1]); total(g, PCX, grow(t, 0.4, 3.0), fade(t, 0.4, 0.8)); }
// b7: nothing lights up on this map; what the one before it held
const OLD_GCT = 354;   // OpenGoat's program "Geometric complexity theory" on its first map, Dec 6 (RESEARCH.md F9.8; the site's projects/pnp/tug1/data.json)
function missing(g, s) { const t = s.lt, k = fade(t, AT.first, AT.first + 0.4); field(g, GCT, 1, { dim: lerp(0.3, 0.1, fade(t, 0, 1)) });
  panel(g, GCT, 'MISSING', 'GEOMETRIC COMPLEXITY', [['Read the problem as a question', 1.4], ['about symmetry.', 1.8]], ['“The technique will be [GCT]”', 'Ketan Mulmuley, a founder of', AT.quote, 'geometric complexity theory (GCT), 2012'], t, [0.4]);
  head(g, fmt(OLD_GCT), 600, BAND - 6, 118, { alpha: k }); say(g, 'claims on OpenGoat’s first map, Dec 6', 600, SUB + 4, { color: C.muted, alpha: k });
  const z = fade(t, AT.none, AT.none + 0.4); head(g, '0', 1320, BAND - 6, 118, { color: C.amber, alpha: z }); say(g, 'lines of its own on this one, Dec 12', 1320, SUB + 4, { color: C.muted, alpha: z }); }
export default { id: 'c1', shots: { b1: [williams], b2: [wilPlay], b3: [direct], b4: [dirPlay], b5: [algebra], b6: [proofs], b7: [missing] } };
