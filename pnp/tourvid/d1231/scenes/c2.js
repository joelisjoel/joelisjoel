// The slip: one pair of brackets. What the claim meant, what it says, and the one case that breaks it.
import { D, C, PX, panel, ring3, head, say, mono, fade, BAND, SUB } from './lib.js';
import { near } from './c1.js';
const X = PX + 44, mins = (D.claim.settled - D.claim.filed) / 60; if (!(mins > 7 && mins < 8)) throw new Error('minutes');
const hhmm = x => new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }).format(x * 1000).replace(' AM', 'am').replace(' PM', 'pm');
// One line of the statement, drawn piece by piece so the brackets can carry the amber
function line(g, parts, x, y, a, size = 46) { let q = x; for (const [str, c = C.fg, w = 700] of parts) { say(g, str, q, y, { align: 'left', size, weight: w, color: c, alpha: a }); q += g.measure(str, { size, font: 'sans', weight: w }); } return q; }
const A = C.amber, RULE = 'if bans are green or white', DO = 'it can be colored', MIX = 'the bans are mixed';
// c1 (voice: "less than eight minutes" 0.3, "refuted" 2.7, "how it was typed" 3.8, "what it meant" 5.3, "what it says" 6.6, "one pair of brackets" 7.7)
function typed(g, s) {
  const t = s.lt, one = 1 - fade(t, 4.6, 4.9), m = fade(t, 4.9, 5.3), w = fade(t, 6.4, 6.8), b = fade(t, 7.7, 8.0); near(g); panel(g);
  if (one > 0) { mono(g, 'OPENGOAT’S RECORD', X, 246, { align: 'left', size: 32, color: A, alpha: one }); say(g, `filed ${hhmm(D.claim.filed)}`, X, 356, { align: 'left', size: 50, weight: 700, alpha: one }); say(g, `refuted ${hhmm(D.claim.settled)}`, X, 436, { align: 'left', size: 50, weight: 700, alpha: one * fade(t, 2.5, 2.9) }); say(g, 'Pacific time', X, 506, { align: 'left', size: 34, color: C.muted, alpha: one }); }
  mono(g, 'WHAT IT MEANT', X, 250, { align: 'left', size: 32, color: A, alpha: m });
  line(g, [[RULE + ', then']], X, 312, m, 44); line(g, [['( ', A], [DO + ' exactly when ' + MIX], [' )', A]], X, 372, m, 40);
  mono(g, 'WHAT IT SAYS', X, 478, { align: 'left', size: 32, color: A, alpha: w });
  line(g, [[RULE + ', then']], X, 540, w, 44); line(g, [['   ' + DO + ' exactly when ' + MIX]], X, 600, w, 40);
  head(g, 'REFUTED IN UNDER 8 MINUTES', 960, BAND, 104, { alpha: fade(t, 2.5, 2.9) * one }); head(g, 'ONE PAIR OF BRACKETS IS MISSING', 960, BAND, 104, { color: A, alpha: b }); say(g, 'our plain words for the formal statement', 960, SUB, { color: C.muted, alpha: m });
}
// How Lean groups it: two halves that must match. Each half gets its value when the voice reaches it
const VX = PX + 190, VY = 566, Y1 = 316, Y2 = 432;
// c2 (voice: "Lean" 0.3, "another way" 3.1, "violet everywhere" 4.7, "only speaks about" 6.3, "counts as true" 10.6) and c3 ("aren't mixed" 0.7, "one side is true" 1.6, "the other is false" 2.8, "one case" 5.0, "out" 6.7)
function test(g, t2, t3) {
  near(g); panel(g); mono(g, 'HOW LEAN READS IT', X, 246, { align: 'left', size: 32, color: A });
  line(g, [['( ', A], [RULE + ', then ' + DO], [' )', A]], X, Y1, 1, 36); say(g, 'exactly when', X, 374, { align: 'left', size: 36, color: C.muted }); line(g, [[MIX]], X, Y2, 1, 36);
  const v = fade(t2, 4.4, 4.8), T = fade(t2, 10.4, 10.8), no = fade(t3, 0.7, 1.1);
  if (v > 0) { ring3(g, 3, VX, VY + 16, 58, { ban: [2, 2, 2], dr: 22, a: v }); say(g, 'violet banned everywhere', VX + 150, VY, { align: 'left', size: 38, weight: 700, alpha: v }); }
  const tag = (str, y, c, a) => { if (a <= 0) return; g.with(k => { k.globalAlpha *= a; k.fillStyle = c; k.beginPath(); k.roundRect(PX + 1124 - 146, y - 25, 118, 50, 10); k.fill(); }); head(g, str, PX + 1124 - 87, y + 2, 40, { color: '#0b100e', alpha: a }); };
  tag('TRUE', Y1, C.amber, T); tag('FALSE', Y2, '#f3f5f4', no);
}
function lean(g, s) { const t = s.lt; test(g, t, -1); const a = fade(t, 2.9, 3.3) * (1 - fade(t, 4.2, 4.5)), b = fade(t, 4.6, 5.0) * (1 - fade(t, 8.0, 8.3));
  head(g, 'LEAN CHECKS WHAT IS TYPED', 960, BAND, 104, { alpha: a }); head(g, 'THE RULE SAYS NOTHING ABOUT VIOLET', 960, BAND, 96, { alpha: fade(t, 6.2, 6.6) * (1 - fade(t, 8.0, 8.3)) }); head(g, 'A RULE THAT NEVER APPLIES COUNTS AS TRUE', 960, BAND, 88, { color: C.amber, alpha: fade(t, 8.5, 8.9) }); }
function out(g, s) { const t = s.lt; test(g, 99, t); const a = fade(t, 3.6, 4.0) * (1 - fade(t, 6.0, 6.3));
  head(g, 'THE TWO HALVES HAD TO MATCH', 960, BAND, 104, { alpha: a }); head(g, 'ONE CASE IS ENOUGH: REFUTED', 960, BAND, 104, { color: C.amber, alpha: fade(t, 6.2, 6.6) }); }
export default { id: 'c2', shots: { c1: [typed], c2: [lean], c3: [out] } };
