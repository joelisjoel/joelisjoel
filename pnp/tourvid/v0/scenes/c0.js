// WHERE IT STANDS: the question (check vs find), fifty-five years open, the prize, and this autumn's claimed proofs
// around it.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, backOut, clamp, lerp, rng } from '../../src/ease.js';
import { ground, rope, TD, fmt } from '../../src/series.js';
import { heroCard } from '../../src/hero.js';
import { on, off, box, chip, arrow, dashCircle, Q, question } from './lib.js';

// ---- a1, shot A: CHECK a filled grid in a blink; FIND one by a search that fans out ---------------------------------
// a 4x4 grid where each row and column holds 1-4 once
const SOL = [[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]];
const GX = 250, GY = 300, CELL = 105;
function grid(g, x, y, cell, fill, { ok = () => false, a = 1, color = C.fg } = {}) {
  g.with((c) => {
    c.globalAlpha = a;
    for (let r = 0; r < 4; r++) for (let q = 0; q < 4; q++) {
      const cx = x + q * cell, cy = y + r * cell;
      c.fillStyle = ok(r, q) ? 'rgba(127,214,160,0.16)' : '#111815'; c.fillRect(cx + 3, cy + 3, cell - 6, cell - 6);
      c.strokeStyle = C.rule; c.lineWidth = 2; c.strokeRect(cx + 3, cy + 3, cell - 6, cell - 6);
    }
  });
  if (fill) for (let r = 0; r < 4; r++) for (let q = 0; q < 4; q++)
    g.text(String(fill(r, q)), x + q * cell + cell / 2, y + r * cell + cell / 2 + 4, { size: cell * 0.5, font: 'mono', weight: 700, color, alpha: a });
}
// the search tree: the root is the empty grid, each level fills one more cell four ways (16 levels; 5 drawn)
const TR = { x: 1495, y: 336, dy: 86, widths: [0, 330, 520, 600, 620, 630], r: [9, 7, 5, 3, 1.6, 1.1] };
const nodeX = (k, i) => TR.x - TR.widths[k] / 2 + TR.widths[k] * (i + 0.5) / 4 ** k;
const nodeY = (k) => TR.y + k * TR.dy;
const WAYS = 4 ** 16;   // every way to fill 16 cells with 1-4
function tree(g, t) {
  const grown = (k) => easeOut(seg(t, 1.5 + 0.42 * k, 1.9 + 0.42 * k));
  for (let k = 1; k <= 5; k++) {
    const p = grown(k); if (p <= 0) continue;
    const n = 4 ** k, ea = [0, 0.55, 0.4, 0.25, 0.14, 0.07][k];
    g.with((c) => {
      c.globalAlpha = ea * p; c.strokeStyle = C.muted; c.lineWidth = k < 3 ? 2 : 1; c.beginPath();
      for (let i = 0; i < n; i++) { const px = nodeX(k - 1, i >> 2), py = nodeY(k - 1); c.moveTo(px, py); c.lineTo(px + (nodeX(k, i) - px) * p, py + TR.dy * p); }
      c.stroke();
      c.globalAlpha = (k < 4 ? 0.9 : 0.6) * p; c.fillStyle = C.fg; c.beginPath();
      for (let i = 0; i < n; i++) { const x = nodeX(k, i), y = nodeY(k); c.moveTo(x + TR.r[k], y); c.arc(x, y, TR.r[k], 0, 6.2832); }
      c.fill();
    });
  }
  // fading tails below the last level: the search goes on, 11 more levels
  const tail = easeOut(seg(t, 3.7, 4.3));
  if (tail > 0) g.with((c) => {
    const gr = c.createLinearGradient(0, nodeY(5), 0, nodeY(5) + 60); gr.addColorStop(0, 'rgba(152,165,158,0.35)'); gr.addColorStop(1, 'rgba(152,165,158,0)');
    c.globalAlpha = tail; c.fillStyle = gr; c.fillRect(TR.x - 315, nodeY(5), 630, 60);
  });
  // one search path, trying a new branch five times a second
  const lv = [1, 2, 3, 4, 5].filter((k) => grown(k) >= 1).length;
  if (t > 1.9 && lv > 0) {
    const R = rng(77 + Math.floor(t * 5)); let i = 0; const pts = [[TR.x, TR.y]];
    for (let k = 1; k <= lv; k++) { i = i * 4 + Math.floor(R() * 4); pts.push([nodeX(k, i), nodeY(k)]); }
    g.path(pts, { color: C.amber, width: 3, glow: 0, alpha: 0.9 });
    g.dot(pts.at(-1)[0], pts.at(-1)[1], 6, { color: C.amber, glow: 0 });
  }
  // the root: an empty grid
  grid(g, TR.x - 30, TR.y - 30, 15, null, { a: easeOut(seg(t, 1.3, 1.7)) });
}
function checkFind(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt;
  // CHECK
  const aL = easeOut(seg(t, 0, 0.4));
  g.text('CHECK', GX + 2 * CELL, 200, { size: 84, font: 'title', weight: 700, color: C.fg, alpha: aL });
  const done = Math.floor(8 * seg(t, 0.85, 1.45) + 1e-6);
  grid(g, GX, GY, CELL, (r, q) => SOL[r][q], { ok: (r, q) => r < Math.min(4, done) || (done > 4 && q < done - 4), a: aL });
  for (let i = 0; i < done; i++) {
    const row = i < 4, k = i % 4;
    g.text('✓', row ? GX + 4 * CELL + 34 : GX + k * CELL + CELL / 2, row ? GY + k * CELL + CELL / 2 : GY + 4 * CELL + 40, { size: 44, font: 'sans', weight: 700, color: C.green });
  }
  const aC = easeOut(seg(t, 1.45, 1.8));
  g.text('8 quick checks', GX + 2 * CELL, 828, { size: 44, font: 'mono', weight: 700, color: C.green, alpha: aC });
  // FIND
  const aR = easeOut(seg(t, 1.3, 1.7));
  g.text('FIND', TR.x, 200, { size: 84, font: 'title', weight: 700, color: C.fg, alpha: aR });
  tree(g, t);
  const ways = Math.min(WAYS, 4 ** Math.max(1, Math.floor(1 + 15 * seg(t, 1.8, 4.3))));
  g.text(fmt(ways), TR.x, 828, { size: 44, font: 'mono', weight: 700, color: C.amber, alpha: easeOut(seg(t, 1.8, 2.1)) });
  g.text('ways to fill it', TR.x, 870, { size: 30, font: 'sans', color: C.muted, alpha: easeOut(seg(t, 2.2, 2.6)) });
  // "That is P vs NP": the two halves named
  const aQ = on(s, 3.3);
  g.text('P vs NP', 960, 470, { size: 100, font: 'title', weight: 700, color: C.amber, alpha: aQ });
  g.text('NP: quick to check', GX + 2 * CELL, 256, { size: 30, font: 'mono', color: C.muted, alpha: on(s, 3.5) });
  g.text('P: quick to find', TR.x, 256, { size: 30, font: 'mono', color: C.muted, alpha: on(s, 3.7) });
}

