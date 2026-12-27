// "Eight lines of attack": how far each has come, whom experts back, and where OpenGoat's effort goes (Joel's three
// readings: completeness, hope, effort). Fact ids: pnp/tour/RESEARCH.md.
import { TD, W, H, C, seg, easeOut, clamp, lerp, knot, fade, fmt, ground, LINES, LINE, colOf, roundRect, dashed, fitText, fillRect, proved, CH, MAP, wrap } from './lib.js';

// won: the easier version already won (year), or what stands in for it; st: won | claimed | none
const FAR = {
  williams: ['a weaker circuit type, 2011', 'won'],              // F2.24: NEXP has no small ACC0 circuits
  direct: ['circuits without NOT gates, 1985', 'won'],           // F2.22: Razborov
  gct: ['none yet; simplest tool ruled out', 'none'],            // F2.34
  alg: ['VP ≠ VNP, claimed Nov 2026', 'claimed'],                // F0.10
  pcx: ['a weaker proof system, 1985', 'won'],                   // F2.37: Haken, resolution
  meta: ['none yet; links proved, 2018-20', 'none'],             // F2.30, F2.32
  fastalg: ['prime testing, 2002', 'won'],                       // F3.4: PRIMES is in P
  exist: ['fast tests for graph families', 'won'],               // F3.6: Robertson and Seymour
};
const PICK = { williams: 'Lipton', direct: 'Gowers', gct: 'Mulmuley' };   // F5.4, F5.6, F5.5 (one poll, 2012)
const Y0 = 262, ROW = 75, X = { name: 160, road: 640, full: 1150, pick: 1250, bar: 1480, end: 1824 };
const yOf = i => Y0 + i * ROW;
const ALL = TD.sides.eq.units + TD.sides.ne.units, REST = ALL - Object.values(CH).reduce((n, c) => n + (c.units || 0), 0);   // F7.12
const MAXP = Math.max(...LINES.map(L => proved(L.k)));

function table(g, { row = () => 1, road = () => 1, full = 1, pick = 0, bar = () => 0, bars = 0, hot = [], dim = 1 } = {}) {
  const hd = (t, x, a, al = 'left') => g.text(t, x, 186, { size: 32, font: 'title', weight: 700, color: C.amber, align: al, alpha: a, spacing: 2 });
  hd('LINE OF ATTACK', X.name - 64, row(0)); hd('SOMETHING EASIER, WON', X.road - 14, road(0)); hd('P VS NP', X.full, full, 'center');
  hd('PICK, 2012', X.pick, pick); hd(`PROVED BY ${MAP.toUpperCase()}`, X.end, bars, 'right');
  g.line(96, 214, 1824, 214, { color: C.rule, width: 2, glow: 0, alpha: row(0) });
  LINES.forEach((L, i) => {
    const y = yOf(i), isHot = hot.includes(L.k), a = row(i) * (hot.length && !isHot ? dim : 1), col = colOf(L.k), [txt, st] = FAR[L.k], ra = road(i) * a;
    if (isHot) roundRect(g, 84, y - 35, 1752, 70, 10, { fill: 'rgba(255,181,71,0.08)', stroke: C.amber, width: 3, a: row(i) });
    g.text(String(L.n), 112, y + 2, { size: 46, font: 'title', weight: 700, color: col, alpha: a });
    g.text(L.name, X.name, y, { size: 36, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: a });
    const mc = st === 'claimed' ? C.amber : col;
    if (st === 'won') g.dot(X.road, y, 12, { color: mc, alpha: ra }); else g.circle(X.road, y, 11, { color: st === 'claimed' ? C.amber : C.muted, width: 4, glow: 0, alpha: ra });
    const w = g.text(txt, X.road + 28, y, { size: 28, font: 'sans', color: st === 'none' ? C.muted : C.fg, align: 'left', alpha: ra });
    dashed(g, X.road + 44 + w, y, X.full - 26, y, { color: C.muted, width: 2, a: ra * 0.5, dash: [3, 11] });
    g.circle(X.full, y, 14, { color: C.muted, width: 4, glow: 0, alpha: full * a, fill: C.bg });
    if (pick > 0) g.text(PICK[L.k] || '·', X.pick, y, { size: 34, font: 'sans', weight: PICK[L.k] ? 700 : 400, color: PICK[L.k] ? C.fg : C.muted, align: 'left', alpha: pick * a });
    const n = proved(L.k), b = easeOut(clamp(bar(i)));
    if (bars > 0) {
      if (!CH[L.k].lines) g.text('no line of its own', X.end, y, { size: 32, font: 'sans', weight: 700, color: isHot ? C.amber : C.muted, align: 'right', alpha: b * a });
      else { const wmax = X.end - X.bar - 110; fillRect(g, X.bar, y - 14, Math.max(4, wmax * n / MAXP * b), 28, col, a); g.text(fmt(n * b), X.end, y + 1, { size: 34, font: 'mono', weight: 700, color: C.fg, align: 'right', alpha: a * clamp(b * 3) }); }
    }
  });
}
function far(g, s) {   // b1: names, then what each has won, then the full problem, empty for all
  const t = s.lt; ground(g, { grid: 0.25 });
  table(g, { row: i => fade(t, 0.1 + i * 0.13, 0.5 + i * 0.13), road: i => fade(t, 2.2 + i * 0.22, 2.7 + i * 0.22), full: fade(t, 4.4, 5.0) });
  // eight roads, none of them arriving
  const kx = 1575, ky = yOf(3.5), a = fade(t, 4.3, 4.9), p = easeOut(seg(t, 4.4, 5.6));
  LINES.forEach((L, i) => { const x0 = X.full + 26, y0 = yOf(i), x1 = kx - 250, y1 = ky + (i - 3.5) * 16; dashed(g, x0, y0, lerp(x0, x1, p), lerp(y0, y1, p), { color: colOf(L.k), width: 4, a: a * 0.7, dash: [3, 15] }); });
  knot(g, kx, ky, 0.95, { a });
  g.dot(110, 846, 10, { color: C.fg, alpha: fade(t, 2.6, 3.1) }); g.text('won', 130, 847, { size: 28, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 2.6, 3.1) });
  g.circle(222, 846, 9, { color: C.amber, width: 4, glow: 0, alpha: fade(t, 3.2, 3.7) }); g.text('claimed, under human review', 242, 847, { size: 28, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 3.2, 3.7) });
  g.circle(700, 846, 9, { color: C.muted, width: 4, glow: 0, alpha: fade(t, 3.2, 3.7) }); g.text('not yet', 720, 847, { size: 28, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 3.2, 3.7) });
}

