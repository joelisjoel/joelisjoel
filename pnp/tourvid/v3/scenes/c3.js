// THE GRAVEYARD: Woeginger's list of failed proofs (116, both directions, to 2016); the travelling-salesman-as-a-small-
// linear-program route, ruled out in 2012; then Equal in OpenGoat's record: 72 lines, the few that aim at all of NP,
// the biggest line stopping short, and how often its steps were shown false (effort and style, not evidence).
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, backOut, clamp, lerp } from '../../src/ease.js';
import { ground, TD, fmt, TITLES, MAP_DAY } from '../../src/series.js';
import { fin, box, tomb, cross, net } from './lib.js';
import { US, fit, to, states } from '../../v7/scenes/lib.js';

// ---- d0: Woeginger's list ------------------------------------------------------------------------------------------
const WOEGINGER = { claims: 116, stopped: 2016 };   // F2.14
const ROWS = 4, PER = Math.ceil(WOEGINGER.claims / ROWS);
function graveyard(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt, t0 = 1.9, dt = 5.0 / WOEGINGER.claims;   // the last stone lands on "116"
  let shown = 0;
  for (let i = 0; i < WOEGINGER.claims; i++) {
    const r = Math.floor(i / PER), c = i % PER, sc = 0.78 + 0.22 * r / (ROWS - 1);
    const base = 486 + r * 110, sp = 56 * sc, x = W / 2 + (c - (PER - 1) / 2) * sp;
    g.line(x - 24 * sc, base, x + 24 * sc, base, { color: C.muted, width: 4, glow: 0, alpha: 0.75 });   // the empty plots, there from the first frame
    const a = fin(t, t0 + i * dt, 0.25);
    if (a > 0) shown++;
    const rise = easeOut(seg(t, t0 + i * dt, t0 + i * dt + 0.25));
    tomb(g, x, base, 44 * sc, 68 * sc * rise, { alpha: a, stroke: C.muted });
  }
  g.text('GERHARD WOEGINGER’S LIST', 120, 182, { size: 64, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: fin(t, 2.1) });
  g.text(`kept until ${WOEGINGER.stopped}`, 120, 244, { size: 34, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: fin(t, 4.7) });
  const bd = fin(t, 8.0);
  const w1 = g.text('both directions:', 120, 302, { size: 32, font: 'mono', color: C.muted, align: 'left', alpha: bd });
  const w2 = g.text('P = NP', 120 + w1 + 20, 302, { size: 32, font: 'mono', weight: 700, color: C.eq, align: 'left', alpha: bd });
  g.text('and  P ≠ NP', 120 + w1 + 20 + w2 + 14, 302, { size: 32, font: 'mono', weight: 700, color: C.neq, align: 'left', alpha: bd });
  const n = Math.min(WOEGINGER.claims, Math.round(clamp((t - t0) / (WOEGINGER.claims * dt)) * WOEGINGER.claims));
  g.text(String(n), W - 120, 214, { size: 150, font: 'title', weight: 700, color: n === WOEGINGER.claims ? C.fg : C.muted, align: 'right', alpha: 0.5 + 0.5 * fin(t, 0.4) });
  g.text('claimed proofs', W - 120, 312, { size: 34, font: 'sans', color: C.muted, align: 'right' });
}