// ---- a1, shot B: fifty-five years, nobody knows ----------------------------------------------------------------------
const Y0 = 1971;                                            // F1.2: Cook, STOC 1971
const Y1 = +new Date(TD.generated_at).toLocaleDateString('en-US', { timeZone: 'America/Los_Angeles', year: 'numeric' });
function years(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt, x0 = 420, x1 = 1500, y = 560;
  g.text('P vs NP', 960, 200, { size: 120, font: 'title', weight: 700, color: C.amber });
  const morph = easeInOut(seg(t, 6.15, 6.75));
  const pl = easeInOut(seg(t, 4.95, 5.25));
  // the years as a line, which turns into the rope once "nobody knows"
  if (morph < 1) g.line(x0, y, x0 + (x1 - x0) * pl, y, { color: C.muted, width: 6, glow: 0, alpha: 1 - morph });
  if (morph > 0) rope(g, { y, x0, x1, lean: 0, width: 6, alpha: morph });
  const ph = easeInOut(seg(t, 5.1, 6.0)), hx = lerp(x0, x1, ph);
  for (const [xx, lab] of [[x0, String(Y0)], [x1, String(Y1)]]) {
    g.line(xx, y - 22, xx, y + 22, { color: C.fg, width: 3, glow: 0, alpha: pl * (1 - morph) });
    g.text(lab, xx, y + 62, { size: 40, font: 'mono', weight: 700, color: C.fg, alpha: pl });
  }
  g.text('Cook', x0, y + 106, { size: 30, font: 'sans', color: C.muted, alpha: pl });
  if (ph > 0 && morph < 1) {
    g.dot(hx, y, 12, { color: C.amber, glow: 0, alpha: 1 - morph });
    g.text(String(Math.round(lerp(Y0, Y1, ph))), hx, y - 44, { size: 34, font: 'mono', weight: 700, color: C.amber, alpha: (1 - morph) * (ph < 1 ? 1 : 1 - seg(t, 6.0, 6.2)) });
  }
  const aY = on(s, 5.4);
  g.text(`${Y1 - Y0} YEARS`, 960, 380, { size: 110, font: 'title', weight: 700, color: C.fg, alpha: aY });
  // the two possible answers at the rope's ends; the knot stays in the middle
  const aE = on(s, 6.4);
  g.text('P = NP ?', x0 - 40, y, { size: 44, font: 'title', weight: 700, color: C.eq, align: 'right', alpha: aE });
  g.text('P ≠ NP ?', x1 + 40, y, { size: 44, font: 'title', weight: 700, color: C.neq, align: 'left', alpha: aE });
  g.text('nobody knows', 960, y - 48, { size: 34, font: 'mono', weight: 700, color: C.amber, alpha: on(s, 6.5) });
}

