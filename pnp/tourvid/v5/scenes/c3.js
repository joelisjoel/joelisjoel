// Chapter 3, "Where the fleet works": the eight champion lines on the tug of war field (Joel, Dec 26, item 10). Equal's
// two stand left of the rope, Not equal's six right, each in its own lane, in the video's numbering. One dot is one step:
// open steps stand at the rope, proved ones behind them (as on the tug of war itself), so a lane's length is effort.
// Geometric complexity theory has a place but no line of its own (champions.gct.lines === 0). Counts come from OpenGoat's
// map file, so they are as of the file's last change (TD.map.changed_at), and the rest of each side is counted below.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, lerp, clamp, rng } from '../../src/ease.js';
import { ground, TD, fmt } from '../../src/series.js';
import { LINES, LINE, colOf, zoneOf, sideOf, fitText, fillRect, roundRect } from './lib.js';

const CH = TD.champions;
const n = (k, c) => (CH[k] && CH[k].counts && CH[k].counts[c]) || 0;
const proved = k => n(k, 'proved'), open = k => n(k, 'open');
const hasLine = k => !!(CH[k] && CH[k].lines);
const MAP_DAY = new Date(TD.map.changed_at).toLocaleDateString('en-US', { timeZone: 'America/Los_Angeles', month: 'short', day: 'numeric' });
const KEYS = LINES.map(L => L.k), EQ = KEYS.filter(k => sideOf(k) === 'eq'), NE = KEYS.filter(k => sideOf(k) !== 'eq');
const TOP3 = [...KEYS].sort((a, b) => proved(b) - proved(a)).slice(0, 3);
const REST = { eq: TD.sides.eq.beyond_champions, ne: TD.sides.ne.beyond_champions };   // each step counted once

// the field
const Y0 = 278, LANE = 90, Y1 = Y0 + NE.length * LANE, MID = (Y0 + Y1) / 2, CX = W / 2, GAP = 96;
const STRIP = 44, PITCH = 2.8, ROWS = Math.floor(STRIP / PITCH);
const laneY = k => sideOf(k) === 'eq' ? MID + (EQ.indexOf(k) - EQ.length / 2) * LANE : Y0 + NE.indexOf(k) * LANE;   // the lane's top
const dirOf = k => sideOf(k) === 'eq' ? -1 : 1;
const lenOf = k => Math.ceil((proved(k) + open(k)) / ROWS) * PITCH;
const stripMid = k => laneY(k) + 40 + STRIP / 2;

// each lane's dots, drawn once: column by column out from the rope, open steps first
const LANES = Object.fromEntries(KEYS.filter(hasLine).map(k => {
  const w = Math.ceil(lenOf(k)) + 8, cv = document.createElement('canvas'), R = 2, r = rng(100 + LINE[k].n); cv.width = w * R; cv.height = (STRIP + 6) * R;
  const c = cv.getContext('2d'); c.scale(R, R);
  const no = open(k), N = no + proved(k);
  for (let i = 0; i < N; i++) {
    const col = Math.floor(i / ROWS), row = i % ROWS, x = 3 + (col + 0.5) * PITCH + (r() - 0.5) * 1.1, y = 3 + (row + 0.5) * PITCH + (r() - 0.5) * 1.1;
    c.globalAlpha = i < no ? 1 : 0.55 + 0.4 * r(); c.fillStyle = i < no ? '#fff' : colOf(k);
    c.beginPath(); c.arc(dirOf(k) > 0 ? x : w - x, y, i < no ? 1.5 : 1.3, 0, 7); c.fill();
  }
  return [k, { cv, w }];
}));