// ---- d1: the travelling salesman as a small linear program, ruled out (F3.16: no polynomial-size linear program
// describes the travelling-salesman polytope; Fiorini, Massar, Pokutta, Tiwary, de Wolf, STOC 2012) ---------------------
// Twelve US cities and the shortest loop through all of them, worked out exactly (_gen/cities.py); the map is the two-minute video's.
const TSP = await (await fetch('../data/cities.json', { cache: 'no-store' })).json(), MAPV = fit(US, 110, 330, 780, 450);
const CITIES = TSP.tour.map(i => to(MAPV, ...TSP.cities[i].at));   // in the loop's order
const LP_ROWS = ['x + y + z = 2', 'x + u + v = 2', 'y + u + w ≤ 2', '0 ≤ x, y, z … ≤ 1'];
function salesman(g, s) {
  ground(g);
  const t = s.lt;
  g.text('TRAVELING SALESMAN', 520, 260, { size: 52, font: 'title', weight: 700, color: C.fg, alpha: fin(t, 1.5), spacing: 2 });
  states(g, MAPV, () => ({ fill: '#121a17' }), { a: fin(t, 0, 0.35), edge: '#26332d', w: 1.5 });
  const roads = 0.35 * fin(t, 0, 0.35) * (1 - 0.6 * seg(t, 1.8, 3.1));   // every road the tour could take
  CITIES.forEach(([a, b], i) => CITIES.slice(i + 1).forEach(([x, y]) => g.line(a, b, x, y, { color: C.muted, width: 2, glow: 0, alpha: roads })));
  g.path(CITIES, { color: C.eq, width: 4, glow: 0, closed: true, progress: seg(t, 1.8, 3.1) });
  CITIES.forEach(([x, y], i) => g.dot(x, y, 12, { color: C.fg, glow: 0, alpha: fin(t, i * 0.05, 0.25) }));
  g.text(`the shortest of ${fmt(TSP.loops)} loops through ${CITIES.length} cities`, 520, 820, { size: 30, font: 'sans', color: C.muted, alpha: fin(t, 2.4) });
  const ar = easeOut(seg(t, 3.2, 3.6));
  g.line(880, 560, 880 + 120 * ar, 560, { color: C.muted, width: 4, glow: 0, alpha: ar });
  if (ar > 0.9) g.path([[984, 544], [1002, 560], [984, 576]], { color: C.muted, width: 4, glow: 0 });
  g.text('AS A SMALL LINEAR PROGRAM', 1400, 260, { size: 52, font: 'title', weight: 700, color: C.fg, alpha: fin(t, 3.4), spacing: 2 });
  box(g, 1080, 380, 640, 360, { fill: C.field, stroke: C.rule, width: 2, r: 12, alpha: fin(t, 3.5) });
  LP_ROWS.forEach((r, i) => g.text(r, 1130, 450 + i * 74, { size: 38, font: 'mono', weight: 700, color: C.fg, align: 'left', alpha: fin(t, 3.6 + i * 0.15, 0.3) }));
  g.text('many claimed proofs of P = NP', 1400, 820, { size: 30, font: 'sans', color: C.muted, alpha: fin(t, 3.9) });
}
function ruledOut(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt, cx = W / 2, base = 850, w = 760, h = 620 * easeOut(seg(t, 5.0, 5.7));
  // the ground line
  g.line(260, base, W - 260, base, { color: C.rule, width: 3, glow: 0 });
  tomb(g, cx, base, w, h, { fill: '#111614', stroke: C.muted, width: 4 });
  const a = fin(t, 5.5);
  g.text('THE TRAVELING SALESMAN', cx, 400, { size: 48, font: 'title', weight: 700, color: C.fg, alpha: a, spacing: 2 });
  g.text('AS A SMALL', cx, 462, { size: 48, font: 'title', weight: 700, color: C.fg, alpha: a, spacing: 2 });
  g.text('LINEAR PROGRAM', cx, 524, { size: 48, font: 'title', weight: 700, color: C.fg, alpha: a, spacing: 2 });
  g.line(cx - 200, 580, cx + 200, 580, { color: C.rule, width: 3, glow: 0, alpha: a });
  g.text('proved impossible · 2012', cx, 634, { size: 38, font: 'mono', weight: 700, color: C.neq, alpha: fin(t, 7.5) });
  g.text('Fiorini · Massar · Pokutta', cx, 710, { size: 30, font: 'mono', color: C.muted, alpha: fin(t, 6.0) });
  g.text('Tiwary · de Wolf', cx, 752, { size: 30, font: 'mono', color: C.muted, alpha: fin(t, 6.0) });
}

// ---- d2–d3: Equal in OpenGoat's record, as a river of checked steps ------------------------------------------------
// tour.json: lines_total; the lines it carries (the largest by checked steps), each with `reach` (this tour's reading of
// the line's own statement) and step counts. Band thickness = proved steps. Every number below is computed here.
const E = TD.sides.eq, N = TD.sides.ne;
const tot = l => Object.values(l.counts).reduce((a, b) => a + b, 0);
const BIG = E.lines.slice().sort((a, b) => tot(b) - tot(a))[0];
const GROUPS = [
  { r: 'all', end: 1730, label: 'aims at all of NP' },
  { r: 'short', end: 1250, label: 'would stop short of P = NP' },
  { r: 'special', end: 990, label: 'special cases only' },
  { r: 'walls', end: 730, label: 'maps a wall or builds a tool' },
].map(G => ({ ...G, lines: E.lines.filter(l => (l.reach || 'walls') === G.r).sort((a, b) => (b.counts.proved || 0) - (a.counts.proved || 0)) }))
  .filter(G => G.lines.length);
