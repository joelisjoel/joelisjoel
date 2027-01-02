// The stage for videos made from Jan 2, 2027 on: the picture at joelisjoel.org/projects/pnp/viz/ (pages/viz.js), drawn for a video frame.
// Every mark means what it means there (pages/viz.sources.md): a square is a claim with a result, a dot an open claim, nearer the prize with more
// unproved work under it; a string is a line of attack; the prize sits where the strings balance. Same rules and data, laid out for 1920 by 1080.
// draw() is a pure function of its options: no state is carried from frame to frame.
import { W, H, C, FONT } from './tokens.js';
import { lerp } from './ease.js';
export const D = await (await fetch('../data/viz_1212.json', { cache: 'no-store' })).json();
export const COL = { '-1': C.eq, '1': C.neq }, NAME = { '-1': 'P = NP', '1': 'P ≠ NP' };
// where the whole picture sits: words go under it (a headline at y 766), captions below y 810, the date stamp above
export const L = { cx: 960, cy: 400, bw: 846, bh: 296, GR: 52 };
const A = 1.36, R0 = 0.21, R1 = 0.69, KEYS = ['-1', '1'], HM = Math.max(...KEYS.flatMap(k => D.sides[k].open.map(o => o[2]))) + 1;
const band = h => h === 1 ? 1 : h === 2 ? 2 : h < 5 ? 3 : 5; export const share = h => D.layers[band(h)][2];
export const sides = KEYS.map(k => { const S = D.sides[k], n = S.open.length, kids = S.open.map(() => []); S.open.forEach((o, i) => { if (o[1] >= 0) kids[o[1]].push(i); });
  const first = []; let at = S.loose; for (const o of S.open) { first.push(at); at += o[4]; } return { k, s: +k, S, n, kids, first, total: at, ang: [], px: [], py: [], rx: new Float32Array(at), ry: new Float32Array(at), sec: [], gap: 0, w: [] }; });
export const side = s => sides[s < 0 ? 0 : 1];
let RX = L.bw, RY = L.bh, pitch = 4;
const rad = h => R0 + (R1 - 0.03 - R0) * (1 - Math.log2(h) / Math.log2(HM)), pos = (s, r, th) => [L.cx + s * RX * r * Math.cos(th), L.cy + RY * r * Math.sin(th)];
function place() {   // as place() in pages/viz.js: one pitch for both sides, so a block's area always means the same number of results
  const secs = sides.map(q => { const { S, kids } = q, w = new Float64Array(q.n); for (let i = q.n - 1; i >= 0; i--) { let t = 0; for (const j of kids[i]) t += w[j]; w[i] = t + (kids[i].length ? 0.3 : 1); } q.w = w;
    const M = S.lines.map(([head, size, have], i) => ({ head, size, have, i })), sw = M.reduce((a, l) => a + w[l.head], 0), sh = M.reduce((a, l) => a + l.have, 0) + S.loose, span = 2 * A, open = span * (1 - 0.72 * S.loose / sh);
    for (const l of M) l.d = open * (0.42 * w[l.head] / sw + 0.58 * l.have / (sh - S.loose)); q.gap = (span - open) / 2; M.sort((a, b) => b.d - a.d || a.i - b.i); const o = []; M.forEach((l, i) => i % 2 ? o.push(l) : o.unshift(l)); return o; });
  const loc = th => Math.hypot(RX * Math.cos(th), RY * Math.sin(th)), arc = (r, a, b) => { const m = (a + b) / 2; return Math.hypot(RX * r * Math.sin(m), RY * r * Math.cos(m)) * (b - a); };
  const stack = (n0, a, b, p, put) => { const m = (a + b) / 2, dr = p / loc(m), pad = Math.min((b - a) * 0.07, 0.008); a += pad; b -= pad; let i = 0, r = R1 + dr; while (i < n0) { const full = Math.max(1, Math.floor(arc(r, a, b) / p)), n = Math.min(n0 - i, full); if (put) for (let j = 0; j < n; j++) put(i + j, r, a + (b - a) * (full === 1 ? 0.5 : (j + 0.5) / full)); i += n; r += dr; } return r; };
  const tall = p => { let m = 0; sides.forEach((q, x) => { let th = -A + q.gap; for (const l of secs[x]) { if (l.have) m = Math.max(m, stack(l.have, th, th + l.d, p)); th += l.d; } m = Math.max(m, stack(Math.ceil(q.S.loose / 2), -A, -A + q.gap, p)); }); return m; };
  let lo = 0.4, hi = 12; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; tall(m) > 1 ? hi = m : lo = m; } pitch = lo;
  sides.forEach((q, x) => { const { s, S, kids, w, ang } = q; let th = -A + q.gap; q.sec = [];
    const put = (i, a, b) => { const ks = kids[i]; if (!ks.length) { ang[i] = (a + b) / 2; return; } let t = a, tot = 0, m = 0; for (const j of ks) tot += w[j]; for (const j of ks) { const e = (b - a) * w[j] / tot; put(j, t, t + e); m += ang[j] * w[j]; t += e; } ang[i] = m / tot; };
    const set = (i, r, t) => { [q.rx[i], q.ry[i]] = pos(s, r, t); };
    for (const l of secs[x]) { l.a = th; l.b = th += l.d; put(l.head, l.a, l.b); q.sec.push(l); const mine = []; for (let i = l.head; i < l.head + l.size; i++) for (let j = 0; j < S.open[i][4]; j++) mine.push([ang[i], q.first[i] + j]);
      mine.sort((a, b) => a[0] - b[0] || a[1] - b[1]); if (mine.length) stack(mine.length, l.a, l.b, pitch, (i, r, t) => set(mine[i][1], r, t)); }
    const h1 = Math.ceil(S.loose / 2); stack(h1, -A, -A + q.gap, pitch, set); stack(S.loose - h1, A - q.gap, A, pitch, (i, r, t) => set(h1 + i, r, t));
    S.open.forEach((o, i) => { [q.px[i], q.py[i]] = pos(s, rad(o[2]), ang[i]); }); }); }
