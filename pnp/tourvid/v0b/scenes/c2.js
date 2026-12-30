// What is in a count: one question, asked about 380 cases, that fills a stripe of Equal's stands.
import { N, F, C, W, H, SETS, NAMES, sides, plate, head, say, mono, fade, seg, lerp, easeInOut, fmt, NOTRUTH, BAND, SUB, box, KEPT, score } from './lib.js';
// c1 (voice: "changes sides" 2.2, "what's in a count" 4.2)
function table(g, s) {
  const t = s.lt; F.draw(g, { a: { ...NOTRUTH, links: 0.3, all: 0.28 }, boost: 1.35 }); plate(g, 200, 126, 1520, 566, { a: 0.94 }); head(g, 'P = NP', 1080, 176, 52, { color: C.eq }); head(g, 'P ≠ NP', 1380, 176, 52, { color: C.neq }); mono(g, 'bigger', 1600, 178, { size: 28 });
  NAMES.forEach((n, i) => { const y = 270 + i * 112, q = fade(t, 1.7 + i * 0.28, 1.95 + i * 0.28); say(g, n, 260, y, { align: 'left', size: 40 }); g.line(260, y - 56, 1660, y - 56, { color: '#3a4540', width: 2, glow: 0 }); head(g, fmt(SETS[i]['-1']), 1080, y + 4, 80, { color: C.eq }); head(g, fmt(SETS[i]['1']), 1380, y + 4, 80, { color: C.neq }); box(g, 1600, y, 64, q, i); });
  head(g, 'THE BIGGER NUMBER KEEPS CHANGING SIDES', 960, BAND, 96, { alpha: fade(t, 1.5, 1.9) * (1 - fade(t, 3.7, 4.0)) }); head(g, 'WHAT’S IN A COUNT?', 960, BAND, 112, { color: C.amber, alpha: fade(t, 4.0, 4.4) });
}
// The cases run from the last to the first, so the shot ends on the plainest one. A relation's code number can be 39 digits long; a long one is cut to its first five.
// c2 (voice: "stripe" 0.5, "759" 1.8, "one small question" 4.2, "over and over" 5.5, "380" 6.8, "both ways" 10.0, "true" 11.0, "not" 11.9)
const EQ = F.S['-1'], CASES = N.same.cases, ALL = CASES.flatMap(c => [c[3], c[4]]).filter(k => k >= 0).map(k => EQ[k]), span = f => [Math.min(...ALL.map(f)), Math.max(...ALL.map(f))]; F.setTime(null);
const [ax, bx] = span(u => u.x), [ay, by] = span(u => u.y), Z = Math.min(1500 / (bx - ax), 250 / (by - ay)), NEAR = { x: (ax + bx) / 2, y: (ay + by) / 2 + (H / 2 - 262) / Z, z: Z };
if (ALL.length !== N.same.claims || CASES.length !== 380 || ALL.some(u => u.fcat !== 'withdrawn')) throw new Error('the stripe has changed');
const squares = (g, cam, a) => { const q = 1.9 * cam.z; g.with(c => { c.globalAlpha = a; c.fillStyle = '#a9b8b1'; c.beginPath(); for (const u of ALL) { const [x, y] = F.at(u, cam); c.rect(x - q / 2, y - q / 2, q, q); } c.fill(); }); };
const lines = ([r, n, m], no) => [`Relation ${r.length > 8 ? r.slice(0, 5) + '…' : r} on ${n} ${n === 1 ? 'class' : 'classes'}:`, `the 0/1 points of its hull modulo ${m}`, `are ${no ? 'not ' : ''}exactly the relation`];   // the statements' own words (they write "1 classes")
function ask(g, x, cs, no, a, hot) { plate(g, x, 424, 790, 262, { a: 0.97 * a, edge: C.eq }); mono(g, no ? 'IT’S NOT' : 'IT’S TRUE', x + 40, 464, { align: 'left', size: 32, color: hot > 0.5 ? C.amber : C.muted, alpha: a }); lines(cs, no).forEach((l, i) => say(g, l, x + 40, 526 + i * 52, { align: 'left', size: 40, alpha: a })); }
function stripe(g, s) {
  const t = s.lt, k = easeInOut(seg(t, 0.2, 1.8)), cam = F.camMix(F.HOME, NEAR, k), p = easeInOut(seg(t, 5.3, 9.4)), i = 379 - Math.min(379, Math.floor(p * 379.999)), cs = CASES[i], a = fade(t, 4.0, 4.4);
  F.draw(g, { cam, lit: new Set(ALL), dim: lerp(1, 0.1, k), a: { ...NOTRUTH, links: 0, zones: 1 }, boost: 1.4 }); squares(g, cam, k); if (k < 1) sides(g, 1 - seg(k, 0, 0.3)); plate(g, 0, 0, W, 100, { fill: C.bg, a: k }); plate(g, 0, 406, W, H - 406, { fill: C.bg, a: seg(k, 0.6, 1) });
  for (const c of [cs[3], cs[4]]) if (c >= 0 && a > 0) { const [x, y] = F.at(EQ[c], cam), r = 1.9 * cam.z / 2 + 7; g.with(q => { q.globalAlpha = a; q.strokeStyle = C.amber; q.lineWidth = 5; q.strokeRect(x - r, y - r, 2 * r, 2 * r); }); }
  ask(g, 150, cs, false, a, fade(t, 10.9)); ask(g, 980, cs, true, cs[4] >= 0 ? a : 0, fade(t, 11.7));
  head(g, '759 OF EQUAL’S CLAIMS', 960, BAND, 112, { alpha: fade(t, 1.8, 2.2) * (1 - fade(t, 5.0, 5.3)) }); head(g, 'ONE QUESTION, 380 CASES', 960, BAND, 112, { color: C.amber, alpha: fade(t, 5.5, 5.9) * (1 - fade(t, 9.4, 9.7)) }); head(g, 'FILED BOTH WAYS', 960, BAND, 112, { alpha: fade(t, 9.8, 10.2) });
  say(g, 'one square = one claim', 960, SUB, { size: 30, color: C.muted, alpha: fade(t, 1.8, 2.2) * (1 - a) }); mono(g, `case ${i + 1} of 380`, 960, SUB, { size: 32, color: C.muted, alpha: a });
}
// c3 (voice: "on hold" 1.5, "nobody ever started" 2.5, "leave out" 4.4, "withdrawn" 5.8, "not equal" 6.8): the stripe, then the whole field without its withdrawn claims
function without(g, s) {
  const t = s.lt, k = easeInOut(seg(t, 4.2, 5.4)), cam = F.camMix(NEAR, F.HOME, k), out = easeInOut(seg(t, 5.5, 6.8)); F.draw(g, { cam, lit: k > 0 ? KEPT : new Set(ALL), dim: k > 0 ? 1 - out : 0.1, a: { ...NOTRUTH, links: 0 }, boost: 1.4 });
  squares(g, cam, 1 - k); plate(g, 0, 0, W, 100, { fill: C.bg, a: 1 - k }); plate(g, 0, 406, W, H - 406, { fill: C.bg, a: 1 - seg(k, 0, 0.4) }); sides(g, seg(k, 0.6, 1));
  const a = 1 - fade(t, 4.0, 4.3), q = fade(t, 5.4, 5.8), mix = i => lerp(N.filed[i], N.kept[i], out); head(g, 'PUT ON HOLD', 960, 540, 150, { alpha: fade(t, 1.2, 1.6) * a * (1 - fade(t, 2.2, 2.5)) }); head(g, 'NEVER STARTED', 960, 540, 150, { color: C.amber, alpha: fade(t, 2.5, 2.9) * a }); say(g, 'closed on December 7 as “never opened”', 960, 640, { size: 38, color: C.muted, alpha: fade(t, 2.9, 3.3) * a });
  score(g, 0, q, 1, { set: { '-1': mix('-1'), '1': mix('1') }, name: out > 0.5 ? 'claims filed, less those withdrawn' : 'claims filed by Dec 12', note: 'gray = withdrawn' });
}
export default { id: 'c2', shots: { c1: [table], c2: [stripe], c3: [without] } };