const ALL = GROUPS.find(G => G.r === 'all') || { lines: [] };
const ALL_PROVED = ALL.lines.reduce((a, l) => a + (l.counts.proved || 0), 0);
const RX0 = 196, RY0 = 330, RY1 = 806, GAP_IN = 3, GAP_G = 22, GAP_ALL = 60;
const BANDS = (() => {
  const sum = E.lines.reduce((a, l) => a + (l.counts.proved || 0), 0);
  const nIn = GROUPS.reduce((a, G) => a + G.lines.length - 1, 0);
  const avail = RY1 - RY0 - nIn * GAP_IN - (GROUPS.length - 1) * GAP_G - (GAP_ALL - GAP_G);
  const k = avail / sum, out = [];
  let y = RY0;
  GROUPS.forEach((G, gi) => {
    G.y0 = y;
    G.lines.forEach((l, i) => { const h = Math.max(2, (l.counts.proved || 0) * k); out.push({ l, G, y, h }); y += h + GAP_IN; });
    y -= GAP_IN; G.y1 = y;
    y += G.r === 'all' ? GAP_ALL : GAP_G;
  });
  return out;
})();
const GOAL = 1764, FENCE = (GROUPS.find(G => G.r === 'short') || { end: 1250 }).end;

// The chart's own heading: what the bands are.
function riverHead(g, a) {
  g.text('EQUAL’S LINES, BY HOW FAR THEY WOULD REACH', W / 2, 150, { size: 36, font: 'mono', weight: 700, color: C.amber, alpha: a, spacing: 2 });
  g.text(`thickness: checked steps, by ${MAP_DAY}`, W / 2, 202, { size: 28, font: 'mono', color: C.muted, alpha: a });
}
// focus: 'all' or 'big' or null; grow 0..1; t for label timing
function river(g, s, { grow = 1, focus = null, labels = 1, allLabel = 0, bigLabel = 0, gap = 0, shortOff = 0 } = {}) {
  const dimOf = b => focus === 'all' ? (b.G.r === 'all' ? 1 : 0.28) : focus === 'big' ? (b.l === BIG ? 1 : 0.22) : 1;
  // Equal's end zone and the goal
  box(g, 140, RY0 - 20, 44, RY1 - RY0 + 40, { fill: C.eqZone, stroke: C.eq, width: 2, r: 6 });
  g.text('EQUAL', 162, RY0 - 46, { size: 36, font: 'title', weight: 700, color: C.eq, spacing: 2 });
  const ga = clamp(grow * 1.5);
  g.with(c => { c.globalAlpha = ga; c.strokeStyle = C.eq; c.lineWidth = 4; c.setLineDash([14, 10]); c.beginPath(); c.moveTo(GOAL, RY0 - 20); c.lineTo(GOAL, RY1 + 20); c.stroke(); });
  g.text('P = NP', GOAL, RY0 - 46, { size: 44, font: 'title', weight: 700, color: C.eq, alpha: ga, spacing: 2 });
  for (const b of BANDS) {
    const end = b.G.end, x1 = lerp(RX0, end, easeOut(clamp(grow * 1.25 - (b.G.r === 'all' ? 0.25 : 0))));
    const d = dimOf(b);
    if (b.G.r === 'all') {
      const xs = Math.min(x1, FENCE);
      box(g, RX0, b.y, xs - RX0, b.h, { fill: C.eq, r: Math.min(3, b.h / 2), alpha: 0.85 * d });
      if (x1 > FENCE) box(g, FENCE, b.y, x1 - FENCE, b.h, { fill: C.eq, r: Math.min(3, b.h / 2), alpha: 0.32 * d });
    } else box(g, RX0, b.y, x1 - RX0, b.h, { fill: C.eq, r: Math.min(3, b.h / 2), alpha: 0.85 * d });
  }
  // group ends: fences, and arrowheads for the lines that aim at all of NP
  for (const G of GROUPS) {
    const done = seg(grow, 0.75, 1);
    if (done <= 0) continue;
    const d = focus === 'all' ? (G.r === 'all' ? 1 : 0.3) : focus === 'big' ? (G.r === 'short' ? 1 : 0.3) : 1;
    if (G.r === 'all') {
      g.path([[G.end + 4, G.y0 - 14], [G.end + 26, (G.y0 + G.y1) / 2], [G.end + 4, G.y1 + 14]], { color: C.eq, width: 4, glow: 0, alpha: done * d });
    } else {
      const hot = G.r === 'short' ? gap : 0;
      g.line(G.end + 8, G.y0 - 16, G.end + 8, G.y1 + 16, { color: hot ? C.amber : C.muted, width: 6, glow: 0, alpha: done * d });
    }
    const la = done * labels * d;
    if (G.r === 'all') continue;
    const ly = (G.y0 + G.y1) / 2;
    if (G.r === 'short') { g.text(G.label, G.end + 30, ly + 2, { size: 30, font: 'mono', weight: 700, color: C.fg, align: 'left', alpha: la * (1 - shortOff) }); continue; }
    g.text(G.label, G.end + 28, ly + 2, { size: 28, font: 'mono', color: C.muted, align: 'left', alpha: la });
  }
  // the lines that aim at all of NP: label in the gap below them
  const ly = ALL.y1 + GAP_ALL / 2 + 2;
  const w = g.text(ALL.label || '', RX0 + 10, ly, { size: 32, font: 'mono', weight: 700, color: C.eq, align: 'left', alpha: allLabel });
  g.text(`· ${ALL.lines.length} lines · ${fmt(ALL_PROVED)} checked`, RX0 + 10 + w + 18, ly, { size: 32, font: 'mono', weight: 700, color: C.fg, align: 'left', alpha: allLabel * clamp(allLabel * 2 - 1) });
  // the biggest line, named inside its band
  const bb = BANDS.find(b => b.l === BIG);
  if (bb && bigLabel > 0) {
    g.text(BIG.name, RX0 + 36, bb.y + bb.h / 2 - 30, { size: 44, font: 'sans', weight: 700, color: C.bg, align: 'left', alpha: bigLabel });
    g.text(`${fmt(BIG.counts.proved || 0)} checked`, RX0 + 36, bb.y + bb.h / 2 + 34, { size: 46, font: 'mono', weight: 700, color: C.bg, align: 'left', alpha: clamp(bigLabel * 2 - 1) });
  }
  // even total success there stops short of P = NP: the gap between the fence and the goal
  if (bb && gap > 0) {
    const y = bb.y + bb.h / 2 + 36;
    g.line(FENCE + 24, y, lerp(FENCE + 24, GOAL - 20, easeOut(gap)), y, { color: C.amber, width: 4, glow: 0 });
    if (gap > 0.95) { g.path([[GOAL - 36, y - 12], [GOAL - 20, y], [GOAL - 36, y + 12]], { color: C.amber, width: 4, glow: 0 }); g.path([[FENCE + 40, y - 12], [FENCE + 24, y], [FENCE + 40, y + 12]], { color: C.amber, width: 4, glow: 0 }); }
    const ta = seg(gap, 0.3, 0.8);
    g.text('even total success', (FENCE + GOAL) / 2, bb.y + bb.h / 2 - 56, { size: 32, font: 'sans', weight: 700, color: C.amber, alpha: ta });
    g.text('stops short of P = NP', (FENCE + GOAL) / 2, bb.y + bb.h / 2 - 14, { size: 32, font: 'sans', weight: 700, color: C.amber, alpha: ta });
  }
}

