// Chapter 0, "The case for not equal": what experts believe. The symbol turns, Gasarch's three polls grow as bars,
// then Fortnow's line from the last poll.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, clamp } from '../../src/ease.js';
import { ground, wrap } from '../../src/series.js';
import { cover } from '../../src/covers.js';
import { fade, header, blend, dashed } from './lib.js';

// a1: "Ask complexity theorists, and most will tell you that P ≠ NP." The equals sign is struck through on "does not
// equal" (about 3.4 s into the line).
function symbol(g, s) {
  ground(g);
  const t = s.lt;
  header(g, 'ASK COMPLEXITY THEORISTS', fade(t, 0.1, 0.7), 260);
  const k = fade(t, 3.35, 3.9), col = blend(C.fg, C.neq, k), a = fade(t, 0.3, 1.0);
  const size = 240, y = 540;
  const wP = g.measure('P', { size, font: 'title', weight: 700 }), wN = g.measure('NP', { size, font: 'title', weight: 700 });
  const gap = 210, total = wP + gap + wN, x0 = W / 2 - total / 2;
  g.text('P', x0, y, { size, font: 'title', weight: 700, color: col, align: 'left', alpha: a });
  g.text('NP', x0 + wP + gap, y, { size, font: 'title', weight: 700, color: col, align: 'left', alpha: a });
  const ex = x0 + wP + gap / 2;
  for (const dy of [-26, 26]) g.line(ex - 62, y + dy, ex + 62, y + dy, { color: col, width: 22, glow: 0, alpha: a });
  // the strike: drawn on the words "does not equal"
  if (k > 0) g.line(ex + 44, y - 92, ex + 44 - 88 * k, y - 92 + 184 * k, { color: C.neq, width: 22, glow: 0 });
  g.text('most of them say: not equal', W / 2, 760, { size: 44, font: 'sans', color: C.muted, alpha: fade(t, 3.9, 4.5) });
}

// a2: Gasarch's polls (F2.1, table: respondents and P ≠ NP answers) and the experts of 2019 (F2.2: 99%).
// Bars grow on their years (re-voiced line, measured): "In 2002" ~2.4 s, "In 2012" ~5.4 s, "In 2019" ~7.8 s,
// "99 percent" ~9.1–9.9 s, "experts" ~12.3 s.
const POLLS = [
  { year: '2002', yes: 61, of: 100, at: 2.6 },    // F2.1 (asked 2001)
  { year: '2012', yes: 126, of: 152, at: 5.6 },   // F2.1 (asked 2011)
  { year: '2019', yes: 109, of: 124, at: 8.0 },   // F2.1 (asked 2018)
];
const EXPERTS = { year: '2019', pct: 99, at: 9.4 };  // F2.2: those Gasarch counts as experts
function polls(g, s) {
  ground(g);
  const t = s.lt, base = 740, top = 270, span = base - top, bw = 190;
  header(g, 'GASARCH’S POLLS: P ≠ NP?', fade(t, 0.1, 0.8), 130);
  g.text('Bill Gasarch asked complexity theorists three times', W / 2, 190, { size: 34, font: 'sans', color: C.muted, alpha: fade(t, 0.3, 1.0) * (1 - fade(t, 2.2, 2.6)) });
  const xs = [460, 760, 1060, 1460];
  const bar = (x, pct, grow, col, a) => {
    // the full 100% frame, then the share that said not equal
    g.with(c => { c.globalAlpha = a * 0.5; c.strokeStyle = C.line; c.lineWidth = 2; c.strokeRect(x - bw / 2, top, bw, span); });
    const h = span * pct / 100 * easeOut(grow);
    g.with(c => { c.globalAlpha = a; c.fillStyle = col; c.fillRect(x - bw / 2, base - h, bw, h); });
    return base - h;
  };
  POLLS.forEach((p, i) => {
    const a = fade(t, p.at - 0.4, p.at), grow = seg(t, p.at, p.at + 1.1), pct = Math.round(100 * p.yes / p.of);
    const yTop = bar(xs[i], pct, grow, C.neq, a);
    g.text(`${Math.round(pct * easeOut(grow))}%`, xs[i], yTop + 52, { size: 72, font: 'title', weight: 700, color: C.bg, alpha: fade(t, p.at + 0.2, p.at + 0.6) });
    g.text(p.year, xs[i], base + 42, { size: 40, font: 'mono', weight: 700, color: C.fg, alpha: a });
    g.text(`${p.yes} of ${p.of}`, xs[i], base + 92, { size: 30, font: 'mono', color: C.muted, alpha: fade(t, p.at + 0.5, p.at + 1.0) });
  });
  // the experts, set apart
  const ea = fade(t, EXPERTS.at - 0.3, EXPERTS.at), eg = seg(t, EXPERTS.at, EXPERTS.at + 1.0);
  if (ea > 0) {
    dashed(g, 1260, top - 20, 1260, base + 100, { color: C.line, width: 2, alpha: ea });
    const yTop = bar(xs[3], EXPERTS.pct, eg, C.neq, ea);
    g.text(`${Math.round(EXPERTS.pct * easeOut(eg))}%`, xs[3], yTop + 52, { size: 72, font: 'title', weight: 700, color: C.bg, alpha: fade(t, EXPERTS.at + 0.2, EXPERTS.at + 0.6) });
    g.text(EXPERTS.year, xs[3], base + 42, { size: 40, font: 'mono', weight: 700, color: C.fg, alpha: ea });
    const xa = fade(t, 11.9, 12.4);
    g.text('experts', xs[3], base + 92, { size: 34, font: 'mono', weight: 700, color: C.amber, alpha: xa });
    if (xa > 0) g.with(c => { c.globalAlpha = xa; c.strokeStyle = C.amber; c.lineWidth = 4; c.strokeRect(xs[3] - bw / 2 - 14, top - 14, bw + 28, base - top + 136); });
  }
}

