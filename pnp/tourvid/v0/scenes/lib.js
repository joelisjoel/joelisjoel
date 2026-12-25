// Helpers for video 0 ("Where it stands"): small drawing pieces, and the autumn layout (the question circle, the
// Oct-Dec timeline and the five claim cards) shared by c0 (a3) and c1.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, clamp } from '../../src/ease.js';

// reveal keyed to a word: 0 before t0 (seconds into the line), easing to 1 over d
export const on = (s, t0, d = 0.45) => easeOut(seg(s.lt, t0, t0 + d));
export const off = (s, t0, d = 0.35) => 1 - easeOut(seg(s.lt, t0, t0 + d));

export function box(g, x, y, w, h, { a = 1, fill = 'rgba(9,12,11,0.9)', stroke = null, lw = 2, r = 0 } = {}) {
  if (a <= 0) return;
  g.with((c) => {
    c.globalAlpha = a; c.fillStyle = fill; c.beginPath();
    if (r) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h);
    c.fill();
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
  });
}

// a status tag: mono text in an outlined pill. Returns its width.
export function chip(g, x, y, text, { color = C.amber, a = 1, size = 28, fill = 'rgba(9,12,11,0.6)', align = 'left' } = {}) {
  const tw = g.measure(text, { size, font: 'mono', weight: 700 }), w = tw + 26, h = size + 14;
  const x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
  if (a > 0) {
    box(g, x0, y - h / 2, w, h, { a, fill, stroke: color, lw: 2, r: h / 2 });
    g.text(text, x0 + 13, y + 1, { size, font: 'mono', weight: 700, color, align: 'left', alpha: a });
  }
  return w;
}

// text shrunk (never below min) to fit maxW
export function fit(g, str, x, y, maxW, { size = 48, min = 30, font = 'title', weight = 700, ...o } = {}) {
  const w = g.measure(str, { size, font, weight });
  const sz = Math.max(min, w > maxW ? size * maxW / w : size);
  return g.text(str, x, y, { size: sz, font, weight, ...o });
}

// straight arrow with an open head
export function arrow(g, x0, y0, x1, y1, { color = C.fg, width = 4, head = 18, alpha = 1 } = {}) {
  if (alpha <= 0) return;
  const a = Math.atan2(y1 - y0, x1 - x0);
  g.line(x0, y0, x1, y1, { color, width, glow: 0, alpha });
  g.path([[x1 - head * Math.cos(a - 0.5), y1 - head * Math.sin(a - 0.5)], [x1, y1], [x1 - head * Math.cos(a + 0.5), y1 - head * Math.sin(a + 0.5)]], { color, width, glow: 0, alpha });
}

export function dashLine(g, x0, y0, x1, y1, { color = C.amber, width = 3, dash = [10, 10], alpha = 1, offset = 0 } = {}) {
  if (alpha <= 0) return;
  g.with((c) => { c.globalAlpha = alpha; c.strokeStyle = color; c.lineWidth = width; c.setLineDash(dash); c.lineDashOffset = offset; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); });
}
export function dashCircle(g, x, y, r, { color = C.amber, width = 3, dash = [10, 10], alpha = 1, offset = 0 } = {}) {
  if (alpha <= 0) return;
  g.with((c) => { c.globalAlpha = alpha; c.strokeStyle = color; c.lineWidth = width; c.setLineDash(dash); c.lineDashOffset = offset; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke(); });
}

// rich text, left-aligned: parts are strings or { sup: '1.9992' } (superscripts). Returns the width.
export function rich(g, parts, x, y, { size = 32, color = C.fg, alpha = 1, font = 'sans', weight = 400 } = {}) {
  let cx = x; const ss = Math.max(28, Math.round(size * 0.8));
  for (const p of parts) {
    if (typeof p === 'string') cx += g.text(p, cx, y, { size, font, weight, color, align: 'left', alpha });
    else cx += g.text(p.sup, cx + 2, y - size * 0.42, { size: ss, font, weight, color, align: 'left', alpha }) + 4;
  }
  return cx - x;
}
export function richWidth(g, parts, { size = 32, font = 'sans', weight = 400 } = {}) {
  const ss = Math.max(28, Math.round(size * 0.8));
  return parts.reduce((a, p) => a + (typeof p === 'string' ? g.measure(p, { size, font, weight }) : g.measure(p.sup, { size: ss, font, weight }) + 6), 0);
}