const TICK0 = 520, TICKS = 17.5, TICKY = 214;
function record(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt;
  g.text('IN OPENGOAT’S RECORD', W / 2, 140, { size: 34, font: 'mono', weight: 700, color: C.amber, alpha: fin(t, 0.1) * (1 - fin(t, 3.4)), spacing: 4 });
  // every Equal line, one mark each; the ones the record carries stay lit
  const shownN = E.lines.length, fade = 1 - fin(t, 4.4, 0.6);
  const tw = fin(t, 1.3);
  g.text(`${E.lines_total} LINES`, TICK0 - 40, TICKY, { size: 56, font: 'title', weight: 700, color: C.eq, align: 'right', alpha: tw * fade, spacing: 2 });
  for (let i = 0; i < E.lines_total; i++) {
    const a = fin(t, 1.4 + i * 0.02, 0.2) * fade, lit = i < shownN ? 1 : 1 - 0.75 * fin(t, 3.4, 0.3);
    box(g, TICK0 + i * TICKS, TICKY - 22, 7, 44, { fill: C.eq, r: 2, alpha: a * lit });
  }
  g.text(`the ${shownN} largest, by ${MAP_DAY}:`, TICK0, TICKY + 52, { size: 28, font: 'mono', color: C.muted, align: 'left', alpha: fin(t, 3.4) * fade });
  riverHead(g, fin(t, 5.0, 0.5));
  river(g, s, { grow: seg(t, 3.6, 5.0), focus: t > 4.8 ? 'all' : null, allLabel: fin(t, 4.9, 0.4) * 0.5 + fin(t, 6.5, 0.4) * 0.5 });  // re-keyed Dec 25 to the re-voiced line (pauses 2.96–3.40, 6.08–6.26)
}
function biggest(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt;
  riverHead(g, 1);
  river(g, s, { grow: 1, focus: 'big', bigLabel: fin(t, 0.3, 0.4) * 0.5 + fin(t, 3.3, 0.4) * 0.5, gap: easeOut(seg(t, 7.6, 8.6)), shortOff: fin(t, 7.3, 0.3) });   // re-keyed Dec 25: "would stop short of P equals NP" ~7.8–9.65 (speech ends 10.45)
}