// o: grow(k) 0..1 lane reveal; hot: the lane spoken about; dim(k): alpha; head, names(k), ropeA
export function field(g, s, { grow = () => 1, hot = null, dim = () => 1, head = 1, names = () => 1, ropeA = 1, restA = 1, noLine = 0.75, zones = head } = {}) {
  const T = s.T;
  for (const [side, x] of [['eq', 60], ['ne', CX + GAP - 14]]) fillRect(g, x, Y0 - 12, CX - GAP + 14 - 60, Y1 - Y0 + 16, side === 'eq' ? zoneOf('fastalg') : zoneOf('williams'), 0.42 * zones);
  g.text('EQUAL', 96, 206, { size: 84, font: 'title', weight: 700, color: C.eq, align: 'left', alpha: head });
  g.text('NOT EQUAL', W - 96, 206, { size: 84, font: 'title', weight: 700, color: C.neq, align: 'right', alpha: head });
  g.text('CHAMPION LINES ON THE FIELD', CX, 158, { size: 50, font: 'title', weight: 700, color: C.fg, alpha: head, spacing: 2 });
  g.text(`one dot, one step, by ${MAP_DAY}`, CX, 206, { size: 28, font: 'mono', color: C.muted, alpha: head });
  // legend: open steps at the rope, proved behind
  g.with(c => { c.globalAlpha *= head; c.fillStyle = '#fff'; for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { c.beginPath(); c.arc(CX - 178 + i * 9, 241 + j * 9, 3, 0, 7); c.fill(); } c.fillStyle = C.muted; for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { c.beginPath(); c.arc(CX + 28 + i * 9, 241 + j * 9, 3, 0, 7); c.fill(); } });
  g.text('open', CX - 152, 247, { size: 28, font: 'mono', color: C.fg, align: 'left', alpha: head }); g.text('proved', CX + 54, 247, { size: 28, font: 'mono', color: C.muted, align: 'left', alpha: head });
  // the rope: a strand from the knot to each lane that has a line
  KEYS.forEach((k, i) => {
    if (!hasLine(k)) return;
    const a = ropeA * dim(k) * clamp(grow(k) * 4), d = dirOf(k), y = stripMid(k), x1 = CX + d * (GAP - 2), sway = 2.2 * Math.sin(T * 2.3 + i * 1.7), isHot = hot === k;
    if (a <= 0) return;
    g.with(c => { c.globalAlpha *= a; c.strokeStyle = isHot ? C.amber : colOf(k); c.lineWidth = isHot ? 6 : 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(CX, MID); c.bezierCurveTo(CX + d * 58, MID + sway, x1 - d * 46, y - sway, x1, y); c.stroke(); });
  });
  KEYS.forEach(k => {
    const L = LINE[k], d = dirOf(k), col = colOf(k), top = laneY(k), x0 = CX + d * GAP, a = dim(k), na = names(k) * a, gr = easeOut(clamp(grow(k))), isHot = hot === k;
    if (isHot) roundRect(g, d > 0 ? x0 - 12 : 68, top - 1, CX - GAP - 56, LANE - 4, 10, { fill: 'rgba(255,181,71,0.10)', stroke: C.amber, width: 3, a });
    // number, name, count: read outward from the rope
    const cnt = hasLine(k) ? fmt(proved(k) * gr) : '', num = String(L.n), nw = g.measure(L.name, { size: 32, font: 'sans', weight: 700 }), cw = g.measure(fmt(proved(k)), { size: 36, font: 'mono', weight: 700 }), ty = top + 23;
    const o = { align: 'left' }, X = d > 0 ? x0 + 4 : x0 - 4 - (34 + nw + 22 + cw);
    g.text(num, X, ty + 1, { ...o, size: 40, font: 'title', weight: 700, color: col, alpha: na });
    g.text(L.name, X + 34, ty, { ...o, size: 32, font: 'sans', weight: 700, color: C.fg, alpha: na });
    if (hasLine(k) && gr > 0) g.text(cnt, X + 34 + nw + 22, ty, { ...o, size: 36, font: 'mono', weight: 700, color: isHot ? C.amber : col, alpha: a });
    if (!hasLine(k) && noLine > 0) g.text('no line', X + 34 + nw + 22, ty, { ...o, size: 32, font: 'mono', color: C.muted, alpha: na * noLine });
    const ln = LANES[k]; if (!ln || gr <= 0) return;
    g.with(c => { c.globalAlpha *= a; c.beginPath(); const w = ln.w * gr; c.rect(d > 0 ? x0 : x0 - w, top + 36, w, STRIP + 8); c.clip(); c.drawImage(ln.cv, d > 0 ? x0 - 3 : x0 - ln.w + 3, top + 37, ln.w, STRIP + 6); });
  });
  // the knot
  if (ropeA > 0) { roundRect(g, CX - 74, MID - 27, 148, 54, 27, { fill: C.bg, stroke: C.amber, width: 4, a: ropeA }); g.text('P ?= NP', CX, MID + 2, { size: 34, font: 'title', weight: 700, color: C.fg, alpha: ropeA }); }
  // what the picture leaves out
  for (const [side, x, al] of [['eq', 96, 'left'], ['ne', W - 96, 'right']]) g.text(`not shown: ${REST[side].lines} more lines, ${fmt(REST[side].proved)} proved`, x, Y1 + 26, { size: 28, font: 'mono', color: C.muted, align: al, alpha: restA });
}

