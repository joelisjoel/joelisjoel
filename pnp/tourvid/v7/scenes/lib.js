// Shared by the two-minute video (v7): the real maps and how they are drawn. Shapes are the Census Bureau's (data/US-ATLAS.md);
// who borders whom, every coloring and every "can't be done" comes from data/maps.json (_gen/map_data.mjs, checked by a
// second solver in _gen/map_check.py). Nothing here is random and nothing is typed in by hand.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, clamp, lerp } from '../../src/ease.js';
import { TD, TITLES, fmt, ground, wrap, para, day } from '../../src/series.js';
export { W, H, C, seg, easeOut, easeInOut, clamp, lerp, TD, TITLES, fmt, ground, wrap, para, day };
const get = async f => (await fetch('../data/' + f, { cache: 'no-store' })).json();
const T = await get('us-counties-albers-10m.json');
export const M = await get('maps.json'), TWO = await get('two.json');
export const fade = (t, a, b) => easeOut(seg(t, a, b));

// The puzzle's own colors: none of them is blue (Equal), red (Not equal) or amber (look here). They differ in lightness too.
export const PAL = ['#2fa58e', '#ecdcae', '#7b69dd', '#c65a9f'];
export const BLANK = '#161f1b', EDGE = '#46554e', STUCK = '#3b2b10';

// ---- shapes
const arcs = T.arcs.map(a => { let x = 0, y = 0; return a.map(([dx, dy]) => [(x += dx) * T.transform.scale[0] + T.transform.translate[0], (y += dy) * T.transform.scale[1] + T.transform.translate[1]]); });
const polys = g => g.type === 'Polygon' ? [g.arcs] : g.type === 'MultiPolygon' ? g.arcs : [];
const stitch = ids => { const out = []; for (const i of ids) { const a = i < 0 ? [...arcs[~i]].reverse() : arcs[i]; out.push(...(out.length ? a.slice(1) : a)); } return out; };
function shape(g) {
  const path = new Path2D(); let best = 0, cx = 0, cy = 0, x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const poly of polys(g)) poly.forEach((ids, r) => {
    const p = stitch(ids); let a = 0, sx = 0, sy = 0;
    p.forEach(([x, y], i) => { i ? path.lineTo(x, y) : path.moveTo(x, y); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); const q = p[(i + 1) % p.length], z = x * q[1] - q[0] * y; a += z; sx += (x + q[0]) * z; sy += (y + q[1]) * z; });
    path.closePath(); if (!r && Math.abs(a) > best) { best = Math.abs(a); cx = sx / (3 * a); cy = sy / (3 * a); }
  });
  return { path, cx, cy, box: [x0, y0, x1, y1] };
}
const byId = new Map(T.objects.states.geometries.map(g => [g.id, g]));
export const ST = M.states.ids.map((id, i) => ({ ...shape(byId.get(id)), id, name: M.states.names[i], geo: byId.get(id) }));
export const idx = n => M.states.names.indexOf(n);
const join = bs => bs.reduce((a, b) => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])]);
export const US = join(ST.map(s => s.box));
// each state's counties, with the solved coloring or the one county its ring of neighbors leaves without a color
const twoCol = (ring, k) => k === ring.length - 1 ? 2 : k % 2;   // an odd ring in three colors: two in turn, the third closes it
export const CO = M.counties.maps.map((m, i) => {
  const gs = T.objects.counties.geometries.filter(c => c.id.slice(0, 2) === m.id);
  return { ...m, st: ST[i], cs: gs.map((c, k) => ({ ...shape(c), col: m.ok ? +m.c[k] : m.ring.includes(c.id) ? twoCol(m.ring, m.ring.indexOf(c.id)) : -1, stuck: !m.ok && c.id === m.stuck })) };
});
// the 105 shared borders, west to east
const own = g => new Set(polys(g).flat(2).map(a => a < 0 ? ~a : a)), OWN = ST.map(s => own(s.geo));
export const BORDERS = M.states.nb.flatMap((r, a) => r.filter(b => b > a).map(b => {
  const path = new Path2D(); let sx = 0, n = 0;
  for (const i of OWN[a]) if (OWN[b].has(i)) arcs[i].forEach(([x, y], k) => { k ? path.lineTo(x, y) : path.moveTo(x, y); sx += x; n++; });
  return { a, b, path, x: sx / n };
})).sort((p, q) => p.x - q.x);
if (BORDERS.length !== M.states.borders) throw new Error('borders');

// ---- views: a point of the map (cx, cy) shown at (sx, sy), k screen pixels to the map's unit
export const fit = ([x0, y0, x1, y1], x, y, w, h) => ({ cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, sx: x + w / 2, sy: y + h / 2, k: Math.min(w / (x1 - x0), h / (y1 - y0)) });
export const mix = (a, b, p) => { const k = Math.exp(lerp(Math.log(a.k), Math.log(b.k), p)), q = a.k === b.k ? p : (k - a.k) / (b.k - a.k), u = lerp(p, q, 0.6); return { cx: lerp(a.cx, b.cx, u), cy: lerp(a.cy, b.cy, u), sx: lerp(a.sx, b.sx, p), sy: lerp(a.sy, b.sy, p), k }; };
export const to = (v, x, y) => [v.sx + (x - v.cx) * v.k, v.sy + (y - v.cy) * v.k];
const inView = (g, v, fn) => g.with(c => { c.translate(v.sx, v.sy); c.scale(v.k, v.k); c.translate(-v.cx, -v.cy); c.lineJoin = 'round'; fn(c); });