// ---- a2: one of seven Millennium Prize Problems; a million dollars, either way; unclaimed --------------------------
// F0.3: Clay Mathematics Institute, seven problems, announced May 24, 2000 in Paris, $1 million each.
const TILE = { w: 196, h: 120, gap: 24, y: 290 }, TX0 = (W - (7 * TILE.w + 6 * TILE.gap)) / 2;
function prize(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt;
  g.text('THE SEVEN MILLENNIUM PRIZE PROBLEMS', 960, 150, { size: 64, font: 'title', weight: 700, color: C.fg, alpha: on(s, 0) });
  g.text('Clay Mathematics Institute · May 24, 2000', 960, 214, { size: 30, font: 'mono', color: C.muted, alpha: on(s, 2.75) });
  const lit = easeOut(seg(t, 1.5, 1.9));
  for (let i = 0; i < 7; i++) {
    const a = easeOut(seg(t, 0.4 + i * 0.16, 0.75 + i * 0.16)), x = TX0 + i * (TILE.w + TILE.gap), me = i === 3;
    box(g, x, TILE.y, TILE.w, TILE.h, { a: a * (me ? 1 : 0.8 - 0.35 * lit), fill: me ? `rgba(40,34,18,${0.9 * lit})` : '#101614', stroke: me ? (lit > 0 ? C.amber : C.rule) : C.rule, lw: me ? 2 + 2 * lit : 2, r: 6 });
    if (me) g.text('P vs NP', x + TILE.w / 2, TILE.y + TILE.h / 2 + 2, { size: 48, font: 'title', weight: 700, color: C.fg, alpha: a });
  }
  // the prize, and the two ways to win it
  const py = 590, sx = 960;
  g.line(sx, TILE.y + TILE.h + 8, sx, TILE.y + TILE.h + 8 + 70 * easeOut(seg(t, 4.2, 4.6)), { color: C.amber, width: 3, glow: 0 });
  const v = Math.round(1e6 * easeOut(seg(t, 4.4, 5.8)) / 1000) * 1000;
  g.text(`$${fmt(v)}`, sx, py, { size: 150, font: 'title', weight: 700, color: C.fg, alpha: on(s, 4.4, 0.3) });
  const aW = on(s, 3.3);
  chip(g, 330, py, 'P = NP', { color: C.eq, size: 40, a: aW, align: 'center' });
  chip(g, 1590, py, 'P ≠ NP', { color: C.neq, size: 40, a: aW, align: 'center' });
  arrow(g, 420, py, 548, py, { color: C.eq, width: 4, alpha: aW * on(s, 4.4) });
  arrow(g, 1500, py, 1372, py, { color: C.neq, width: 4, alpha: aW * on(s, 4.4) });
  g.text('either way', 330, py + 60, { size: 30, font: 'sans', color: C.muted, alpha: aW });
  g.text('either way', 1590, py + 60, { size: 30, font: 'sans', color: C.muted, alpha: aW });
  // still unclaimed
  const k = backOut(seg(t, 6.95, 7.35)), aU = easeOut(seg(t, 6.95, 7.15));
  if (aU > 0) {
    const w = 560 * (0.7 + 0.3 * k), h = 110 * (0.7 + 0.3 * k);
    box(g, sx - w / 2, 770 - h / 2, w, h, { a: aU, fill: 'rgba(9,12,11,0.92)', stroke: C.amber, lw: 5, r: 8 });
    g.text('UNCLAIMED', sx, 774, { size: 86 * (0.7 + 0.3 * k), font: 'title', weight: 700, color: C.amber, alpha: aU, spacing: 6 });
  }
}