// b2, b3: three name cards from one poll (F7.9). Photos wait until each license can be read; until then, name cards.
const CARDS = [
  { k: 'williams', who: 'Richard Lipton', ini: 'RL', q: 'seems to me to be the best chance', at: 3.6, on: 4.5 },
  { k: 'direct', who: 'Timothy Gowers', ini: 'TG', q: 'is still the best way to go', at: 5.8, on: 6.7 },
  { k: 'gct', who: 'Ketan Mulmuley', ini: 'KM', q: 'The technique will be Geometric complexity theory (GCT).', note: 'co-founder of GCT', at: 8.4, on: 9.6 },
];
function cards(g, { a = () => 1, on = () => 1, odds = 0 }) {
  g.text('ONE POLL, 2012: THE BEST ROAD TO AN ANSWER?', W / 2, 190, { size: 58, font: 'title', weight: 700, color: C.amber, alpha: a(-1), spacing: 2 });
  CARDS.forEach((c, i) => {
    const x = 96 + i * 588, w = 552, y = 256, al = a(i), o = on(i), col = colOf(c.k);
    roundRect(g, x, y, w, 478, 16, { fill: '#111815', stroke: o > 0.5 ? col : C.rule, width: 4, a: al });
    g.circle(x + 92, y + 98, 56, { color: C.fg, width: 4, glow: 0, alpha: al, fill: C.bg }); g.text(c.ini, x + 92, y + 102, { size: 54, font: 'title', weight: 700, color: C.fg, alpha: al });
    g.text(c.who, x + 168, y + (c.note ? 80 : 98), { size: 42, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: al }); if (c.note) g.text(c.note, x + 170, y + 126, { size: 28, font: 'sans', color: C.muted, align: 'left', alpha: al });
    roundRect(g, x + 32, y + 186, w - 64, 76, 10, { fill: col, a: al * o }); fitText(g, LINE[c.k].name, x + w / 2, y + 226, w - 100, { size: 42, font: 'sans', weight: 700, color: C.bg, alpha: al * o });
    wrap(g, `“${c.q}”`, w - 72, 42, 'sans', 400).forEach((r, j) => g.text(r, x + 36, y + 318 + j * 55, { size: 42, font: 'sans', color: C.fg, align: 'left', alpha: al * o }));
    if (odds > 0) { roundRect(g, x, y + 510, w, 80, 12, { stroke: C.amber, width: 3, dash: [12, 10], a: odds }); g.text('odds: none published', x + w / 2, y + 552, { size: 36, font: 'mono', weight: 700, color: C.amber, alpha: odds }); }
  });
}
function poll(g, s) { const t = s.lt; ground(g, { grid: 0.25 }); cards(g, { a: i => i < 0 ? fade(t, 0, 0.35) : Math.max(0.3 * fade(t, 0.3 + i * 0.12, 0.8 + i * 0.12), fade(t, CARDS[i].at - 0.15, CARDS[i].at + 0.25)), on: i => fade(t, CARDS[i].on, CARDS[i].on + 0.4) }); }
function odds(g, s) { const t = s.lt; ground(g, { grid: 0.25 }); cards(g, { odds: fade(t, 3.0, 3.5) }); }

function effort(g, s) {   // b4: the picks fill in, the bars grow; then Lipton's and Gowers' rows, then Mulmuley's
  const t = s.lt, hot = t < 3.5 ? [] : t < 7.4 ? ['williams'] : t < 10.5 ? ['direct'] : ['gct'];
  ground(g, { grid: 0.25 });
  table(g, { pick: fade(t, 0.2, 0.8), bars: fade(t, 1.0, 1.4), bar: i => seg(t, 1.2 + i * 0.1, 2.6 + i * 0.1), hot, dim: 0.5 });
  const a = fade(t, 12.2, 12.8); g.text(`${fmt(REST)} of ${fmt(ALL)} steps were on none of the eight`, 110, 847, { size: 32, font: 'sans', weight: 700, color: C.amber, align: 'left', alpha: a });
  g.text('effort, not closeness', 1824, 847, { size: 28, font: 'sans', color: C.muted, align: 'right', alpha: fade(t, 2.6, 3.2) });
}
export default { id: 'c1', shots: { b1: [far], b2: [poll], b3: [odds], b4: [effort] } };
