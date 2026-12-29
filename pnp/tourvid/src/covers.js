// Title cards for chapters 1 to 6. House rule (Joel, Dec 27): frame one is a finished title card over a hero shot of the
// chapter's own picture, so it also serves as the thumbnail. Chapter 0 has its own in hero.js (the whole field).
// The covers share one idea: a blue key is a fast method (Equal), a red wall is a proof that none exists (Not equal).
//   1 the key meets the wall · 2 the wall half built, the ladder up it · 3 a key that exists but can't be seen, in the space
//   of algorithms · 4 the bridge between a method and the wall · 5 the eight champion lines on the field (v5/scenes/c3.js)
//   · 6 the map of what would answer it (v6/scenes/map.js).
// Nothing fades in; the camera eases closer and one thing in each picture moves a little.
import { W, H, C } from './tokens.js';
import { seg, easeInOut, clamp, lerp, rng } from './ease.js';
import { TITLES, ground } from './series.js';
import { key, wall, ln, rrect, layer, lockPath } from '../v1/scenes/lib.js';
import { RUNGS } from '../v2/scenes/lib.js';
import { machine } from '../v4/scenes/lib.js';

const TOP = 108, BOT = 770, MIDY = (TOP + BOT) / 2;   // the picture's band; the credits' corner and the title stay clear of it

// 1 ---- one key, or a wall that stops every key
const locks = layer(c => { for (let j = 0; j < 8; j++) for (let i = 0; i < 13; i++) lockPath(c, 40 + i * 84 + (j % 2) * 42, TOP + 66 + j * 78, 30, { color: C.eq, alpha: 0.12 + 0.26 * (1 - i / 13), width: 2.5 }); });
const small = (() => { const r = rng(11), out = []; for (let i = 0; i < 9; i++) { const y = TOP + 40 + i * 74; if (y < MIDY - 90 || y > MIDY + 215) out.push({ y, L: 74 + 40 * r(), dx: 6 + 20 * r(), ph: r() * 6 }); } return out; })();
function two(g, t) {
  g.ctx.drawImage(locks, 0, 0);
  wall(g, 1180, TOP, 760, BOT - TOP, { rows: 9, width: 4, fill: '#3a171a' });
  for (const k of small) key(g, 1172 - k.dx - 5 * Math.abs(Math.sin(t * 1.6 + k.ph)), k.y, k.L, { color: C.muted, alpha: 0.75, width: 5 });
  const x = 1150 - 16 * Math.abs(Math.sin(t * 1.3));
  g.with(c => { c.fillStyle = C.bg; c.globalAlpha = 0.72; c.beginPath(); c.roundRect(x - 960, MIDY - 178, 960, 356, 178); c.fill(); });
  key(g, x, MIDY - 20, 600, { color: C.eq, width: 26 });
}

// 2 ---- the wall as far as it is proved, and the ladder up it: two rungs hold for NP, one for bigger problems, three are open
function climb(g, t) {
  const n = 9, bh = (BOT - TOP) / n, built = 3, cut = BOT - built * bh;
  g.with(() => { wall(g, -20, TOP, W + 40, cut - TOP, { rows: n - built, width: 2.5, dash: [12, 10], alpha: 0.55 }); });
  wall(g, -20, cut, W + 40, BOT - cut, { rows: built, width: 4, fill: '#3a171a' });
  const x0 = 800, x1 = 1120, y0 = BOT - 40, y1 = 306, dy = (y0 - y1) / (RUNGS.length - 1);
  g.with(c => { c.fillStyle = C.bg; c.globalAlpha = 0.9; c.fillRect(x0 - 34, 232, x1 - x0 + 68, BOT - 232); });
  for (const x of [x0, x1]) ln(g, x, BOT, x, 240, { color: C.tru, width: 16 });
  RUNGS.forEach((r, i) => {
    const y = y0 - i * dy;
    if (r.state === 'open') ln(g, x0 + 20, y, x1 - 20, y, { color: C.muted, width: 9, dash: [26, 24], cap: 'butt' });
    else ln(g, x0 + 12, y, x1 - 12, y, { color: r.state === 'part' ? C.amber : C.neq, width: 20 });
  });
  const sway = 26 * Math.sin(t * 1.5), yn = y0 - dy - 45;   // NP paces the highest rung proved for it
  g.with(c => { c.fillStyle = C.bg; c.strokeStyle = C.neq; c.lineWidth = 6; c.beginPath(); c.roundRect(906 + sway, yn - 27, 108, 54, 27); c.fill(); c.stroke(); });
  g.text('NP', 960 + sway, yn + 3, { size: 44, font: 'title', weight: 700, color: C.fg });
  pill(g, 'P ≠ NP', 960, 184, 300, 72, 118);
}
function pill(g, s, x, y, hw, hh, size) {
  g.with(c => { c.fillStyle = 'rgba(9,12,11,0.96)'; c.strokeStyle = C.amber; c.lineWidth = 7; c.beginPath(); c.roundRect(x - hw, y - hh, hw * 2, hh * 2, hh); c.fill(); c.stroke(); });
  g.text(s, x, y + size * 0.07, { size, font: 'title', weight: 700, color: C.fg, spacing: 3 });
}