// a3: Fortnow's line in the 2019 poll (F2.6). The name lands first; the quote rows follow the voice (2.0–6.0 s);
// "Elvis is still alive" is underlined as it is said (~5.0 s).
const FORTNOW = 'People that think P=NP are like people who think Elvis is still alive.';   // F2.6, verbatim
function elvis(g, s) {
  ground(g);
  const t = s.lt, size = 74, x = 280, w = 1400, lh = size * 1.3, y0 = 450;
  g.text('LANCE FORTNOW', x, 330, { size: 40, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: fade(t, 0.1, 0.6), spacing: 4 });
  g.text('in the 2019 poll', x + g.measure('LANCE FORTNOW', { size: 40, font: 'mono', weight: 700, spacing: 4 }) + 24, 332, { size: 34, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 0.6, 1.2) });
  const rows = wrap(g, `“${FORTNOW}”`, w, size, 'sans', 700);
  const reveal = seg(t, 2.0, 5.4);
  rows.forEach((r, i) => {
    const a = clamp(reveal * rows.length - i);
    g.text(r, x, y0 + i * lh, { size, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: a });
  });
  const bottom = y0 + (rows.length - 1) * lh;
  g.with(c => { c.globalAlpha = fade(t, 1.9, 2.4); c.fillStyle = C.amber; c.fillRect(x - 40, y0 - size * 0.62, 7, bottom - y0 + size * 1.24); });
  // underline "Elvis is still alive"
  const ri = rows.findIndex(r => r.includes('Elvis'));
  if (ri >= 0) {
    const r = rows[ri], pre = r.slice(0, r.indexOf('Elvis'));
    const ux = x + g.measure(pre, { size, font: 'sans', weight: 700 }), uw = g.measure(r.slice(r.indexOf('Elvis')).replace(/[.”]+$/, ''), { size, font: 'sans', weight: 700 });
    const u = easeInOut(seg(t, 4.9, 5.8)), uy = y0 + ri * lh + size * 0.62;
    if (u > 0) g.line(ux, uy, ux + uw * u, uy, { color: C.amber, width: 7, glow: 0 });
  }
}

export default {
  id: 'c0',
  shots: {
    t0: [cover(2)],
    a1: [symbol],
    a2: [polls],
    a3: [elvis],
  },
};
