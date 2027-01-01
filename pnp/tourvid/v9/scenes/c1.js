// The argument: six days of claims, replayed; why we drew it; how to read it; one claim up close.
import { W, H, C, F, D, seg, easeOut, easeInOut, clamp, lerp, fmt, fade, head, say, mono, plate, sides, BAND, SUB, CUT, NOTRUTH, LEAD, BASE, N_EQ, N_NE, RC, hundred } from './lib.js';
// b1 and the first words of b2: the page's replay, Dec 7 to Dec 12, with the running count of claims
const SPAN = 9.6, tauAt = T => { const p = clamp((T - 25.2) / SPAN); return p >= 1 ? null : F.END * p; };   // one steady clock, so its speed is the record's own
function count(g, tau, a = 1) {
  const n = tau === null ? N_EQ + N_NE : F.claims(), day = F.when(tau === null ? F.END : tau);
  head(g, day.toUpperCase(), 520, BAND, 110, { alpha: a }); head(g, fmt(n), 1400, BAND, 136, { alpha: a, color: C.amber }); say(g, tau === null ? 'claims on record' : 'claims on record (estimated)', 1400, SUB, { alpha: a, color: C.muted });
}
function replay(g, s) {
  const t = s.lt, tau = tauAt(s.T);
  F.draw(g, { tau, a: { ...NOTRUTH, links: 1.5 }, boost: 1.35, ropeAlpha: 1 });
  sides(g, 1, { eq: 1, ne: 1 });
  count(g, tau, fade(t, 0.2, 0.7));
  say(g, 'opengoat.com/pnp, by Ami & Lior', 520, SUB, { color: C.muted, alpha: fade(t, 2.6, 3.0) });
}
// b2: the record as it reads, then the record as we drew it
function wall(g, s) {
  const t = s.lt, tau = tauAt(s.T), w = fade(t, 3.6, 3.9) * (1 - fade(t, 4.95, 5.3));
  F.draw(g, { tau, a: { ...NOTRUTH, links: 1.5 * (1 - 0.8 * w), all: 1 - 0.8 * w }, boost: 1.35, ropeAlpha: 1 - w });
  sides(g, 1 - w); count(g, tau, 1);
  say(g, 'opengoat.com/pnp, by Ami & Lior', 520, SUB, { color: C.muted });
  if (w > 0) g.with(c => { c.beginPath(); c.rect(96, 120, 1728, 590); c.clip(); const up = 60 * Math.max(0, t - 3.6);
    D.sample.forEach((x, i) => { const y = 142 + i * 42 - up; if (y > 90 && y < 740) g.text(x.length > 102 ? x.slice(0, 101) + '…' : x, 96, y, { size: 28, font: 'mono', color: C.fg, align: 'left', alpha: 0.8 * w }); }); });
}
// b3: what a dot is, and the two colors
function colors(g, s) {
  const t = s.lt, b = fade(t, 1.6, 2.0), r = fade(t, 3.4, 3.8), e = 1 - 0.75 * b * (1 - r) * 0, L = lerp(1, 0.16, b) , eq = lerp(1, 0.22, r * (1 - fade(t, 5.0, 5.4))), ne = b < 1 ? L : lerp(0.16, 1, r);
  F.draw(g, { a: { ...NOTRUTH, links: 1.5 }, side: { '-1': eq, '1': ne }, boost: 1.35, ropeAlpha: 0.9 });
  sides(g, 1, { eq: lerp(0.35, 1, 1 - r * 0.8), ne: Math.max(0.35, r) });
  head(g, 'ONE DOT = ONE CLAIM', 960, BAND, 84, { alpha: fade(t, 0.3, 0.7) * (1 - b) });
  for (const [n, x, col, a, w] of [[N_EQ, 520, C.eq, b, 'toward equal'], [N_NE, 1400, C.neq, r, 'toward not equal']]) { head(g, fmt(n), x, BAND, 124, { color: col, alpha: a }); say(g, `claims working ${w}`, x, SUB, { alpha: a, color: C.muted }); }
}
// b4: open claims only, and what their distance to the middle says
const OPENU = new Set(F.U.filter(u => u.s && u.fcat === 'field')), PROVED = new Set(F.U.filter(u => u.s && u.fcat === 'endzone'));
const CLOSE = { x: 960, y: 448, z: 1.72 };
const OVER = 900, NOPEN = [0, 1].map(i => RC['-1'].open[i] + RC['1'].open[i]);   // the lit marks, and at least this many by the claims' own pages: one label that is true of both
if (NOPEN[0] !== OPENU.size || NOPEN.some(n => n <= OVER || n >= OVER + 100)) throw new Error('b4 says more than 900 open claims');
function arrow(g, x0, x1, y, col, a) { g.with(c => { const d = Math.sign(x1 - x0); c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = 7; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.moveTo(x1 - d * 26, y - 22); c.lineTo(x1, y); c.lineTo(x1 - d * 26, y + 22); c.stroke(); }); }
function middle(g, s) {
  const t = s.lt, p = easeInOut(seg(t, 0, 1.6)), cam = F.camMix(F.HOME, CLOSE, p), a = fade(t, 2.0, 2.4);
  F.draw(g, { cam, lit: OPENU, dim: lerp(1, 0.12, p), a: { ...NOTRUTH, links: lerp(1.5, 0.5, p) }, boost: 1.35 });
  plate(g, 0, CUT, W, H - CUT, { fill: C.bg, a: p });
  mono(g, `MORE THAN ${fmt(OVER)} OPEN CLAIMS`, 960, 84, { size: 34, color: C.fg, alpha: fade(t, 0.5, 0.9) });
  const q = easeOut(seg(t, 2.0, 3.0)); arrow(g, 110, lerp(110, 560, q), BAND, C.eq, a); arrow(g, 1810, lerp(1810, 1360, q), BAND, C.neq, a);
  head(g, 'NEARER THE MIDDLE', 960, BAND, 78, { alpha: a });
  say(g, 'more proof under it', 760, SUB, { alpha: fade(t, 3.6, 4.0), size: 36 }); say(g, 'more riding on it', 1170, SUB, { alpha: fade(t, 5.0, 5.4), size: 36 });
}
// b5: the proved claims behind them
function line(g, s) {
  const t = s.lt, p = easeInOut(seg(t, 0, 1.0)), cam = F.camMix(CLOSE, F.HOME, p), q = fade(t, 1.2, 1.6);
  F.draw(g, { cam, lit: q > 0.02 ? new Set([...PROVED, ...(q < 1 ? [] : [])]) : OPENU, dim: q > 0.02 ? lerp(0.7, 0.2, q) : 0.12, a: { ...NOTRUTH, links: lerp(0.5, 4.5, p) }, boost: 1.35 });
  plate(g, 0, CUT, W, H - CUT, { fill: C.bg, a: 1 - p });
  const a = fade(t, 1.3, 1.7);
  for (const [[was, now], x, col] of [[RC['-1'].endzone, 367, C.eq], [RC['1'].endzone, 1553, C.neq]]) { if (Math.abs(was - hundred(now)) > 60) throw new Error('b5: the marks and the rounded count are too far apart'); head(g, `ABOUT ${fmt(hundred(now))}`, x, BAND, 104, { color: col, alpha: a }); say(g, 'results near a strong open claim', x, SUB, { alpha: a, color: C.muted }); }
}
// b6: one real claim, then everything it rests on
const [lx, ly] = [LEAD.u.x, LEAD.u.y], NEAR = { x: lx + 118, y: ly + 34, z: 5 }, HALF = { x: 1290, y: 448, z: 1.6 };
const under = new Set([LEAD.u, ...BASE]), openB = BASE.filter(u => u.st !== 0);
if (openB.some(u => u.fcat !== 'field')) throw new Error('b6 calls every claim that is not proved "open": read them again');
function one(g, s) {
  const t = s.lt, a = easeInOut(seg(t, 0.1, 1.9)), b = easeInOut(seg(t, 4.5, 6.0)), cam = b > 0 ? F.camMix(NEAR, HALF, b) : F.camMix(F.HOME, NEAR, a);
  const lit = t > 1.0 ? under : null;
  F.draw(g, { cam, lit, dim: 0.16, a: { ...NOTRUTH, links: lerp(1.5, 0.35, a) }, boost: 1.35 });
  const pr = easeInOut(seg(t, 4.7, 6.6)), [x, y] = F.at(LEAD.u, cam);
  g.with(c => { c.lineWidth = 2; BASE.forEach((u, i) => { const [ux, uy] = F.at(u, cam), q = clamp(pr * 1.6 - 0.6 * i / BASE.length); if (q <= 0) return; const open = u.st !== 0; c.globalAlpha = open ? 0.95 : 0.5; c.strokeStyle = open ? C.amber : C.neq; c.beginPath(); c.moveTo(x, y); c.lineTo(lerp(x, ux, q), lerp(y, uy, q)); c.stroke(); }); });
  if (pr > 0.9) for (const u of openB) { const [ux, uy] = F.at(u, cam); g.circle(ux, uy, 15, { color: C.amber, width: 4, glow: 0, alpha: fade(t, 7.0, 7.4) }); }
  g.circle(x, y, 30 + 3 * Math.sin(s.T * 3), { color: C.fg, width: 4, glow: 0, alpha: fade(t, 1.6, 2.0) });
  plate(g, 0, CUT, W, H - CUT, { fill: C.bg, a: Math.max(a, b) });
  const w = fade(t, 1.8, 2.2) * (1 - fade(t, 4.4, 4.8)), v = fade(t, 5.3, 5.7), z = fade(t, 7.0, 7.4);
  if (w > 0) { plate(g, 900, 300, 850, 262, { a: w, edge: C.neq }); mono(g, `CLAIM ${LEAD.id.slice(3)}`, 940, 344, { align: 'left', alpha: w });
    ['If small circuits can solve every problem', 'in a huge class called NEXP,', 'then P and NP are not equal.'].forEach((r, i) => say(g, r, 940, 406 + i * 52, { align: 'left', size: 38, alpha: w })); }
  head(g, `RESTS ON ${LEAD.rests}`, 480, BAND, 110, { alpha: v }); head(g, `${LEAD.proved} PROVED`, 1060, BAND, 110, { alpha: z, color: C.neq }); head(g, `${LEAD.rests - LEAD.proved} OPEN`, 1540, BAND, 110, { alpha: z, color: C.amber });
}
export default { id: 'c1', shots: { b1: [replay], b2: [wall], b3: [colors], b4: [middle], b5: [line], b6: [one] } };