// ---- d4: steps shown false, per side: Equal's 6.2 times Not equal's (tour.json counts.refuted). Most are small checks
// inside larger lines; the gap fits the two styles and says nothing about which side is right (C7, C10). ---------------
const ER = E.counts.refuted || 0, NR = N.counts.refuted || 0, PER_MARK = 10;
const RATIO = (ER / Math.max(1, NR)).toFixed(1);
function marksCol(g, n, cx, base, t0, t, color) {
  const cols = 10, sp = 36, x0 = cx - (cols - 1) * sp / 2;
  let top = base;
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / cols), c = i % cols, a = i < cols ? 1 : fin(t, t0 + (i - cols) * 0.016, 0.15);   // the first row is there from the first frame
    const y = base - r * sp;
    top = Math.min(top, y);
    if (a > 0) cross(g, x0 + c * sp, y, 11, { color, width: 4, alpha: a });
  }
  return top;
}
function refuted(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt, base = 760;
  const nE = Math.round(ER / PER_MARK), nN = Math.round(NR / PER_MARK);
  const topE = marksCol(g, nE, 470, base, 0.3, t, C.refuted);
  const topN = marksCol(g, nN, 970, base, 0.3, t, C.refuted);
  g.line(250, base + 30, 1190, base + 30, { color: C.rule, width: 3, glow: 0 });
  g.text('EQUAL', 470, base + 80, { size: 48, font: 'title', weight: 700, color: C.eq, spacing: 2 });
  g.text('NOT EQUAL', 970, base + 80, { size: 48, font: 'title', weight: 700, color: C.neq, spacing: 2 });
  g.text(fmt(ER), 470, topE - 56, { size: 52, font: 'mono', weight: 700, color: C.fg, alpha: fin(t, 2.2) });
  g.text(fmt(NR), 970, topN - 56, { size: 52, font: 'mono', weight: 700, color: C.fg, alpha: fin(t, 0.8) });
  g.text(`× = ${PER_MARK} steps shown false, by ${MAP_DAY}`, 720, 180, { size: 30, font: 'mono', color: C.muted });
  const X = 1290;
  g.text(`${RATIO}×`, X, 360, { size: 150, font: 'title', weight: 700, color: C.amber, align: 'left', alpha: fin(t, 1.9) });
  g.text('as often, on Equal’s side', X, 456, { size: 34, font: 'sans', color: C.fg, align: 'left', alpha: fin(t, 2.2) });
  g.text('most are small checks', X, 580, { size: 36, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: fin(t, 4.0) });
  g.text('says nothing about', X, 650, { size: 36, font: 'sans', weight: 700, color: C.amber, align: 'left', alpha: fin(t, 5.3) });
  g.text('who is right', X, 696, { size: 36, font: 'sans', weight: 700, color: C.amber, align: 'left', alpha: fin(t, 5.3) });
  g.text('next:', X, 790, { size: 30, font: 'mono', color: C.muted, align: 'left', alpha: fin(t, 8.6) });
  g.text(TITLES[4], X, 834, { size: 32, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: fin(t, 8.6) });
}

export default {
  id: 'c3',
  shots: {
    d0: [graveyard],
    d1: [{ draw: salesman, w: 5.0 }, { draw: ruledOut, w: 5.0 }],
    d2: [record],
    d3: [biggest],
    d4: [refuted],
  },
};