// ---- a3: this autumn, claimed proofs start landing around the silent question -------------------------------------
// Problems AI systems posted proofs or claims for, autumn 2026: Unique Games and L = BPL (F0.6), 3SUM and shortest
// paths (F0.9), 3-SAT faster than ETH (F0.7), the Generalized Riemann Hypothesis (F0.16), VP ≠ VNP (F0.10), the matrix
// multiplication exponent ω = 9/4 (F0.15). All claims; c1 dates them and says who checked what.
const NEAR = ['3SUM', 'SHORTEST PATHS', 'UNIQUE GAMES', 'L = BPL', '3-SAT · ETH', 'ω = 9/4', 'GRH', 'VP ≠ VNP'];
const SLOT = [-157.5, -112.5, -67.5, -22.5, 22.5, 67.5, 112.5, 157.5].map((d) => d * Math.PI / 180);
const ORDER = [7, 0, 2, 5, 1, 4, 6, 3];   // which slot each problem lands in
function autumn(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt;
  // the silence: soundings go out from the question and nothing comes back
  for (let k = 0; k < 3; k++) {
    const p = seg(t, 0.2 + k * 0.8, 1.9 + k * 0.8);
    if (p > 0 && p < 1) g.circle(Q.x, Q.y, Q.r + 20 + 520 * p, { color: C.muted, width: 2, glow: 0, alpha: 0.35 * (1 - p) });
  }
  g.text('AUTUMN 2026', 960, 130, { size: 60, font: 'title', weight: 700, color: C.amber, alpha: on(s, 0.1), spacing: 4 });
  question(g, { glow: on(s, 6.3) });
  NEAR.forEach((nm, i) => {
    const a = SLOT[ORDER[i]], tx = Q.x + 560 * Math.cos(a), ty = Q.y + 270 * Math.sin(a);
    const p = easeOut(seg(t, 3.15 + i * 0.4, 3.65 + i * 0.4)); if (p <= 0) return;
    const x = lerp(Q.x + 1100 * Math.cos(a), tx, p), y = lerp(Q.y + 560 * Math.sin(a), ty, p);
    chip(g, x, y, nm, { color: C.fg, size: 32, a: p, align: 'center', fill: 'rgba(17,24,21,0.95)' });
  });
  g.text('claimed proofs, posted with AI', 960, 850, { size: 30, font: 'sans', color: C.muted, alpha: on(s, 5.1) });   // on "claimed"
}

export default {
  id: 'c0',
  shots: {
    t0: [heroCard(0)],
    a1: [{ draw: checkFind, w: 4.85 }, { draw: years, w: 3.65 }],
    a2: [prize],
    a3: [autumn],
  },
};
