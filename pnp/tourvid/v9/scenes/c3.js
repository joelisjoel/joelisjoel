// Still unsettled: the experts, this fall, who is ahead (and what that means), how it keeps growing, and where to go next.
import { W, H, C, F, D, DAY, seg, easeOut, easeInOut, clamp, lerp, fmt, fade, head, say, mono, plate, sides, BAND, SUB, CUT, NOTRUTH, RC, SETTLED } from './lib.js';
const quiet = { a: { ...NOTRUTH, links: 0.7, all: 0.45 }, boost: 1.35 };
// d1: the experts, each on their side of the field
function experts(g, s) {
  const t = s.lt, r = fade(t, 3.4, 3.8), b = fade(t, 6.0, 6.4);
  F.draw(g, { ...quiet, side: { '-1': lerp(1, 1.7, b), '1': lerp(1, 1.7, r) }, ropeAlpha: 0.9 }); sides(g);
  plate(g, 1190, 250, 634, 352, { a: r, edge: C.neq }); head(g, '88%', 1240, 370, 210, { align: 'left', alpha: r, color: C.neq }); say(g, 'expected not equal', 1240, 492, { align: 'left', size: 44, alpha: r }); say(g, '124 people answered, 2019 poll', 1240, 552, { align: 'left', color: C.muted, alpha: r });
  plate(g, 96, 250, 700, 352, { a: b, edge: C.eq }); say(g, '“come to believe', 146, 322, { align: 'left', size: 64, alpha: b, weight: 700 }); say(g, 'that P = NP”', 146, 402, { align: 'left', size: 64, alpha: b, weight: 700 }); say(g, 'Donald Knuth, 2014', 146, 492, { align: 'left', size: 44, alpha: b, color: C.eq }); say(g, 'and that we may never know how', 146, 552, { align: 'left', alpha: fade(t, 7.0, 7.4), color: C.muted });
}
// d2: this fall, in order
function fall(g, s) {
  const t = s.lt, card = (x, w, a, col, day, big, small) => { plate(g, x, 236, w, 420, { a, edge: col }); mono(g, day, x + 40, 290, { align: 'left', size: 30, color: col, alpha: a });
    big.forEach((r, i) => say(g, r, x + 40, 362 + i * 62, { align: 'left', size: 50, weight: 700, alpha: a })); small.forEach((r, i) => say(g, r, x + 40, (small.length > 2 ? 556 : 566) + i * (small.length > 2 ? 38 : 44), { align: 'left', size: 30, color: C.muted, alpha: a })); };
  F.draw(g, { ...quiet, ropeAlpha: 0 }); sides(g, 0.6);
  card(96, 560, fade(t, 0.9, 1.3), C.fg, 'NOV 23, 2026', ['An algebra cousin', 'of not equal:', 'VP ≠ VNP'], ['Claimed proofs, by Anthropic’s', 'then OpenAI’s AI systems.', 'Mathematicians still checking']);
  card(680, 560, fade(t, 4.5, 4.9), C.neq, 'NOV 25, 2026', ['“a proof of', 'P ≠ NP is', 'not far”'], ['Scott Aaronson,', 'on Shtetl-Optimized']);
  card(1264, 560, fade(t, 7.6, 8.0), C.amber, '2019', ['“I’ll always say', '50 years in', 'the future”'], ['Lance Fortnow,', 'in an expert poll']);
  say(g, 'The cousin doesn’t settle P vs NP. Nothing has.', 960, BAND, { size: 44, alpha: fade(t, 3.2, 3.6) });
}
// d3: the knot, and what makes it lean
const KC = { x: 960, y: 448, z: 1.5 };
function knot(g, s) {
  const t = s.lt, p = easeInOut(seg(t, 0, 1.5)), cam = F.camMix(F.HOME, KC, p), m = easeInOut(seg(t, 1.2, 2.6)), OPENU = knot.o ??= new Set(F.U.filter(u => u.s && u.fcat === 'field'));
  F.draw(g, { cam, lit: OPENU, dim: lerp(0.5, 0.1, p), a: { ...NOTRUTH, links: 0.6 }, boost: 1.4 });
  F.rope(g, cam, { size: 1.5, x: lerp(960, F.knotX(), m) });
  plate(g, 0, CUT, W, H - CUT, { fill: C.bg, a: p }); sides(g);
  const e = RC['-1'].pull[1], n = RC['1'].pull[1], a = fade(t, 2.6, 3.0);   // the knot stays at 64% either way
  head(g, `ABOUT ${fmt(e)}`, 360, BAND, 104, { color: C.eq, alpha: a }); head(g, `ABOUT ${fmt(n)}`, 1560, BAND, 104, { color: C.neq, alpha: a });
  say(g, 'pull: our score of its open claims', 360, SUB, { color: C.muted, alpha: a }); say(g, 'December 12, 2026', 1560, SUB, { color: C.muted, alpha: a });
  head(g, 'EFFORT, NOT TRUTH', 960, BAND, 86, { alpha: fade(t, 4.9, 5.3), color: C.amber });
}
// d4: the rope of the page: tasks settled from Dec 27 until OpenGoat's log stopped on Dec 29 (RESEARCH.md F9.13), one dot for 20, over the field
const R = { eq: SETTLED['-1'], ne: SETTLED['1'] }, PER = 20, TOT = Object.values(DAY.total).reduce((a, b) => a + b, 0);
function live(g, s) {
  const t = s.lt, p = easeInOut(seg(t, 0.2, 3.6)), o = 1 - fade(t, 5.6, 5.95), q = fade(t, 6.0, 6.4), P = 17, rows = 22, share = R.ne / (R.eq + R.ne), y = 672;
  F.draw(g, { a: { ...NOTRUTH, links: 0.12, all: 0.12 }, boost: 1.35 }); sides(g);
  head(g, fmt(TOT * p), 960, BAND, 136, { color: C.amber, alpha: o }); say(g, 'new tasks in 16 days, December 13 to 28', 960, SUB, { color: C.muted, alpha: o });
  g.with(c => { for (const [n, d, col] of [[R.eq, -1, C.eq], [R.ne, 1, C.neq]]) { const k = Math.round(n / PER); c.fillStyle = col; c.globalAlpha = 0.9; c.beginPath(); for (let i = 0; i < k * p; i++) { const x = 960 + d * (24 + Math.floor(i / rows) * P), yy = 230 + (i % rows) * P; c.moveTo(x + 6, yy); c.arc(x, yy, 6, 0, 7); } c.fill(); } });
  const x0 = 260, x1 = 1660, kx = lerp(x0, x1, lerp(0.5, share, p)); g.line(x0, y, x1, y, { color: C.amber, width: 6, glow: 0 }); g.line(960, y - 22, 960, y + 22, { color: C.muted, width: 3, glow: 0 }); g.dot(kx, y, 20, { color: C.amber, glow: 0 });
  head(g, fmt(R.eq * p), 250, 330, 110, { color: C.eq }); head(g, fmt(R.ne * p), 1670, 330, 110, { color: C.neq });
  for (const x of [250, 1670]) { say(g, 'settled on', x, 414, { color: C.muted, size: 30 }); say(g, 'Dec 27 to 29', x, 454, { color: C.muted, size: 30 }); }
  say(g, 'settled = a task has its result. It isn’t progress toward a proof.', 960, 624, { size: 30, alpha: fade(t, 0.8, 1.2) });
  head(g, 'IT MOVES WHEN THEIR LOG DOES', 960, BAND, 92, { alpha: q }); say(g, `one dot = ${PER} settled tasks`, 960, SUB, { color: C.muted, alpha: q });
}
// e1: the whole field again, and where to find it
function go(g, s) {
  const t = s.lt; F.draw(g, { a: { ...NOTRUTH, links: 1.6 }, boost: 1.4, ropeAlpha: 1 }); sides(g);
  head(g, 'EXPLORE THE MAP', 540, BAND - 4, 92, { alpha: fade(t, 0.2, 0.6) }); head(g, 'WATCH THE SERIES', 1380, BAND - 4, 92, { alpha: fade(t, 2.4, 2.8) });
  mono(g, 'joelisjoel.org/pnp', 960, SUB, { size: 46, color: C.amber, alpha: fade(t, 1.2, 1.6) });
}
export default { id: 'c3', shots: { d1: [experts], d2: [fall], d3: [knot], d4: [live], e1: [go] } };