place(); for (let n = 0; n < 4; n++) { let ex = 0, ey = 0; for (const q of sides) for (let i = 0; i < q.total; i++) { ex = Math.max(ex, Math.abs(q.rx[i] - L.cx)); ey = Math.max(ey, Math.abs(q.ry[i] - L.cy)); } RX *= (L.bw - pitch / 2) / ex; RY *= (L.bh - pitch / 2) / ey; place(); }

// the camera: the world point (x, y) sits at (sx, sy) on screen, z times larger
export const HOME = { x: L.cx, y: L.cy, z: 1, sx: L.cx, sy: L.cy };
export const at = ([x, y], cam = HOME) => [(x - cam.x) * cam.z + cam.sx, (y - cam.y) * cam.z + cam.sy];
export const mix = (a, b, k) => { const z = Math.exp(lerp(Math.log(a.z), Math.log(b.z), k)), u = a.z === b.z ? k : (z - a.z) / (b.z - a.z), sx = lerp(a.sx, b.sx, k), sy = lerp(a.sy, b.sy, k), m = (p, q, r, t) => { const A0 = p - q * a.z, B0 = r - t * b.z; return A0 + (B0 - A0) * u; };   // what the page does: the offset moves with the zoom, so nothing swings out of view
  const ox = m(a.sx, a.x, b.sx, b.x), oy = m(a.sy, a.y, b.sy, b.y); return { z, sx, sy, x: (sx - ox) / z, y: (sy - oy) / z }; };
export const open = id => { for (const q of sides) { const i = q.S.open.findIndex(o => o[0] === id); if (i >= 0) return { q, i, p: [q.px[i], q.py[i]] }; } throw new Error(`no open claim ${id}`); };
export const result = (s, r) => { const q = side(s); return { q, r, p: [q.rx[r], q.ry[r]] }; };
export const prizeAt = (tug = 1) => [L.cx + D.knot * (RX * R0 - L.GR * 1.15) * tug, L.cy];
export const chain = ({ q, i }) => { const on = new Set(), up = new Set(); let j = i; while (j >= 0) { up.add(j); j = q.S.open[j][1]; } (function down(x) { on.add(x); q.kids[x].forEach(down); })(i); return { q, i, on, up }; };   // a claim, the way up from it, and everything under it
export const SQ = () => pitch * 0.7;

