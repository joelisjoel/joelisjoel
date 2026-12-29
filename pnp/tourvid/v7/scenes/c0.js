// The puzzle: a real map, four colors, then three, and the state that stops them.
import { C, seg, easeOut, easeInOut, clamp, lerp, fade, ground, ST, M, PAL, BLANK, EDGE, STUCK, US, V_US, COLX, NV, FOUR, THREE, BORDERS, fit, mix, to, states, blank, borders, mark, swatches, box, head, say, west, three, idx, W, H } from './lib.js';

const WV = idx('West Virginia'), LEFT = M.states.leave;
// the title card, which is also the thumbnail: the most three colors can do, with the two states they can't reach
function title(g, s) {
  const t = s.t, p = easeInOut(clamp(t / s.dur)), out = seg(t, s.dur - 0.35, s.dur), v = fit(US, 690 - 14 * p, 132 - 10 * p, 1134 + 14 * p, 730 + 20 * p);
  ground(g, { grid: 0.25 });
  states(g, v, i => three(i));
  const q = 1 + 0.05 * Math.sin(t * 2.4);
  mark(g, v, NV.v, '?', 128 * q); mark(g, v, WV, '?', 52 * q);
  head(g, 'THREE', 96, 252, 188); head(g, 'COLORS.', 96, 420, 188);
  head(g, 'A MILLION', 96, 590, 140, { color: C.amber }); head(g, 'DOLLARS.', 96, 718, 140, { color: C.amber });
  g.text('P VS NP IN TWO MINUTES', 96, 842, { size: 36, font: 'mono', weight: 700, color: C.fg, align: 'left', spacing: 2 });
  if (out > 0) g.with(c => { c.globalAlpha = out; c.fillStyle = C.bg; c.fillRect(0, 0, W, H); });
}
const inPlay = (g, n, y, o) => swatches(g, COLX, y, n, o);
// a1: four colors, west to east
function four(g, s) {
  const t = s.lt, p = seg(t, 0.1, 2.9) * 1.12;
  ground(g, { grid: 0.25 });
  states(g, V_US, i => { const a = clamp((p - west[i]) / 0.12); return a > 0 ? { fill: PAL[FOUR[i]], a: 1 } : blank; });
  inPlay(g, 4, 270, { a: fade(t, 0, 0.3) });
  head(g, 'FOUR COLORS', COLX, 376, 84, { alpha: fade(t, 2.7, 3.1) });
  say(g, 'always enough,', COLX, 454, { alpha: fade(t, 3.3, 3.7), color: C.fg, size: 40 }); say(g, 'for any flat map', COLX, 506, { alpha: fade(t, 3.3, 3.7), color: C.fg, size: 40 });
  say(g, 'Proved in 1976 by', COLX, 610, { alpha: fade(t, 4.8, 5.2), size: 32 }); say(g, 'Kenneth Appel and', COLX, 654, { alpha: fade(t, 4.8, 5.2), size: 32 }); say(g, 'Wolfgang Haken', COLX, 698, { alpha: fade(t, 4.8, 5.2), size: 32 });
}
// a2: walk every shared border and look at both sides
function check(g, s) {
  const t = s.lt, n = BORDERS.length * easeInOut(seg(t, 0.9, 4.6)), k = Math.min(BORDERS.length, Math.floor(n + 0.001));
  ground(g, { grid: 0.25 });
  states(g, V_US, i => ({ fill: PAL[FOUR[i]] }));
  borders(g, V_US, n);
  inPlay(g, 4, 270);
  g.text(String(k), COLX, 430, { size: 210, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: fade(t, 0.7, 1.0) });
  say(g, `of ${BORDERS.length} shared borders`, COLX, 562, { alpha: fade(t, 0.7, 1.0), color: C.fg }); say(g, 'looked at', COLX, 608, { alpha: fade(t, 0.7, 1.0), color: C.fg });
  head(g, 'NO MATCHES', COLX, 712, 76, { alpha: fade(t, 4.7, 5.0) });
}
// a3: the fourth color goes; three reach 46 states and stop
function lose(g, s) {
  const t = s.lt, gone = 1 - easeInOut(seg(t, 0.2, 1.1)), p = seg(t, 1.3, 3.5) * 1.12, hit = seg(t, 3.5, 3.9);
  ground(g, { grid: 0.25 });
  states(g, V_US, i => {
    const a = clamp((p - west[i]) / 0.12);
    if (a > 0 && !LEFT.includes(i)) return { fill: PAL[THREE[i]] };
    if (a > 0) return { fill: STUCK, edge: C.amber, w: 3 + 3 * hit };
    if (FOUR[i] === 3) return gone > 0.02 ? { fill: PAL[3], a: gone } : blank;
    return { fill: PAL[FOUR[i]], a: 0.45 + 0.55 * gone };
  });
  const q = seg(t, 1.4, 3.7) * 1.12; for (const i of LEFT) mark(g, V_US, i, '?', i === NV.v ? 120 : 48, { a: clamp((q - west[i]) / 0.12) });
  inPlay(g, 4, 270, { off: 3, oa: gone });
  head(g, 'THREE COLORS', COLX, 376, 78, { alpha: fade(t, 1.0, 1.4) });
  g.text(String(M.states.best), COLX, 532, { size: 210, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: fade(t, 3.6, 4.0) });
  say(g, `of ${ST.length} states`, COLX, 662, { alpha: fade(t, 3.6, 4.0), color: C.fg }); say(g, 'is the most they reach', COLX, 708, { alpha: fade(t, 3.6, 4.0), color: C.fg });
}
// a4: Nevada, and every way to color the ring around it
const RING = NV.ring, box5 = RING.reduce((b, i) => { const s = ST[i].box; return [Math.min(b[0], s[0]), Math.min(b[1], s[1]), Math.max(b[2], s[2]), Math.max(b[3], s[3])]; }, [1e9, 1e9, -1e9, -1e9]);
const V_NV = fit(box5, 110, 122, 800, 748), NUDGE = { California: [16, 62], Idaho: [4, 66], Oregon: [0, 0], Utah: [6, 10], Arizona: [0, 0] };
const cells = NV.ways.map((_, k) => fit(box5, 1010 + (k % 3) * 276 + (k > 2 ? 138 : 0), 320 + Math.floor(k / 3) * 284, 236, 264));
function nevada(g, s) {
  const t = s.lt, z = easeInOut(seg(t, 0, 1.3)), v = mix(V_US, V_NV, z), out = 1 - seg(t, 0.1, 0.9), w0 = NV.ways.at(-1);
  // the coloring already on the map around Nevada, state by state; the rest of the map falls back
  ground(g, { grid: 0.25 });
  states(g, v, i => i === NV.v ? { fill: STUCK, edge: C.amber, w: 6 } : RING.includes(i) ? { fill: PAL[THREE[i]], edge: seg(t, 1.9 + RING.indexOf(i) * 0.24, 2.0 + RING.indexOf(i) * 0.24) > 0 ? '#ffffff' : C.bg, w: 5 } : out > 0.02 ? { fill: i === WV ? STUCK : PAL[THREE[i]] ?? STUCK, a: out } : null);
  states(g, v, i => i === NV.v ? { fill: STUCK, edge: C.amber, w: 7 } : null);
  const [nx, ny] = to(v, ST[NV.v].cx, ST[NV.v].cy), x3 = fade(t, 6.5, 6.9);
  g.text('Nevada', nx + 2, ny - 68, { size: 44, font: 'title', weight: 700, color: C.amber, alpha: fade(t, 1.3, 1.7) });
  g.text('?', nx, ny + lerp(8, 34, z), { size: lerp(120, 140, z), font: 'title', weight: 700, color: C.amber, alpha: 1 - x3 });
  if (x3 > 0) for (let i = 0; i < 3; i++) { const x = nx + (i - 1) * 50, y = ny + 12, k = seg(t, 6.6 + i * 0.35, 6.85 + i * 0.35); box(g, x - 19, y - 19, 38, 38, 5, { fill: PAL[i], a: x3 }); if (k > 0) g.line(x - 23, y + 30, x - 23 + 46 * k, y + 30 - 60 * k, { color: C.amber, width: 7, glow: 0 }); }
  RING.forEach((i, k) => { const [x, y] = to(v, ST[i].cx, ST[i].cy), [dx, dy] = NUDGE[ST[i].name]; g.text(ST[i].name, x + dx, y + dy, { size: ST[i].name === 'California' ? 36 : 44, font: 'title', weight: 700, color: THREE[i] === 1 ? '#14110a' : '#ffffff', alpha: fade(t, 1.9 + k * 0.24, 2.2 + k * 0.24) }); });
  const h = fade(t, 3.9, 4.3);
  head(g, 'EVERY WAY TO COLOR THE RING', 1010, 184, 72, { alpha: h });
  say(g, 'All five need all three colors. (Swapping two colors', 1010, 246, { size: 32, alpha: h }); say(g, 'on the whole ring isn\'t counted as a new way.)', 1010, 288, { size: 32, alpha: h });
  NV.ways.forEach((way, k) => { const a = fade(t, 4.3 + k * 0.36, 4.6 + k * 0.36); states(g, cells[k], i => i === NV.v ? { fill: STUCK, edge: C.amber, w: 4 } : RING.includes(i) ? { fill: PAL[way[RING.indexOf(i)]] } : null, { a, w: 2 }); });
}
export default { id: 'c0', shots: { t0: [title], a1: [four], a2: [check], a3: [lose], a4: [nevada] } };
