// What is in a count: one question, asked about 438 cases, that fills a stripe of Equal's stands.
import { N, F, C, W, H, SETS, NAMES, shown, sides, plate, head, say, mono, fade, seg, lerp, easeInOut, fmt, NOTRUTH, BAND, SUB, box, score, back, zoomTo, floor, top } from './lib.js';
// c1 (voice: "changes sides" 2.2, "what's in a count" 4.2)
const SHORT = ['filed by Dec 12', 'with a result, about', 'settled Dec 27 to 29', 'our pull score, about'];
function table(g, s) {
  const t = s.lt; back(g, easeInOut(seg(t, 0, 1.0)));
  SHORT.forEach((n, i) => { const x = 330 + i * 420, a = fade(t, 0.5 + i * 0.1, 0.9 + i * 0.1), q = fade(t, 1.7 + i * 0.28, 1.95 + i * 0.28); if (i) g.line(x - 210, 536, x - 210, 700, { color: '#3a4540', width: 2, glow: 0, alpha: a }); say(g, n, x, 548, { size: 32, color: C.muted, alpha: a });
    head(g, fmt(shown(i)['-1']), x - 92, 604, 62, { color: C.eq, alpha: a }); head(g, fmt(shown(i)['1']), x + 92, 604, 62, { color: C.neq, alpha: a }); if (a > 0.99) box(g, x, 672, 52, q, i); });
  head(g, 'THE BIGGER NUMBER KEEPS CHANGING SIDES', 960, BAND + 8, 96, { alpha: fade(t, 1.5, 1.9) * (1 - fade(t, 3.7, 4.0)) }); head(g, 'WHAT’S IN A COUNT?', 960, BAND + 8, 112, { color: C.amber, alpha: fade(t, 4.0, 4.4) });
}
// The stripe: Equal's claims that ask one question, in their own places in the stands (the page's colors: blue = proved, white = shown false, gray = withdrawn).
// The cases run from the last to the first, so the shot ends on the plainest one. A relation's code can be 39 digits long; a long one is cut to its first five.
const EQ = F.S['-1'], Q = N.same, CASES = Q.cases, ALL = CASES.flatMap(c => [...c[3], ...c[4]]).map(k => EQ[k]), SAME = new Set(ALL), span = f => [Math.min(...ALL.map(f)), Math.max(...ALL.map(f))]; F.setTime(null);
const [ax, bx] = span(u => u.x), [ay, by] = span(u => u.y), Z = Math.min(880 / (bx - ax), 540 / (by - ay)), NEAR = { x: (ax + bx) / 2 + (W / 2 - 540) / Z, y: (ay + by) / 2 + (H / 2 - 404) / Z, z: Z }, TONE = { stands: C.eq, refuted: '#ffffff', withdrawn: '#7d8a84' };
const has = c => ALL.filter(u => u.fcat === c).length; if (ALL.length !== Q.claims || SAME.size !== 1679 || CASES.length !== 438 || has('withdrawn') !== 759 || has('stands') !== 460 || has('refuted') !== 460 || N.filed['-1'] - Q.claims !== 11545) throw new Error('the stripe has changed');
const squares = (g, cam, a, gray = 1) => { const q = 1.9 * cam.z; for (const k in TONE) g.with(c => { c.globalAlpha = a * (k === 'withdrawn' ? gray : 1); c.fillStyle = TONE[k]; c.beginPath(); for (const u of ALL) if (u.fcat === k) { const [x, y] = F.at(u, cam); c.rect(x - q / 2, y - q / 2, q, q); } c.fill(); }); };
const lines = ([r, n, m], no) => [`Relation ${r.length > 8 ? r.slice(0, 5) + '…' : r} on ${n} ${n === '1' ? 'class' : 'classes'}:`, `the 0/1 points of its hull modulo ${m}`, `are ${no ? 'not ' : ''}exactly the relation`];
const won = (cs, no) => cs[no ? 4 : 3].some(k => EQ[k].fcat === 'stands');
const X = 1040, YS = [130, 412];   // the two statements, stacked beside the stripe
function ask(g, cs, no, a, hot, stamp = 0) { const y = YS[+no]; plate(g, X, y, 784, 262, { a: 0.97 * a, edge: C.eq }); mono(g, no ? 'IT’S NOT' : 'IT’S TRUE', X + 40, y + 44, { align: 'left', size: 34, color: hot > 0.5 ? C.amber : C.muted, alpha: a }); lines(cs, no).forEach((l, i) => say(g, l, X + 40, y + 108 + i * 54, { align: 'left', size: 40, alpha: a }));
  if (stamp > 0) mono(g, won(cs, no) ? 'PROVED' : 'SHOWN FALSE', X + 744, y + 44, { align: 'right', size: 36, color: won(cs, no) ? C.eq : '#ffffff', alpha: a * stamp }); }