// d1: names take their places, then each lane fills out from the rope on "by checked steps"
function grow(g, s) {
  ground(g);
  const t = s.lt, i = k => LINE[k].n - 1;
  field(g, s, { head: easeOut(seg(t, 1.85, 2.3)), zones: easeOut(seg(t, 0, 0.4)), names: k => easeOut(seg(t, 0.3 + i(k) * 0.12, 0.7 + i(k) * 0.12)), ropeA: easeOut(seg(t, 1.6, 2.2)), grow: k => seg(t, 2.6 + i(k) * 0.12, 4.0 + i(k) * 0.12), restA: easeOut(seg(t, 4.4, 5.0)) });
}

// d2: the three with the most proved steps, each on its words
function top(g, s) {
  ground(g);
  const t = s.lt, hot = t < 0.2 ? null : t < 3.5 ? TOP3[0] : t < 6.6 ? TOP3[1] : t < 10.4 ? TOP3[2] : null;
  field(g, s, { hot, dim: k => !hot || k === hot ? 1 : 0.5 });
}

// d3: geometric complexity theory's place, empty: the line its co-founder expects to win (F5.5, F2.33) has no line of its
// own in the record (d3 wav: "the line its co-founder" from 1.75; "has no line of its own" 4.03-5.26)
function gct(g, s) {
  ground(g);
  const t = s.lt, k = KEYS.find(x => !hasLine(x)), d = 1 - 0.65 * easeOut(seg(t, 0, 0.5));
  field(g, s, { dim: kk => kk === k ? 1 : d, noLine: 0.75 * (1 - easeOut(seg(t, 3.8, 4.1))) });
  if (!k) return;
  const y = laneY(k) + 38, x = CX + GAP;
  roundRect(g, x, y, 750, STRIP + 4, 8, { stroke: C.amber, width: 3, a: easeOut(seg(t, 0.2, 0.7)), dash: [12, 10] });
  g.text("co-founder's pick", x + 22, y + STRIP / 2 + 3, { size: 28, font: 'mono', color: C.muted, align: 'left', alpha: easeOut(seg(t, 2.15, 2.75)) });
  g.text('NO LINE OF ITS OWN', x + 728, y + STRIP / 2 + 4, { size: 40, font: 'title', weight: 700, color: C.amber, align: 'right', alpha: easeOut(seg(t, 4.1, 4.6)), spacing: 2 });
}

// d4: effort, not closeness
function effort(g, s) {
  ground(g);
  const t = s.lt, d = 1 - 0.78 * easeOut(seg(t, 0, 0.5));
  field(g, s, { dim: () => d, head: d, ropeA: d, restA: d });
  const a1 = easeOut(seg(t, 0.8, 1.3)), a2 = easeOut(seg(t, 2.1, 2.6));
  g.with(c => { c.globalAlpha = 0.85 * Math.max(a1, a2); c.fillStyle = C.bg; c.fillRect(260, 400, 1400, 320); });
  g.text('EFFORT,', W / 2, 490, { size: 130, font: 'title', weight: 700, color: C.fg, alpha: a1, spacing: 4 });
  g.text('NOT CLOSENESS', W / 2, 620, { size: 130, font: 'title', weight: 700, color: C.amber, alpha: a2, spacing: 4 });
}

export default {
  id: 'c3',
  shots: {
    d1: [grow],
    d2: [top],
    d3: [gct],
    d4: [effort],
  },
};