// ---- drawing. f(i) gives a state's look: { fill, a, edge, w }
export function states(g, v, f, { a = 1, edge = C.bg, w = 2.5 } = {}) {
  if (a <= 0) return;
  inView(g, v, c => {
    const late = [];
    ST.forEach((s, i) => { const o = f(i); if (!o) return; c.globalAlpha = a * (o.a ?? 1); c.fillStyle = o.fill; c.fill(s.path); if (o.edge) return late.push([s, o]); c.strokeStyle = edge; c.lineWidth = w / v.k; c.stroke(s.path); });
    for (const [s, o] of late) { c.globalAlpha = a * (o.a ?? 1); c.strokeStyle = o.edge; c.lineWidth = (o.w ?? w) / v.k; c.stroke(s.path); }
  });
}
export const blank = { fill: BLANK, edge: EDGE, w: 2 };
export function borders(g, v, n, { a = 1, color = '#ffffff', w = 5 } = {}) {   // the first n shared borders, west to east; the newest are widest
  inView(g, v, c => { c.lineCap = 'round'; BORDERS.forEach((b, i) => { const age = n - i; if (age <= 0) return; const hot = clamp(1 - age / 7); c.globalAlpha = a * (0.55 + 0.45 * hot) * clamp(age); c.strokeStyle = color; c.lineWidth = (w * (0.62 + 1.0 * hot)) / v.k; c.stroke(b.path); }); });
}
export function mark(g, v, i, str, size, { color = C.amber, a = 1, dy = 0 } = {}) { const [x, y] = to(v, ST[i].cx, ST[i].cy); g.text(str, x, y + size * 0.06 + dy, { size, font: 'title', weight: 700, color, alpha: a }); }
// one state's county map. solved 0..1 brings its answer in; o.dim fades everything but the stuck county and its ring
export function counties(g, m, v, { solved = 1, a = 1, w = 1.2, base = '#26332d', line = '#5f7067' } = {}) {
  if (a <= 0) return;
  inView(g, v, c => {
    c.lineWidth = w / v.k;
    for (const o of m.cs) { c.globalAlpha = a; c.fillStyle = base; c.fill(o.path); c.strokeStyle = line; c.stroke(o.path); }
    if (solved > 0) for (const o of m.cs) { if (o.col < 0 && !o.stuck) continue; c.globalAlpha = a * solved; c.fillStyle = o.stuck ? C.amber : PAL[o.col]; c.fill(o.path); c.globalAlpha = a; c.strokeStyle = C.bg; c.stroke(o.path); }
  });
}
// ---- small pieces
export function swatches(g, x, y, n, { s = 64, gap = 18, a = 1, off = -1, oa = 1 } = {}) {   // the colors in play; `off` fades one out
  for (let i = 0; i < n; i++) g.with(c => { c.globalAlpha = a * (i === off ? oa : 1); c.fillStyle = PAL[i]; c.beginPath(); c.roundRect(x + i * (s + gap), y - s / 2, s, s, 8); c.fill(); });
}
export function box(g, x, y, w, h, r, { fill = null, stroke = null, width = 3, a = 1, dash = null } = {}) {
  if (a <= 0) return;
  g.with(c => { c.globalAlpha *= a; c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; if (dash) c.setLineDash(dash); c.stroke(); } });
}
export function ring(g, x, y, r, color, a = 1) { g.circle(x, y, r, { color, width: 5, glow: 0, alpha: a }); }   // hollow = open, as on the tour's own maps
export function tick(g, x, y, s, { color = C.fg, w = 9, a = 1, p = 1 } = {}) { if (a > 0 && p > 0) g.path([[x - s * 0.5, y], [x - s * 0.13, y + s * 0.36], [x + s * 0.55, y - s * 0.42]], { color, width: w, glow: 0, alpha: a, progress: p }); }
export const head = (g, str, x, y, size, o = {}) => g.text(str, x, y, { size, font: 'title', weight: 700, color: C.fg, align: 'left', ...o });
export const say = (g, str, x, y, o = {}) => g.text(str, x, y, { size: 36, font: 'sans', color: C.muted, align: 'left', ...o });

export const COLX = 1412;                                  // the text column beside the national map
export const V_US = fit(US, 96, 118, 1262, 756);
const NV = M.states.nevada, FOUR = [...M.states.four].map(Number), THREE = M.states.three;
export { NV, FOUR, THREE };
export const west = (() => { const o = ST.map((_, i) => i).sort((a, b) => ST[a].cx - ST[b].cx), r = []; o.forEach((s, k) => { r[s] = k / (o.length - 1); }); return r; })();   // 0 = farthest west, 1 = farthest east
export const LEFT = M.states.leave;
export const three = (i, a = 1) => THREE[i] < 0 ? { fill: STUCK, edge: C.amber, w: 5, a } : { fill: PAL[THREE[i]], a };