// a Pacific-time day, like "Dec 24"
export const ptDay = (iso) => new Date(iso).toLocaleDateString('en-US', { timeZone: 'America/Los_Angeles', month: 'short', day: 'numeric' });

// ---- the autumn layout ---------------------------------------------------------------------------------------------
// The question: a circle at the centre that stays empty while the claims land around it.
export const Q = { x: 960, y: 480, r: 105 };
export function question(g, { a = 1, ring = C.fg, glow = 0, label = 'P vs NP', sub = null, subA = 1 } = {}) {
  if (a <= 0) return;
  g.with((c) => { c.globalAlpha = a; c.fillStyle = '#0d1210'; c.beginPath(); c.arc(Q.x, Q.y, Q.r, 0, Math.PI * 2); c.fill(); });
  if (glow > 0) g.circle(Q.x, Q.y, Q.r + 10 + 8 * glow, { color: C.amber, width: 2, glow: 0, alpha: a * 0.5 * glow });
  g.circle(Q.x, Q.y, Q.r, { color: ring, width: 4, glow: 0, alpha: a });
  g.text(label, Q.x, Q.y + (sub ? -14 : 3), { size: 56, font: 'title', weight: 700, color: C.fg, alpha: a });
  if (sub) g.text(sub, Q.x, Q.y + 40, { size: 28, font: 'mono', weight: 700, color: C.muted, alpha: a * subA });
}

// The timeline, Oct 1 to Dec 31, 2026: day offsets from Oct 1.
export const TL = { y: 200, x0: 330, x1: 1590, days: 92 };
export const tx = (d) => TL.x0 + (TL.x1 - TL.x0) * d / TL.days;
export const DAY = { oct5: 4, oct6: 5, oct7: 6, lateOct: 26, nov20: 50, nov23: 53, nov24: 54 };
export function timeline(g, { a = 1, head = null, dots = [] } = {}) {
  if (a <= 0) return;
  g.line(TL.x0, TL.y, TL.x1, TL.y, { color: C.rule, width: 4, glow: 0, alpha: a });
  for (const [nm, d] of [['OCT', 0], ['NOV', 31], ['DEC', 61]]) {
    g.line(tx(d), TL.y - 12, tx(d), TL.y + 12, { color: C.muted, width: 2, glow: 0, alpha: a });
    g.text(nm, tx(d) + 16, TL.y - 34, { size: 28, font: 'mono', weight: 700, color: C.muted, align: 'left', alpha: a });
  }
  g.text('2026', TL.x1 + 22, TL.y + 1, { size: 28, font: 'mono', color: C.muted, align: 'left', alpha: a });
  for (const d of dots) if (d.a > 0) g.dot(tx(d.d), TL.y, 8, { color: d.color || C.amber, glow: 0, alpha: a * d.a });
  if (head != null) {
    const x = tx(head);
    g.with((c) => { c.globalAlpha = a; c.fillStyle = C.amber; c.beginPath(); c.moveTo(x, TL.y - 14); c.lineTo(x - 10, TL.y - 28); c.lineTo(x + 10, TL.y - 28); c.closePath(); c.fill(); });
  }
}