const frames = (g, ks, cam, a) => { for (const k of ks) { const [x, y] = F.at(EQ[k], cam), r = 1.9 * cam.z / 2 + 6; g.with(q => { q.globalAlpha = a; q.strokeStyle = C.amber; q.lineWidth = 5; q.strokeRect(x - r, y - r, 2 * r, 2 * r); }); } };
const KEY = 'one square = one claim: blue proved, white shown false, gray never opened', NOTE = 'a closing note on OpenGoat: “one more point of a table changes no decision”', LAST = CASES.length - 1;
const cover = (g, a) => { plate(g, 0, 0, W, 100, { fill: C.bg, a }); plate(g, 1010, 0, W - 1010, H, { fill: C.bg, a }); plate(g, 0, 706, W, H - 706, { fill: C.bg, a }); };   // clears the space around the stripe
// c2 (voice: "stripe" 0.5, "1,679" 1.6, "one small question" 4.7, "over and over" 5.8, "little cases" 7.5, "both ways" 9.4, "true" 10.3, "not" 11.1)
function stripe(g, s) {
  const t = s.lt, k = easeInOut(seg(t, 0.2, 1.6)), cam = zoomTo(F.HOME, NEAR, k, [(ax + bx) / 2, (ay + by) / 2]), p = easeInOut(seg(t, 5.4, 9.0)), i = LAST - Math.min(LAST, Math.floor(p * (LAST + 0.999))), cs = CASES[i], a = fade(t, 4.4, 4.8);
  F.draw(g, { cam, lit: SAME, dim: lerp(1, 0.1, k), a: { ...NOTRUTH, links: 0 }, boost: 1.4 }); squares(g, cam, k); if (k < 1) sides(g, 1 - seg(k, 0, 0.3)); floor(g); top(g, seg(k, 0, 0.3)); cover(g, seg(k, 0.6, 1));
  frames(g, [...cs[3], ...cs[4]], cam, a); ask(g, cs, false, a, fade(t, 10.2)); ask(g, cs, true, a, fade(t, 11.0));
  head(g, '1,679 OF EQUAL’S CLAIMS', 960, BAND, 112, { alpha: fade(t, 1.6, 2.0) * (1 - fade(t, 4.4, 4.7)) }); head(g, 'ONE QUESTION, 438 CASES', 960, BAND, 112, { color: C.amber, alpha: fade(t, 4.8, 5.2) * (1 - fade(t, 8.7, 9.0)) }); head(g, 'EVERY CASE, BOTH WAYS', 960, BAND, 112, { alpha: fade(t, 9.1, 9.5) });
  say(g, KEY, 960, SUB, { size: 30, color: C.muted, alpha: fade(t, 1.8, 2.2) * (1 - a) }); mono(g, `case ${i + 1} of 438`, 960, SUB, { size: 32, color: C.muted, alpha: a });
}
// c3 (voice: "a pair" 2.0, "one was proved" 2.7, "shown false" 4.6, "climbs either way" 6.0): the pairs that were worked through; the claims never opened fall back
function pairs(g, s) {
  const t = s.lt, d = fade(t, 0.8, 1.4); F.draw(g, { cam: NEAR, lit: SAME, dim: 0.1, a: { ...NOTRUTH, links: 0 }, boost: 1.4 }); squares(g, NEAR, 1, lerp(1, 0.3, d)); cover(g, 1);
  const cs = CASES[0], w = cs[3].concat(cs[4]).filter(k => EQ[k].fcat !== 'withdrawn'); frames(g, [...cs[3], ...cs[4]], NEAR, 1 - d); frames(g, w, NEAR, d); const y = won(cs, false), at = [fade(t, 2.9, 3.2), fade(t, 4.5, 4.8)]; ask(g, cs, false, 1, 1, y ? at[0] : at[1]); ask(g, cs, true, 1, 1, y ? at[1] : at[0]);
  const q = 1 - fade(t, 5.2, 5.5); head(g, `${Q.proved} PROVED`, 480, BAND, 112, { color: C.eq, alpha: at[0] * q }); head(g, `${Q.refuted} SHOWN FALSE`, 1440, BAND, 112, { alpha: at[1] * q }); say(g, 'one of each, every time', 960, SUB, { size: 32, color: C.muted, alpha: at[1] * q });
  head(g, 'THE COUNT CLIMBS EITHER WAY', 960, BAND, 112, { color: C.amber, alpha: fade(t, 5.6, 6.0) }); say(g, NOTE, 960, SUB, { size: 32, color: C.muted, alpha: fade(t, 5.6, 6.0) });
}
// c4 (voice: "honest work" 0.3, "distance" 1.8, "take out" 2.6, "one question" 3.3, "not equal" 4.5): the whole field again, without that one question
function without(g, s) {
  const t = s.lt, k = easeInOut(seg(t, 1.4, 2.6)), cam = zoomTo(NEAR, F.HOME, k, [(ax + bx) / 2, (ay + by) / 2]), out = easeInOut(seg(t, 2.8, 4.4)); F.draw(g, { cam, a: { ...NOTRUTH, links: 0 }, boost: 1.4, ...(k < 1 ? { lit: SAME, dim: lerp(0.1, 1, k) } : { lit: REST, dim: 1 - out }) });
  squares(g, cam, 1 - k, 0.3 + 0.7 * k); floor(g); top(g, 1 - seg(k, 0.7, 1)); cover(g, 1 - seg(k, 0, 0.4)); sides(g, seg(k, 0.6, 1));
  const a = 1 - fade(t, 2.2, 2.5); head(g, 'HONEST WORK, NOT DISTANCE', 960, BAND, 112, { alpha: fade(t, 0.2, 0.5) * a }); say(g, NOTE, 960, SUB, { size: 32, color: C.muted, alpha: a });
  score(g, 0, fade(t, 2.6, 2.9), 1, { set: { '-1': N.filed['-1'] - Q.claims * out, '1': N.filed['1'] }, name: out > 0.5 ? 'claims filed, without that one question' : NAMES[0] });
}
const REST = new Set([...F.S['-1'], ...F.S['1']].filter(u => !SAME.has(u)));
export default { id: 'c2', shots: { c1: [table], c2: [stripe], c3: [pairs], c4: [without] } };
