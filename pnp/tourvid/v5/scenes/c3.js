// Chapter 3, "Where the fleet works": the glance bars from the tour (tour.json champions): each line's proved steps
// (solid) then open ones (hatched), first in the video's order 1-8, then reordered by proved steps. Geometric
// complexity theory has no line of its own (champions.gct.lines === 0). Counts are effort, not closeness.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, lerp, clamp } from '../../src/ease.js';
import { ground, TD, fmt, RECORD_DAY } from '../../src/series.js';
import { LINES, colOf, fitText, hatchRect, fillRect, roundRect, dashed } from './lib.js';

const CH = TD.champions;
const proved = k => (CH[k] && CH[k].counts && CH[k].counts.proved) || 0;
const open = k => (CH[k] && CH[k].counts && CH[k].counts.open) || 0;
const hasLine = k => !!(CH[k] && CH[k].lines);
const KEYS = LINES.map(L => L.k);
const BY_PROVED = [...KEYS].sort((a, b) => proved(b) - proved(a));
const MAX = Math.max(1, ...KEYS.map(k => proved(k) + open(k)));
const RY = i => 300 + i * 70, X0 = 640, BW = 940, BH = 40;
const TOP3 = BY_PROVED.slice(0, 3);
const EMPTY = KEYS.filter(k => !hasLine(k));

// The whole chart. o: 0 = video order, 1 = ordered by proved steps; grow(i): bar growth 0..1 for the row in video
// order; hot: key to highlight; dim(k): alpha for a row.
function chart(g, { o = 0, grow = () => 1, hot = null, dim = () => 1, head = 1, names = () => 1 } = {}) {
  g.text('PROVED STEPS ON EACH LINE', 100, 182, { size: 54, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: head, spacing: 2 });
  g.text(`OpenGoat's record, as of ${RECORD_DAY}`, 100, 232, { size: 28, font: 'mono', color: C.muted, align: 'left', alpha: head });
  // legend
  fillRect(g, 1340, 168, 44, 26, C.fg, head * 0.9); g.text('proved', 1396, 182, { size: 28, font: 'mono', color: C.muted, align: 'left', alpha: head });
  hatchRect(g, 1560, 168, 44, 26, C.fg, head); g.text('open', 1616, 182, { size: 28, font: 'mono', color: C.muted, align: 'left', alpha: head });
  const e = easeInOut(clamp(o));
  KEYS.forEach((k, i) => {
    const L = LINES[i], col = colOf(k), y = lerp(RY(i), RY(BY_PROVED.indexOf(k)), e);
    const a = dim(k), na = names(i) * a, gr = easeOut(clamp(grow(i)));
    const isHot = hot === k;
    if (isHot) fillRect(g, 70, y - 32, 1780, 64, 'rgba(255,181,71,0.08)', a);
    g.text(String(L.n), 104, y + 3, { size: 40, font: 'title', weight: 700, color: col, alpha: na });
    fitText(g, L.name, 140, y + 2, X0 - 40 - 140, { size: 34, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: na });
    fillRect(g, X0, y - BH / 2, BW, BH, '#121916', na);
    if (!hasLine(k)) { g.text('none', X0 + 24, y + 2, { size: 30, font: 'mono', color: C.muted, align: 'left', alpha: na * clamp(gr * 2) }); return; }
    const wp = proved(k) / MAX * BW * gr, wo = open(k) / MAX * BW * gr;
    fillRect(g, X0, y - BH / 2, wp, BH, col, a);
    hatchRect(g, X0 + wp, y - BH / 2, wo, BH, col, a);
    if (gr > 0) g.text(fmt(proved(k) * gr), X0 + wp + wo + 22, y + 2, { size: isHot ? 40 : 34, font: 'mono', weight: 700, color: isHot ? C.amber : C.fg, align: 'left', alpha: a });
  });
}

// d1: the rows in the video's order; the bars grow on "by checked steps"
function grow(g, s) {
  ground(g);
  const t = s.lt;
  chart(g, { head: easeOut(seg(t, 1.6, 2.2)), names: i => easeOut(seg(t, 0.3 + i * 0.12, 0.7 + i * 0.12)), grow: i => seg(t, 2.8 + i * 0.12, 4.0 + i * 0.12) });
}

// d2: reorder by proved steps, then the top three, each on its words
function top(g, s) {
  ground(g);
  const t = s.lt;
  const hot = t < 0.2 ? null : t < 3.5 ? TOP3[0] : t < 6.6 ? TOP3[1] : t < 10.4 ? TOP3[2] : null;
  chart(g, { o: seg(t, 0, 1.2), hot });
}

// d3: the GCT row, empty: the line its co-founder expects to win (F5.5, F2.33) has no line of its own in the record
// (d3 wav: "the line its co-founder" from 1.75, "co-founder" ~2.2; "has no line of its own" 4.03-5.26)
function gct(g, s) {
  ground(g);
  const t = s.lt, k = EMPTY.includes('gct') ? 'gct' : EMPTY[0];
  const d = 1 - 0.7 * easeOut(seg(t, 0, 0.5));
  chart(g, { o: 1, dim: kk => kk === k ? 1 : d, hot: k });
  if (!k) return;
  const y = RY(BY_PROVED.indexOf(k));
  const oa = easeOut(seg(t, 0.2, 0.7));
  g.with(c => { c.globalAlpha = oa; c.fillStyle = C.bg; c.fillRect(X0 + 2, y - BH / 2 + 2, BW - 4, BH - 4); });
  roundRect(g, X0, y - BH / 2 - 6, BW, BH + 12, 8, { stroke: C.amber, width: 3, a: oa, dash: [12, 10] });
  g.text("co-founder's pick, 2012", X0 + 26, y + 2, { size: 30, font: 'mono', color: C.muted, align: 'left', alpha: easeOut(seg(t, 2.15, 2.75)) });
  g.text('NO LINE OF ITS OWN', X0 + BW - 26, y + 3, { size: 40, font: 'title', weight: 700, color: C.amber, align: 'right', alpha: easeOut(seg(t, 4.1, 4.6)), spacing: 2 });
}

// d4: effort, not closeness
function effort(g, s) {
  ground(g);
  const t = s.lt, d = 1 - 0.78 * easeOut(seg(t, 0, 0.5));
  chart(g, { o: 1, dim: () => d, head: d });
  const a1 = easeOut(seg(t, 0.8, 1.3)), a2 = easeOut(seg(t, 2.1, 2.6));
  g.with(c => { c.globalAlpha = 0.85 * Math.max(a1, a2); c.fillStyle = C.bg; c.fillRect(260, 380, 1400, 300); });
  g.text('EFFORT,', W / 2, 470, { size: 130, font: 'title', weight: 700, color: C.fg, alpha: a1, spacing: 4 });
  g.text('NOT CLOSENESS', W / 2, 600, { size: 130, font: 'title', weight: 700, color: C.amber, alpha: a2, spacing: 4 });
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