// 3 ---- a fast method may exist and never be seen (Knuth's view; Vardi's space of algorithms). A program is a string of bits: behind
// the key stand all 4,096 strings of 12 bits, in counting order (a column = the last 7 bits, a row = the first 5). Brighter = more 1s.
const ones = n => { let k = 0; for (; n; n >>= 1) k += n & 1; return k; };
const sky = layer(c => { for (let n = 0; n < 4096; n++) { const q = ones(n) / 12; c.globalAlpha = 0.07 + 0.85 * q * q; c.fillStyle = C.eq; c.beginPath(); c.arc((n % 128 + 0.5) * 15, 118 + (Math.floor(n / 128) + 0.5) * 20.3, 1.6 + 3.2 * q, 0, 7); c.fill(); } });
function unseen(g, t) {
  g.ctx.drawImage(sky, 0, 0);
  const a = -0.16, L = 760, x = 1560, y = 344, R = L * 0.26, cx = x - (L + R) * Math.cos(a), cy = y - (L + R) * Math.sin(a);
  g.with(c => { c.globalAlpha = 0.55; c.fillStyle = C.bg; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fill(); });
  g.with(c => { c.lineDashOffset = -t * 14; key(g, x, y, L, { color: C.eq, width: 20, rot: a, dash: [40, 34], bits: [0.26, 0.17, 0.23] }); });
  g.text('?', cx, cy + 18, { size: 270, font: 'title', weight: 700, color: C.fg });
}

// 4 ---- a method on one side, a wall on the other, and the bridge found in 2010
const OUT = 420;   // the height of the method's output wire: the bridge carries on from it
function bridge(g, t) {
  g.with(c => { c.globalAlpha = 0.5; c.fillStyle = C.eqZone; c.fillRect(0, TOP, 620, BOT - TOP); });
  for (const dy of [-0.3, 0, 0.3]) g.line(-10, MIDY + dy * 400, 60, MIDY + dy * 400, { color: C.eq, width: 6, glow: 0 });
  machine(g, 330, MIDY, { w: 560, h: 400, seed: 3 });
  wall(g, 1330, TOP, 640, BOT - TOP, { rows: 9, width: 4, fill: '#3a171a' });
  const x0 = 640, x1 = 1330, y = OUT, rise = 235, N = 48, at = u => [lerp(x0, x1, u), y - Math.sin(Math.PI * u) * rise];
  g.with(c => {
    c.strokeStyle = C.amber; c.lineCap = 'round'; c.lineWidth = 14; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke();
    c.lineWidth = 12; c.beginPath(); for (let i = 0; i <= N; i++) { const [a, b] = at(i / N); i ? c.lineTo(a, b) : c.moveTo(a, b); } c.stroke();
    c.lineWidth = 5; c.globalAlpha = 0.85; for (let k = 1; k < 12; k++) { const [a, b] = at(k / 12); c.beginPath(); c.moveTo(a, y); c.lineTo(a, b); c.stroke(); }
  });
  for (const [x, d] of [[x0 + 5, 0], [x1 - 6, 0], [lerp(x0, x1, 1 / 3), 1], [lerp(x0, x1, 2 / 3), 1]]) g.line(x, y, x, BOT + 6, { color: C.amber, width: d ? 9 : 11, glow: 0, alpha: 0.38 });   // piers
  const u = (0.42 + t * 0.09) % 1; g.dot(lerp(x0, x1, u), y - 26, 20, { color: C.fg, glow: 0 });
}

const PICTURE = { 1: two, 2: climb, 3: unseen, 4: bridge };
// picture(g, t, s): given for chapter 5, whose field lives with its scene
export function cover(n, picture = PICTURE[n]) { return { draw(g, s) {
  const t = s.t, z = 1 + 0.03 * easeInOut(clamp(t / s.dur)), out = seg(t, s.dur - 0.35, s.dur);
  ground(g, { grid: 0.25 });
  g.with(c => { c.beginPath(); c.rect(0, 0, W, BOT + 6); c.clip(); c.translate(W / 2, MIDY); c.scale(z, z); c.translate(-W / 2, -MIDY); picture(g, t, s); });
  g.with(c => {   // the top edge falls away, so the credit in the corner reads
    const v = c.createLinearGradient(0, 0, 0, 190); v.addColorStop(0, C.bg); v.addColorStop(0.5, 'rgba(9,12,11,0.86)'); v.addColorStop(1, 'rgba(9,12,11,0)');
    c.globalAlpha = n === 3 ? 1 : 0; c.fillStyle = v; c.fillRect(0, 0, W, 190);
  });
  g.text(TITLES[n], 960, 876, { size: 124, font: 'title', weight: 700, color: C.fg });
  g.text('A GUIDED TOUR  ·  CHAPTER ' + n + ' OF 6', 960, 1000, { size: 34, font: 'mono', weight: 700, color: C.amber, spacing: 4 });
  if (out > 0) g.with(c => { c.globalAlpha = out; c.fillStyle = C.bg; c.fillRect(0, 0, W, H); });
} }; }
