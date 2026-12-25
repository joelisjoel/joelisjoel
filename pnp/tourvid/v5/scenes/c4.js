// Chapter 4, "When?": the 2019 poll as 124 counted dots (F5.12), then two dated views on either side of the
// autumn's results: Fortnow in June (F5.3, a paraphrase: no quotation marks) and Aaronson in November (F5.2),
// and Shor's line (F5.14).
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, backOut, lerp, clamp } from '../../src/ease.js';
import { ground } from '../../src/series.js';
import { quoteBlock } from './lib.js';

const fadeIn = (t, a, b) => easeOut(seg(t, a, b));

// Gasarch's 2019 poll (the 2018 poll, published 2019), "when will it be solved?" (F5.12): 124 answers; 84 before
// 2100 and 40 after; the 2020s bin holds 26; 11 said never (counted among the 40, since 84 + 40 = 124).
const POLL = { total: 124, before: 84, after: 40, s2020s: 26, never: 11 };   // F5.12
const COLS = 31, ROWS = Math.ceil(POLL.total / COLS), GAP = 46, X0 = W / 2 - (COLS - 1) * GAP / 2, Y0 = 476;
const pos = i => [X0 + Math.floor(i / ROWS) * GAP, Y0 + (i % ROWS) * GAP];      // column by column
const colX = c => X0 + c * GAP;
const NEVER0 = POLL.total - POLL.never;                                         // the never dots sit at the end

function bracket(g, x0, x1, y, dir, color, a) {
  if (a <= 0) return;
  g.path([[x0, y + dir * 14], [x0, y], [x1, y], [x1, y + dir * 14]], { color, width: 3, glow: 0, alpha: a });
}
function poll(g, s) {
  ground(g);
  const t = s.lt;
  g.text('WHEN WILL IT BE SOLVED?', W / 2, 190, { size: 64, font: 'title', weight: 700, color: C.fg, alpha: fadeIn(t, 0.3, 0.9), spacing: 3 });
  g.text(`Gasarch's poll, 2019 · ${POLL.total} answers`, W / 2, 246, { size: 30, font: 'mono', color: C.muted, alpha: fadeIn(t, 0.9, 1.5) });
  const nCols = Math.ceil(POLL.total / ROWS);
  for (let i = 0; i < POLL.total; i++) {
    const [x, y] = pos(i), c = Math.floor(i / ROWS);
    const ap = fadeIn(t, 0.9 + c * 0.05, 1.3 + c * 0.05);
    if (ap <= 0) continue;
    const lit = i < POLL.before ? fadeIn(t, 2.8 + c * 0.07, 3.1 + c * 0.07) : 0;
    const amb = i < POLL.s2020s ? fadeIn(t, 6.7 + c * 0.08, 7.0 + c * 0.08) : 0;
    const nev = i >= NEVER0 ? fadeIn(t, 9.0, 9.4) : 0;
    if (nev > 0) {
      g.circle(x, y, 15, { color: C.tru, width: 3.5, glow: 0, alpha: ap * nev, fill: C.bg });
      g.circle(x, y, 15, { color: C.muted, width: 2, glow: 0, alpha: ap * (1 - nev) * 0.6 });
      continue;
    }
    g.circle(x, y, 15, { color: C.muted, width: 2, glow: 0, alpha: ap * 0.6 * (1 - lit) });
    if (lit > 0) g.dot(x, y, 15, { color: amb > 0 ? (amb > 0.5 ? C.amber : C.fg) : C.fg, glow: 0, alpha: lit });
  }
  // before 2100 / after
  const xb1 = colX(POLL.before / ROWS - 1) + 20, ba = fadeIn(t, 3.3, 3.9), aa = fadeIn(t, 4.6, 5.2);
  bracket(g, X0 - 20, xb1, 432, 1, C.fg, ba);
  g.text(`${POLL.before} of ${POLL.total}`, (X0 - 20 + xb1) / 2, 356, { size: 76, font: 'title', weight: 700, color: C.fg, alpha: ba });
  g.text('before 2100', (X0 - 20 + xb1) / 2, 408, { size: 32, font: 'sans', color: C.muted, alpha: ba });
  const xa0 = colX(POLL.before / ROWS) - 20, xa1 = colX(nCols - 1) + 20;
  bracket(g, xa0, xa1, 432, 1, C.muted, aa);
  g.text(`${POLL.after}`, (xa0 + xa1) / 2, 356, { size: 76, font: 'title', weight: 700, color: C.muted, alpha: aa });
  g.text('after', (xa0 + xa1) / 2, 408, { size: 32, font: 'sans', color: C.muted, alpha: aa });
  // the 2020s, and never
  const yb = Y0 + (ROWS - 1) * GAP + 36;
  const x2 = colX(Math.ceil(POLL.s2020s / ROWS) - 1) + 20, za = fadeIn(t, 6.9, 7.5);
  bracket(g, X0 - 20, x2, yb, -1, C.amber, za);
  g.text(`${POLL.s2020s}`, (X0 - 20 + x2) / 2, yb + 62, { size: 76, font: 'title', weight: 700, color: C.amber, alpha: za });
  g.text('in the 2020s', (X0 - 20 + x2) / 2, yb + 116, { size: 32, font: 'sans', color: C.fg, alpha: za });
  const xn0 = colX(Math.floor(NEVER0 / ROWS)) - 20, xn1 = xa1, na = fadeIn(t, 9.1, 9.6);
  bracket(g, xn0, xn1, yb, -1, C.tru, na);
  g.text(`${POLL.never}`, (xn0 + xn1) / 2, yb + 62, { size: 76, font: 'title', weight: 700, color: C.tru, alpha: na });
  g.text('never', (xn0 + xn1) / 2, yb + 116, { size: 32, font: 'sans', color: C.fg, alpha: na });
}

