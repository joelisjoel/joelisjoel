// Chapter 0, "Is anyone winning?": four fair counts over the tug of war field, and the bigger number changes sides every time (RESEARCH.md F10.10).
// Every number on screen comes from data/counts_1212.json (pipeline/build_counts.py, which stops if the bigger number stops alternating).
import { F, C, W, H, fade, head, say, mono, plate, fmt, lerp, NOTRUTH } from '../../src/fieldkit.js';
export * from '../../src/fieldkit.js';
export const N = await (await fetch('../data/counts_1212.json', { cache: 'no-store' })).json();
export const NAMES = ['claims filed by Dec 12', 'claims with a result by Dec 12, to the nearest hundred', 'tasks settled, Dec 27 to 29', 'our pull score, approximate, on Dec 12'], SETS = [N.filed, N.result, N.settled, N.pull];
// shown to the nearest hundred: 21 of these marks closed only later or were refuted, and not every claim's own page was read (RESEARCH.md F9.14)
const RC = (await (await fetch('../data/recheck_1212.json', { cache: 'no-store' })).json()).sides;   // the pull with those marks put right (pipeline/recheck_1212.py); the knot stays at 64%
export const shown = i => i === 3 ? { '-1': RC['-1'].pull[1], 1: RC['1'].pull[1] } : i === 1 ? { '-1': Math.round(N.result['-1'] / 100) * 100, 1: Math.round(N.result['1'] / 100) * 100 } : SETS[i];
const count = s => F.S[s].reduce((n, u) => { n[u.fcat] = (n[u.fcat] || 0) + 1; return n; }, {});
for (const s of ['-1', '1']) { const c = count(s); if (F.S[s].length !== N.filed[s] || c.endzone + c.stands !== N.result[s] || N.filed[s] - c.withdrawn !== N.kept[s] || F.D.sides[s].pull !== N.pull[s]) throw new Error('the counts and the field no longer agree'); }
// The field from further back, whole, so a chart sits under it and never on it (at Joel's request, Dec 30); p = 0 is the home view
export const SMALL = { x: 960, y: 754, z: 0.64 };
export const back = (g, p = 1, links = 0.6) => { F.draw(g, { cam: F.camMix(F.HOME, SMALL, p), a: { ...NOTRUTH, links }, boost: 1.4 }); const y = lerp(150, 122, p), dx = 480 * lerp(1, 0.78, p); head(g, 'P = NP', 960 - dx, y, lerp(62, 54, p), { color: C.eq }); head(g, 'P ≠ NP', 960 + dx, y, lerp(62, 54, p), { color: C.neq }); };
export const bigger = i => SETS[i]['-1'] > SETS[i]['1'] ? -1 : 1, col = s => s < 0 ? C.eq : C.neq;
// which side has had the bigger number so far, one box a count, at the top between the two names
export function tally(g, n, last = 1, y = 152) { mono(g, 'bigger number', 830, y, { size: 28 }); for (let i = 0; i < 4; i++) box(g, 986 + i * 52, y, 38, i < n - 1 ? 1 : i === n - 1 ? last : 0, i); }
export function box(g, x, y, w, a, i) { g.with(c => { c.strokeStyle = '#5c6a64'; c.lineWidth = 2; c.strokeRect(x - w / 2, y - w / 2, w, w); if (a > 0) { c.globalAlpha = a; c.fillStyle = col(bigger(i)); c.fillRect(x - w / 2, y - w / 2, w, w); } }); if (a > 0) head(g, bigger(i) < 0 ? '=' : '≠', x, y + 3, w * 1.05, { color: C.bg, alpha: a }); }
// the two numbers under the field, and what they count
export function score(g, i, a, p = 1, { note = null, set = shown(i), name = NAMES[i] } = {}) { const [n, d] = name.split(/, | by /), rest = name.slice(n.length);
  head(g, fmt(set['-1'] * p), 480, BAND0, 124, { color: C.eq, alpha: a }); head(g, fmt(set['1'] * p), 1440, BAND0, 124, { color: C.neq, alpha: a });
  say(g, n, 960, BAND0 - 20, { size: 40, weight: 700, alpha: a }); say(g, rest.replace(/^, /, '').trim(), 960, BAND0 + 28, { size: 32, color: C.muted, alpha: a }); if (note) say(g, note, 960, 852, { size: 28, color: C.muted, alpha: a }); }
const BAND0 = 782;
export const RESULT = new Set([...F.S['-1'], ...F.S['1']].filter(u => u.fcat === 'endzone' || u.fcat === 'stands')), OPEN = new Set([...F.S['-1'], ...F.S['1']].filter(u => u.fcat === 'field'));
