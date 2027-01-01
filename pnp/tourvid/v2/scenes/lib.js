// Chapter 2, "Why most experts say not equal": Not equal's side of the tug of war field (record of Dec 12), lit by the rung of the circuit
// ladder and by the barrier each claim names (data/rungs_1212b.json, pipeline/rungs_read.py).
import { F, C, H, W, fit, fmt, head, say, mono, plate, fade } from '../../src/fieldkit.js';
export * from '../../src/fieldkit.js';
const R = await (await fetch('../data/rungs_1212b.json', { cache: 'no-store' })).json();
const pick = g => Object.fromEntries(Object.entries(g).map(([k, v]) => [k, { ...v, u: v.at.map(j => F.S['1'][j]) }]));
export const READ = `${fmt(R.read)} of ${fmt(R.of)} read`, RUNG = pick(R.rungs), BAR = pick(R.barriers), NE = F.S['1'], EQ = F.S['-1'], FAST = F.D.ideas.fastalg.map(j => EQ[j]);
export const RED = { x: 1150, y: 556, z: 1.2 }, BLUE = { x: 770, y: 556, z: 1.2 };
const ids = 195, WORLDS = NE[ids], RESTS = F.D.sides['1'].rows[ids][4].map(j => NE[j]);   // og-a7f3a6d600e5, "the relativization barrier as theorems of ours", and the claims it names
if (F.D.sides['1'].rows[212][0] !== F.D.cats.indexOf('endzone')) throw new Error('the world where they differ is not proved on this field');
export { WORLDS, RESTS };
export const sans = (g, s, size, w) => Math.min(size, size * w / g.measure(s, { size, font: 'sans', weight: 700 }));
export function card(g, x, num, title, a, col = C.neq, w = 760, h = 520) { plate(g, x, 150, w, h, { a: 0.97 * a, edge: col }); mono(g, num, x + 48, 200, { align: 'left', size: 32, color: col, alpha: a }); head(g, title, x + 48, 280, fit(g, title, 104, w - 96), { align: 'left', alpha: a }); }