// e2-e3: two views, dated, on either side of the autumn's results
const D0 = Date.UTC(2026, 5, 1), D1 = Date.UTC(2026, 11, 31), AX0 = 160, AX1 = 1760, AY = 300;
const xOf = (m, d) => AX0 + (Date.UTC(2026, m, d) - D0) / (D1 - D0) * (AX1 - AX0);
const MONTHS = ['JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const X_FORT = xOf(5, 10), X_AAR = xOf(10, 25);                 // June 10 (F5.3), Nov 25 (F5.2)
const X_AUT0 = xOf(9, 5), X_AUT1 = xOf(10, 23);                 // Oct 5 (F0.9) .. Nov 23 (F0.10)
const CARD = { fort: { x: 160, w: 720 }, aar: { x: 1000, w: 760 } }, CY = 420;

function timeline(g, t, { axis = 1, band = 0, fort = 0, aar = 1 }) {
  // the axis: June to December 2026
  g.line(AX0, AY, lerp(AX0, AX1, easeOut(axis)), AY, { color: C.muted, width: 3, glow: 0 });
  MONTHS.forEach((m, i) => {
    const x = xOf(5 + i, 1), xm = xOf(5 + i, 15), a = fadeIn(axis, i / 7, i / 7 + 0.3);
    g.line(x, AY - 8, x, AY + 8, { color: C.muted, width: 2, glow: 0, alpha: a });
    g.text(m, xm, AY + 36, { size: 28, font: 'mono', color: C.muted, alpha: a });
  });
  g.text('2026', AX1, AY - 30, { size: 28, font: 'mono', color: C.muted, align: 'right', alpha: fadeIn(axis, 0.6, 1) });
  // the autumn's results: Oct 5 to Nov 23
  if (band > 0) {
    g.with(c => { c.globalAlpha = 0.22 * band; c.fillStyle = C.amber; c.fillRect(X_AUT0, AY - 26, (X_AUT1 - X_AUT0) * easeOut(band), 26); });
    g.text("the autumn's results", (X_AUT0 + X_AUT1) / 2, AY - 54, { size: 30, font: 'sans', weight: 700, color: C.amber, alpha: band });
  }
  // markers and their cards
  const mark = (x, a, cx) => { if (a <= 0) return; g.dot(x, AY, 12, { color: C.fg, glow: 0, alpha: a }); g.line(x, AY + 14, x, CY - 10, { color: C.muted, width: 2, glow: 0, alpha: a * 0.7 }); };
  mark(X_FORT, fort); mark(X_AAR, aar);
}
const AAR_Q = 'I now feel in my bones, for the first time ever, that a proof of P\u00a0≠\u00a0NP is not far.';
const FORT_P = 'No viable approach yet.\nNo proof expected in Fortnow\'s lifetime, by people or machines.';
function aaronson(g, s) {
  ground(g);
  const t = s.lt;
  timeline(g, t, { axis: seg(t, 0, 0.9), aar: fadeIn(t, 0.6, 1.1) });
  const c = CARD.aar;
  quoteBlock(g, AAR_Q, 'SCOTT AARONSON · NOV 25, 2026', { x: c.x + 50, y: CY + 30, w: c.w - 60, size: 46, p: t > 0.9 ? 1 : 0, rev: seg(t, 2.0, 7.2), whoA: fadeIn(t, 1.0, 1.6) });
}
function fortnow(g, s) {
  ground(g);
  const t = s.lt;
  timeline(g, t, { band: fadeIn(t, 0.9, 1.7), fort: fadeIn(t, 0.2, 0.7), aar: 0.75 });
  const a = CARD.aar, f = CARD.fort;
  quoteBlock(g, AAR_Q, 'SCOTT AARONSON · NOV 25, 2026', { x: a.x + 50, y: CY + 30, w: a.w - 60, size: 46, a: 0.6 });
  // a paraphrase of the June 10 post: no quotation marks (F5.3). e3 wav: "Fortnow said" 2.0, "viable approach" ends 4.37,
  // "and did not expect to see a proof in Fortnow's lifetime" 4.67-7.4 ("lifetime" ~6.8), "by people or machines" 7.62-8.82
  // the card wraps to four rows (No viable approach yet. / No proof expected in / Fortnow's lifetime, by people / or machines.),
  // each keyed to its words: 2.1, 4.7 ("did not expect"), 6.4 ("Fortnow's lifetime"), 7.9 ("or machines")
  quoteBlock(g, FORT_P, 'LANCE FORTNOW · JUNE 10, 2026', { x: f.x + 50, y: CY + 30, w: f.w - 60, size: 46, marks: false, weight: 400,
    p: t > 1.9 ? 1 : 0, rev: (fadeIn(t, 2.1, 2.9) + fadeIn(t, 4.7, 5.4) + fadeIn(t, 6.4, 7.0) + fadeIn(t, 7.9, 8.4)) / 4, whoA: fadeIn(t, 2.0, 2.6), note: 'paraphrase' });
}

// e4: Shor (F5.14), and a horizon that fades out thirty years past the poll
function shor(g, s) {
  ground(g);
  const t = s.lt;
  quoteBlock(g, 'I think nobody can see more than 30 years in the future.', 'PETER SHOR · 2019',
    { x: 330, y: 300, w: 1300, size: 64, rev: seg(t, 1.7, 4.4), whoA: fadeIn(t, 0.2, 0.8) });
  const YEARS = 30, hx0 = 330, hx1 = 1590, hy = 700, hp = seg(t, 2.6, 4.6);   // F5.14: 30 years, from the 2019 poll
  for (let k = 0; k <= YEARS; k++) {
    const x = lerp(hx0, hx1, k / YEARS), a = (1 - k / YEARS) * clamp(hp * (YEARS + 1) - k);
    if (a <= 0) continue;
    g.line(x, hy - (k % 10 === 0 ? 18 : 9), x, hy + (k % 10 === 0 ? 18 : 9), { color: C.fg, width: 2, glow: 0, alpha: a });
    if (k < YEARS) g.line(x, hy, lerp(hx0, hx1, (k + 1) / YEARS), hy, { color: C.fg, width: 3, glow: 0, alpha: a * 0.9 });
  }
  g.text('2019', hx0, hy + 50, { size: 30, font: 'mono', color: C.muted, alpha: fadeIn(t, 2.6, 3.1) });
  g.text(`+${YEARS} years`, hx1, hy + 50, { size: 30, font: 'mono', color: C.muted, alpha: 0.5 * fadeIn(t, 4.2, 4.8) });
}

export default {
  id: 'c4',
  shots: {
    e1: [poll],
    e2: [aaronson],
    e3: [fortnow],
    e4: [shor],
  },
};