// The five claims, as the narration and the research dossier give them (pnp/tour/RESEARCH.md).
const CW = 560, CH = 214;
export const CARD = {
  // F0.6: Oct 6, OpenAI releases hundreds of results from one internal model (incl. Unique Games, L = BPL); some have
  // Lean certificates
  b1: { x: 60, y: 256, w: CW, d: DAY.oct6, date: 'OCT 6 · OPENAI', title: 'HUNDREDS OF RESULTS', detail: ['incl. Unique Games, L = BPL'],
    chips: [{ t: 'claimed', c: C.amber }, { t: 'some Lean-checked', c: C.green }] },
  // F0.9: Oct 5, 3SUM in O(n^1.9992) and all-pairs shortest paths in O(n^2.9995), key idea from an Anthropic model;
  // both broke half-century-old conjectures. The title comes in two parts (3SUM, then all-pairs shortest paths).
  b2: { x: 60, y: 492, w: CW, d: DAY.oct5, date: 'OCT 5 · ANTHROPIC MODEL', title: ['3SUM', ' · ALL-PAIRS SHORTEST PATHS'], detail: ['n', { sup: '1.9992' }, '    ·    n', { sup: '2.9995' }], ds: 40,
    chips: [{ t: 'claimed', c: C.amber }, { t: 'beat 50-year beliefs', c: C.fg }] },
  // F0.7: late Oct, OpenAI and Anthropic each claim 3-SAT faster than ETH allows; still far from polynomial
  b3: { x: 1300, y: 256, w: CW, d: DAY.lateOct, date: 'LATE OCT · BOTH LABS', title: 'FASTER 3-SAT', detail: ['would refute ETH, if it holds'],
    chips: [{ t: 'claimed', c: C.amber }, { t: 'still far from fast', c: C.fg }] },
  // F0.16: Nov 20, Levent Alpöge announces a Lean proof of the Generalized Riemann Hypothesis made with Anthropic
  // models, 17.4 million lines; the Lean community verified it independently. One row taller than the others.
  b4: { x: 1300, y: 492, w: CW, h: CH + 44, d: DAY.nov20, date: 'NOV 20 · ANTHROPIC MODELS', title: 'GENERALIZED RIEMANN HYPOTHESIS', detail: ['announced by Levent Alpöge'],
    detail2: '17.4 million lines of Lean', chips: [{ t: 'verified independently', c: C.green }] },
  // F0.10, F0.11, F0.13: Nov 23, Anthropic then OpenAI post proofs of VP ≠ VNP with Lean; no human has finished
  // checking; it does not imply P ≠ NP. Placed between b2 and b4 without touching them.
  b5: { x: 630, y: 652, w: 660, d: DAY.nov23, date: 'NOV 23 · ANTHROPIC, THEN OPENAI', title: 'VP ≠ VNP', detail: ['algebraic cousin · doesn’t imply P ≠ NP'],
    chips: [{ t: 'with Lean', c: C.green }, { t: 'human review under way', c: C.amber }] },
};
export const CARD_H = CH;
export const cardH = (k) => CARD[k].h || CH;
export const cardCentre = (k) => { const q = CARD[k]; return [q.x + q.w / 2, q.y + cardH(k) / 2]; };

// draw a claim card. rv: alpha per row [date, title, detail, chips..., extra], where extra is the second part of a
// two-part title (b2) or the second detail row (b4); land 0..1 slides it in; tint colours the bar.
export function card(g, k, { a = 1, rv = [1, 1, 1, 1, 1, 1], land = 1, tint = C.amber, dim = 1, date = null } = {}) {
  const q = CARD[k]; if (a <= 0) return;
  const y = q.y + 40 * (1 - land), A = a * land * dim, h = cardH(k), ex = rv[3 + q.chips.length] ?? 1;
  if (A <= 0) return;
  box(g, q.x, y, q.w, h, { a: A, fill: 'rgba(17,24,21,0.97)', stroke: C.rule, lw: 2 });
  box(g, q.x, y, 7, h, { a: A, fill: tint });
  const x = q.x + 30, iw = q.w - 56;
  g.text(date ?? q.date, x, y + 40, { size: 28, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: A * (rv[0] ?? 1) });
  if (Array.isArray(q.title)) {   // parts share one size, shrunk to fit the whole title
    const tw = g.measure(q.title.join(''), { size: 50, font: 'title', weight: 700 }), sz = Math.max(34, tw > iw ? 50 * iw / tw : 50);
    let tx0 = x;
    q.title.forEach((part, i) => { tx0 += g.text(part, tx0, y + 92, { size: sz, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: A * (i ? ex : rv[1] ?? 1) }); });
  } else fit(g, q.title, x, y + 92, iw, { size: 50, min: 34, color: C.fg, align: 'left', alpha: A * (rv[1] ?? 1) });
  rich(g, q.detail, x, y + 140 + (q.ds ? 4 : 0), { size: q.ds || 30, color: C.muted, alpha: A * (rv[2] ?? 1) });
  if (q.detail2) g.text(q.detail2, x, y + 184, { size: 30, font: 'sans', color: C.muted, align: 'left', alpha: A * ex });
  let cx = x;
  q.chips.forEach((ch, i) => { cx += chip(g, cx, y + h - 30, ch.t, { color: ch.c, a: A * (rv[3 + i] ?? 1) }) + 12; });
}
