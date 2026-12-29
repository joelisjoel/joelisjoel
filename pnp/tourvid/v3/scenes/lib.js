// Chapter 3, "Why take equal seriously?": Equal's side of the tug of war field (record of Dec 12), lit by what each claim is about
// (data/equal_1212.json, pipeline/tug_equal.py). The county map is the two-minute video's own (v7/scenes/lib.js).
import { F, C, H, W, fit, head, say, mono, plate, fade } from '../../src/fieldkit.js';
export * from '../../src/fieldkit.js';
export { CO, PAL, BLANK } from '../../v7/scenes/lib.js';
export const Q = await (await fetch('../data/equal_1212.json', { cache: 'no-store' })).json();
export const EQ = F.S['-1'], NE = F.S['1'], G = Object.fromEntries(Object.entries(Q.groups).map(([n, g]) => [n, Object.fromEntries(Object.entries(g).map(([s, v]) => [s === '-1' ? 'eq' : 'ne', { ...v, u: v.at.map(k => F.S[s][k]) }]))]));
export const MARK = Object.fromEntries(Object.entries(Q.marked).map(([n, k]) => [n, EQ[k]]));
if (G.refuted.eq.u.concat(G.refuted.ne.u).some(u => u.fcat !== 'refuted')) throw new Error('a claim marked as shown false is not');
export const BLUE = { x: 770, y: 556, z: 1.2 }, PX = 1064;
export const sans = (g, s, size, w) => Math.min(size, size * w / g.measure(s, { size, font: 'sans', weight: 700 }));
export function card(g, num, title, a, col = C.eq, w = 760, h = 520) { plate(g, PX, 150, w, h, { a: 0.97 * a, edge: col }); mono(g, num, PX + 48, 200, { align: 'left', size: 32, color: col, alpha: a }); head(g, title, PX + 48, 280, fit(g, title, 104, w - 96), { align: 'left', alpha: a }); }
export const row = (g, s, y, a, o = {}) => say(g, s, PX + 48, y, { align: 'left', size: sans(g, s, o.size ?? 40, 664), ...o, ...(o.size ? { size: sans(g, s, o.size, 664) } : {}), alpha: a });
// claims shown false, in white, as on the page, only larger
export function white(g, list, cam, a = 1, r = 5) { if (a > 0) g.with(c => { c.globalAlpha = a; c.fillStyle = '#ffffff'; c.beginPath(); for (const u of list) { const [x, y] = F.at(u, cam); c.rect(x - r / 2, y - r / 2, r, r); } c.fill(); }); }
