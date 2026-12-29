// The question: 48 county maps, one national one, and what "easy to find" means.
import { W, C, seg, easeOut, easeInOut, clamp, lerp, fade, ground, ST, M, CO, US, PAL, BLANK, EDGE, STUCK, NV, THREE, fit, mix, to, states, blank, counties, swatches, box, ring, tick, head, say, COLX, fmt } from './lib.js';

const POST = { '01': 'AL', '04': 'AZ', '05': 'AR', '06': 'CA', '08': 'CO', '09': 'CT', '10': 'DE', '12': 'FL', '13': 'GA', '16': 'ID', '17': 'IL', '18': 'IN', '19': 'IA', '20': 'KS', '21': 'KY', '22': 'LA', '23': 'ME', '24': 'MD', '25': 'MA', '26': 'MI', '27': 'MN', '28': 'MS', '29': 'MO', '30': 'MT', '31': 'NE', '32': 'NV', '33': 'NH', '34': 'NJ', '35': 'NM', '36': 'NY', '37': 'NC', '38': 'ND', '39': 'OH', '40': 'OK', '41': 'OR', '42': 'PA', '44': 'RI', '45': 'SC', '46': 'SD', '47': 'TN', '48': 'TX', '49': 'UT', '50': 'VT', '51': 'VA', '53': 'WA', '54': 'WV', '55': 'WI', '56': 'WY' };
const COLS = 12, CW = 144, CH = 172, GX = 96, GY = 122;
const cell = i => fit(ST[i].box, GX + (i % COLS) * CW + 13, GY + Math.floor(i / COLS) * CH, 118, 118), at = i => 0.15 + 3.0 * i / CO.length;
const YES = M.counties.yes, NO = M.counties.no;
// b1: every state's county map, in the order of the alphabet; seven come out right
function tried(g, s) {
  const t = s.lt, hi = fade(t, 4.0, 4.6);
  ground(g, { grid: 0.2 });
  CO.forEach((m, i) => {
    const a = m.ok ? 1 : lerp(1, 0.62, hi), x = GX + (i % COLS) * CW, y = GY + Math.floor(i / COLS) * CH;
    if (m.ok) box(g, x + 3, y - 10, CW - 6, CH - 6, 10, { stroke: C.fg, width: 4, a: hi, fill: 'rgba(238,241,239,0.07)' });
    counties(g, m, cell(i), { solved: fade(t, at(i), at(i) + 0.35), a: a * fade(t, at(i) - 0.5, at(i) - 0.1), w: 1 });
    g.text(POST[m.id], x + CW / 2, y + 141, { size: 28, font: 'mono', weight: 700, color: m.ok && hi > 0.5 ? C.fg : C.muted, alpha: a * fade(t, at(i) - 0.5, at(i) - 0.1) });
  });
  const y = 850, k = fade(t, 0.2, 0.7);
  swatches(g, 110, y, 3, { s: 30, gap: 8, a: k }); say(g, `three colors are enough: ${YES} of ${CO.length} maps`, 230, y + 2, { size: 32, color: C.fg, alpha: k });
  box(g, 870, y - 15, 30, 30, 4, { fill: C.amber, a: k }); say(g, `one county is stuck, like Nevada: ${NO} maps`, 916, y + 2, { size: 32, color: C.fg, alpha: k });
}
// b2: the 48 maps fly home and make one map of every county; then what nobody has
const V = fit(US, 96, 118, 1262, 756);
function anySize(g, s) {
  const t = s.lt;
  ground(g, { grid: 0.2 });
  CO.forEach((m, i) => { const d = 0.1 + 0.9 * (i / CO.length), p = easeInOut(seg(t, d, d + 1.3)); counties(g, m, mix(cell(i), V, p), { w: lerp(1, 0.9, p), a: m.ok ? 1 : lerp(0.62, 1, p) }); });
  states(g, V, () => ({ fill: 'rgba(0,0,0,0)', edge: C.fg, w: 1.6 }), { a: 0.75 * fade(t, 2.3, 2.7) });
  g.text(fmt(M.counties.total), COLX, 236, { size: 150, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: fade(t, 2.2, 2.6) });
  say(g, 'counties. Or a map', COLX, 336, { alpha: fade(t, 2.2, 2.6), color: C.fg, size: 38 }); say(g, 'of any size at all.', COLX, 384, { alpha: fade(t, 2.8, 3.2), color: C.fg, size: 38 });
  const r = (y, col, a, l1, l2) => { ring(g, COLX + 20, y, 19, col, a); say(g, l1, COLX + 62, y - 20, { size: 34, color: C.fg, weight: 700, alpha: a }); say(g, l2, COLX + 62, y + 26, { size: 34, alpha: a }); };
  r(536, C.eq, fade(t, 4.4, 4.8), 'A fast method', 'not found'); r(676, C.neq, fade(t, 5.8, 6.2), 'Proof there is none', 'not found');
}
// b3: the question itself, on one map that three colors can do: Nevada's own 17 counties
const HOME = CO.find(m => m.name === 'Nevada'), hb = HOME.st.box;
function question(g, s) {
  const t = s.lt, y0 = 288, L = fit(hb, 330, y0, 420, 410), R = fit(hb, 1170, y0, 420, 410);
  ground(g, { grid: 0.25 });
  g.text('P VS NP', W / 2, 190, { size: 150, font: 'title', weight: 700, color: C.amber, alpha: fade(t, 0, 0.35), spacing: 4 });
  counties(g, HOME, L, { solved: fade(t, 1.3, 1.9), a: fade(t, 0.3, 0.8), w: 2.5 }); counties(g, HOME, R, { solved: 0, a: fade(t, 0.3, 0.8), w: 2.5 });
  g.text('EASY TO CHECK', 540, 762, { size: 76, font: 'title', weight: 700, color: C.fg, alpha: fade(t, 1.8, 2.2) }); g.text('EASY TO FIND?', 1380, 762, { size: 76, font: 'title', weight: 700, color: C.fg, alpha: fade(t, 3.7, 4.1) });
  tick(g, 824, 490, 84, { color: C.fg, w: 14, p: easeOut(seg(t, 2.3, 2.8)) });
  const [x, y] = to(R, HOME.st.cx, HOME.st.cy); g.text('?', x, y + 6, { size: 230, font: 'title', weight: 700, color: C.amber, alpha: fade(t, 4.0, 4.4) });
  say(g, '$1,000,000 for a proof either way. Clay Mathematics Institute, since 2000.', W / 2, 860, { size: 40, align: 'center', color: C.fg, alpha: fade(t, 6.0, 6.5) });
}
// b4: twelve of Karp's 21, each of which can be turned into a map to color, and back
const LEFT = ['Job scheduling', 'Set packing', 'Knapsack', 'Round trips', 'Max cut', 'Set covering'], RIGHT = ['Satisfiability', 'Clique', '3-D matching', 'Steiner trees', 'Partition', 'Integer programming'];
function standsIn(g, s) {
  const t = s.lt, v = fit(US, 640, 300, 640, 420), back = seg(t, 5.0, 6.4), yOf = k => 262 + k * 104;
  ground(g, { grid: 0.25 });
  [...LEFT, ...RIGHT].forEach((n, k) => {
    const left = k < 6, y = yOf(k % 6), a = fade(t, 0.9 + (k % 6) * 0.28 + (left ? 0 : 0.14), 1.2 + (k % 6) * 0.28 + (left ? 0 : 0.14)), x0 = left ? 520 : 1388, x1 = left ? 640 : 1280, y1 = 510 + (y - 510) * 0.42, p = easeOut(a);
    g.text(n, left ? 500 : 1408, y + 2, { size: 40, font: 'sans', weight: 700, color: C.fg, align: left ? 'right' : 'left', alpha: a });
    g.line(x0, y, lerp(x0, x1, p), lerp(y, y1, p), { color: C.muted, width: 4, glow: 0, alpha: 0.8 * a });
    if (back > 0) { g.line(x1, y1, lerp(x1, x0, easeOut(back)), lerp(y1, y, easeOut(back)), { color: C.eq, width: 7, glow: 0 }); }
  });
  states(g, v, () => ({ fill: back > 0 ? C.eqZone : BLANK, edge: back > 0 ? '#2c5f94' : '#7c8b84', w: 2.5 }));
  g.text('?', W / 2, 520, { size: 200, font: 'title', weight: 700, color: C.amber, alpha: 1 - fade(t, 4.8, 5.1) });
  g.text('FAST', W / 2, 520, { size: 170, font: 'title', weight: 700, color: C.fg, alpha: fade(t, 4.9, 5.2), spacing: 3 });
  head(g, 'ONE PUZZLE STANDS IN FOR THEM ALL', W / 2, 176, 72, { align: 'center', alpha: fade(t, 0.2, 0.6) });
  say(g, 'Twelve of the 21 problems on Richard Karp\'s list of 1972. Each can be turned into a map to color.', W / 2, 846, { size: 32, align: 'center', alpha: fade(t, 1.4, 1.9) });
}
export default { id: 'c1', shots: { b1: [tried], b2: [anySize], b3: [question], b4: [standsIn] } };
