// Dec 29, recast: where the new work landed on the tug of war field. data/d1229b.json (pipeline/daily_where.py).
import { D, F, C, sides, plate, head, say, mono, fade, lerp, clamp, ring, NOTRUTH } from '../../src/fielddaily.js';
export * from '../../src/fielddaily.js';
const TOPN = D.top[2], R0 = 70;                                         // the biggest circle, at the home view
export const rad = (n, z = 1) => R0 * Math.sqrt(n / TOPN) * z;           // area = number of new tasks, one scale for both sides
export const ON = D.on.map(([s, k, v]) => { const c = [0]; v.forEach(x => c.push(c.at(-1) + x)); return { u: F.S[s][k], c, n: c.at(-1) }; }), STEPS = ON[0].c.length - 1;
export const NEWC = Object.fromEntries(Object.entries(D.new).map(([s, v]) => [s, v.reduce((c, x) => (c.push(c.at(-1) + x), c), [0])]));
export const count = (c, p = 1) => { const x = clamp(p) * STEPS, i = Math.min(STEPS - 1, Math.floor(x)); return lerp(c[i], c[i + 1], x - i); };
const pz = new Set(D.puzzle.claims); export const PUZZLE = ON.filter(o => o.u.s === 1 && pz.has(o.u.k)), TOP = ON.find(o => o.u.s === +D.top[0] && o.u.k === D.top[1]);
const half = Object.fromEntries(['eq', 'ne'].map(s => [s, new Set(D.sides[s].half_field)])); export const HALF = ON.filter(o => half[o.u.s < 0 ? 'eq' : 'ne'].has(o.u.k));
if (PUZZLE.length !== 60 || TOP.n !== TOPN || Math.max(...ON.map(o => o.n)) !== TOPN || ON.some(o => !Number.isFinite(o.u.x))) throw new Error('the circles and the field are from different records');
// circles on their claims; p = how far through the log
export function discs(g, cam = F.HOME, { p = 1, a = 1, list = ON, hot = null, dim = 1 } = {}) { if (a <= 0) return;
  g.with(c => { for (const o of list) { const n = count(o.c, p); if (n < 0.5) continue; const [x, y] = F.at(o.u, cam), r = Math.max(1.6, rad(n, cam.z)), on = !hot || hot.has(o), q = a * (on ? 1 : dim); if (q <= 0) continue;
    c.beginPath(); c.arc(x, y, r, 0, 7); c.globalAlpha = 0.38 * q; c.fillStyle = F.COL[o.u.s]; c.fill(); c.globalAlpha = 0.95 * q; c.strokeStyle = hot && on ? C.amber : '#eef3f0'; c.lineWidth = hot && on ? 3.5 : Math.min(3, 0.8 + r / 14); c.stroke(); } }); }
export const field = (g, cam = F.HOME, { dim = 1, links = 1.1 } = {}) => F.draw(g, { cam, lit: dim < 1 ? new Set() : null, dim, a: { ...NOTRUTH, links: links * dim }, boost: 1.3 });
// The field from further back, whole, with its side names above it; p = 0 is the home view
export const SMALL = { x: 960, y: 754, z: 0.64 };
export const small = (g, p = 1, a = 1) => { const y = lerp(150, 122, p), dx = 480 * lerp(1, SMALL.z, p); head(g, 'P = NP', 960 - dx, y, lerp(62, 54, p), { color: C.eq, alpha: a }); head(g, 'P ≠ NP', 960 + dx, y, lerp(62, 54, p), { color: C.neq, alpha: a }); };
// The strip of questions filed since the map: rows of circles, biggest first, from the middle outward
const Y0 = 556, Y1 = 700, PACK = Object.fromEntries([['eq', -1], ['ne', 1]].map(([s, dir]) => { const L = D.sides[s].new.map(n => ({ n, r: Math.max(0.8, rad(n, SMALL.z)) })); let x = 24, i = 0;
  while (i < L.length) { const w = 2 * L[i].r + 1.2; let y = Y0; while (i < L.length && y + 2 * L[i].r <= Y1) { const o = L[i++]; o.x = 960 + dir * (x + w / 2); o.y = y + o.r; y += 2 * o.r + 1.2; } x += w; if (x > 800) throw new Error('the strip is full: ' + s); } return [s, L]; }));
export function strip(g, { a = 1, p = 1, hot = 0, dim = 1 } = {}) { if (a <= 0) return; plate(g, 130, 512, 1660, 194, { a }); g.line(960, 524, 960, 700, { color: '#3a4540', width: 2, glow: 0, alpha: a });
  for (const [s, dir, col] of [['eq', -1, C.eq], ['ne', 1, C.neq]]) { mono(g, 'new since Dec 12, not on the map', 960 + dir * 24, 534, { align: dir < 0 ? 'right' : 'left', size: 24, alpha: a }); const L = PACK[s], m = Math.ceil(L.length * p), H = D.sides[s].half_new;
    g.with(c => { L.slice(0, m).forEach((o, i) => { const on = !hot || i < H, q = a * (on ? 1 : lerp(1, dim, hot)); c.globalAlpha = (o.r < 2 ? 0.95 : 0.38) * q; c.fillStyle = col; c.beginPath(); c.arc(o.x, o.y, o.r, 0, 7); c.fill(); if (o.r >= 2) { c.globalAlpha = 0.95 * q; c.strokeStyle = hot > 0.5 && on ? C.amber : '#eef3f0'; c.lineWidth = hot > 0.5 && on ? 3 : 1.4; c.stroke(); } }); }); } }
export const RED = { x: 1130, y: 556, z: 1.2 };
export const card = (g, kicker, title, a, { x = 96, y = 214, w = 760, h = 470, col = C.neq } = {}) => { plate(g, x, y, w, h, { edge: col, a }); mono(g, kicker, x + 40, y + 48, { align: 'left', size: 30, color: col, alpha: a }); head(g, title, x + 40, y + 116, 84, { align: 'left', alpha: a }); };