// a: how strongly each part shows (1 = as on the page). eq, ne: each side's own light. lit: a chain() that stays bright while the rest falls to `dim`.
export function draw(g, { cam = HOME, tug = 1, lit = null, dim = 0.3, eq = 1, ne = 1, a = {}, words = true } = {}) { const c = g.ctx, z = cam.z, px = 1 / z, al = { base: 1, loose: 1, links: 1, strings: 1, dots: 1, prize: 1, mid: 1, ...a }, P = prizeAt(tug), sq = SQ();
  c.save(); c.translate(cam.sx, cam.sy); c.scale(z, z); c.translate(-cam.x, -cam.y);
  const x0 = (0 - cam.sx) / z + cam.x - pitch, x1 = (W - cam.sx) / z + cam.x + pitch, y0 = (0 - cam.sy) / z + cam.y - pitch, y1 = (H - cam.sy) / z + cam.y + pitch;
  c.globalAlpha = al.mid; c.strokeStyle = '#3a4741'; c.lineWidth = 2 * px; c.setLineDash([5 * px, 8 * px]); c.beginPath(); c.moveTo(L.cx, L.cy - RY * (R0 + 0.12)); c.lineTo(L.cx, L.cy + RY * (R0 + 0.12)); c.stroke(); c.setLineDash([]);
  for (const q of sides) { const { s, k, S, px: X, py: Y, ang } = q, col = COL[k], me = s < 0 ? eq : ne, t = lit && lit.q === q ? lit : null, off = (lit ? dim : 1) * me;
    const own = new Uint8Array(q.total); if (t) for (const i of t.on) own.fill(1, q.first[i], q.first[i] + S.open[i][4]);
    const rects = (from, to, test, b) => { if (b <= 0) return; c.globalAlpha = Math.min(1, b); c.fillStyle = col; c.beginPath(); for (let i = from; i < to; i++) { const x = q.rx[i], y = q.ry[i]; if (x < x0 || x > x1 || y < y0 || y > y1 || !test(i)) continue; c.rect(x - sq / 2, y - sq / 2, sq, sq); } c.fill(); };
    rects(0, S.loose, () => true, 0.3 * off * al.loose); rects(S.loose, q.total, i => !own[i], 0.72 * off * al.base); if (t) rects(S.loose, q.total, i => own[i], 0.95 * al.base);
    const link = i => { const o = S.open[i], p = o[1], rm = (rad(o[2]) + rad(S.open[p][2])) / 2, u = pos(s, rm, ang[i]), v = pos(s, rm, ang[p]); c.moveTo(X[i], Y[i]); c.bezierCurveTo(...u, ...v, X[p], Y[p]); };
    c.strokeStyle = col; c.lineWidth = (z > 1 ? Math.min(z, 1.8) * 1.1 : 1.1) * px; c.globalAlpha = Math.min(1, 0.36 * off * al.links); c.beginPath(); for (let i = 0; i < q.n; i++) if (S.open[i][1] >= 0) link(i); c.stroke();
    if (t) { c.globalAlpha = 0.95 * al.links; c.lineWidth = 1.9 * px; c.beginPath(); for (const i of t.on) if (i !== t.i) link(i); c.stroke(); }
    for (const l of q.sec) { const i = l.head, h = S.open[i][2], sh = share(h), th = ang[i], on = t && t.up.has(i), cs = Math.cos(th), n = Math.sin(th), m = pos(s, rad(h) * 0.62, th);
      c.globalAlpha = Math.min(1, (on ? 1 : (0.24 + 0.66 * sh) * off) * al.strings); c.strokeStyle = on ? C.amber : col; c.lineWidth = 2.5 * sh * (on ? 2 : 1) * Math.pow(Math.max(1, z), -0.6); c.beginPath(); c.moveTo(P[0] + s * cs * L.GR, P[1] + n * L.GR); c.bezierCurveTo(P[0] + s * cs * L.GR * 2, P[1] + n * L.GR * 2, ...m, X[i], Y[i]); c.stroke(); }
    const grow = Math.pow(z, -0.45); for (let i = 0; i < q.n; i++) { const o = S.open[i], on = t && (t.on.has(i) || t.up.has(i)), head = o[1] < 0, r = 2.5 * grow * (head ? 1.55 : 1) * (on ? 1.25 : 1); c.globalAlpha = Math.min(1, (on ? 1 : (0.32 + 0.68 * share(o[2])) * off) * al.dots); c.fillStyle = col; c.beginPath(); c.arc(X[i], Y[i], r, 0, 7); c.fill(); if (head) { c.fillStyle = '#fff'; c.beginPath(); c.arc(X[i], Y[i], r * 0.42, 0, 7); c.fill(); } } }
  if (al.prize > 0) { const [x, y] = P, R = L.GR, gr = c.createRadialGradient(x - R * 0.35, y - R * 0.4, R * 0.1, x, y, R); gr.addColorStop(0, '#fff1c6'); gr.addColorStop(0.45, '#ffc14a'); gr.addColorStop(1, '#a5620a'); const ha = c.createRadialGradient(x, y, R * 0.9, x, y, R * 1.9); ha.addColorStop(0, 'rgba(255,181,71,0.34)'); ha.addColorStop(1, 'rgba(255,181,71,0)');
    c.globalAlpha = al.prize; c.fillStyle = ha; c.beginPath(); c.arc(x, y, R * 1.9, 0, 7); c.fill(); c.fillStyle = gr; c.beginPath(); c.arc(x, y, R, 0, 7); c.fill(); c.fillStyle = '#1c1203'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `800 ${R * 0.45}px ${FONT.title}`; c.fillText('P ?= NP', x, y + R * 0.02); }
  c.restore();
  if (words) for (const q of sides) { const [x, y] = at([L.cx + q.s * L.bw * 0.4, L.cy + L.bh], cam); g.text(NAME[q.k], x, y + 26, { size: 54 * Math.min(1, Math.max(0.8, z)), font: 'title', weight: 700, color: COL[q.k], alpha: q.s < 0 ? eq : ne }); }
}
