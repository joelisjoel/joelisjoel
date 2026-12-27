// Chapter 0, "Two kinds of proof": the switch puzzle (SAT made concrete), checking vs finding, and 2^1000.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, backOut, clamp, lerp, rng } from '../../src/ease.js';
import { ground, fmt } from '../../src/series.js';
import { cover } from '../../src/covers.js';
import { toggle, tick, rrect, ln, pow, row, braceH, fade, layer } from './lib.js';

// --- the puzzle: 12 visible switches of the thousand, and five rules (a toy instance, not data) ---
const SW = { n: 12, x0: 240, dx: 106, y: 272 };
const swX = i => i < SW.n ? SW.x0 + i * SW.dx : SW.x0 + SW.n * SW.dx + 86;   // index 12 = switch 1,000
const swName = i => i < SW.n ? String(i + 1) : fmt(1000);
// rules: [switch number, wanted on?] — "4 on or 9 off" is the narration's example
const RULES = [[[4, 1], [9, 0]], [[1, 0], [7, 1]], [[2, 1], [4, 0], [12, 1]], [[9, 1], [3, 1]], [[7, 0], [11, 1]]];
const SOL = [1, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 0, 1];   // switches 1..12 and 1,000: satisfies every rule
const litTrue = (set, [v, on]) => (set[v - 1] ? 1 : 0) === on;
const ruleTrue = (set, r) => r.some(l => litTrue(set, l));
const RX = 330, RY = 492, RDY = 72;   // rule list: lamp at RX-60, text from RX

function switches(g, set, { alpha = 1, hot = [], appear = 1, k = null } = {}) {
  for (let i = 0; i <= SW.n; i++) {
    const a = clamp(appear * (SW.n + 1) - i) * alpha; if (a <= 0) continue;
    const x = swX(i), on = k ? k(i) : set[i];
    toggle(g, x, SW.y, on, { w: 62, h: 112, alpha: a, hot: hot.includes(i + 1) ? C.amber : null });
    g.text(swName(i), x, SW.y + 94, { size: 32, font: 'mono', weight: 700, color: hot.includes(i + 1) ? C.amber : C.muted, alpha: a });
  }
  const e = clamp(appear * (SW.n + 1) - SW.n + 0.5) * alpha;
  g.text('…', SW.x0 + SW.n * SW.dx + 2, SW.y, { size: 56, font: 'mono', weight: 700, color: C.muted, alpha: e });
}

// one rule as text; status: null (unknown), true, false. hot: highlight in amber.
function rule(g, r, k, { alpha = 1, status = null, hot = false, set = null, under = 0 } = {}) {
  if (alpha <= 0) return;
  const y = RY + k * RDY, size = 46;
  const lampC = status === null ? C.rule : status ? C.green : C.refuted;
  g.dot(RX - 56, y, 17, { color: lampC, glow: 0, alpha });
  if (status === null) g.circle(RX - 56, y, 17, { color: C.muted, width: 2, glow: 0, alpha: alpha * 0.8 });
  let x = RX;
  r.forEach((l, i) => {
    if (i) x += g.text('  or  ', x, y, { size, font: 'mono', color: C.muted, align: 'left', alpha });
    const s = `${l[0]} ${l[1] ? 'on' : 'off'}`;
    const lt = set && litTrue(set, l);
    const w = g.text(s, x, y, { size, font: 'mono', weight: 700, color: hot ? C.amber : C.fg, align: 'left', alpha });
    if (lt && under > 0) ln(g, x, y + 31, x + w, y + 31, { color: C.green, width: 5, alpha: alpha * under, p: under });
    x += w;
  });
  return x;
}

// a1: a thousand switches, a list of rules, "switch four on, or switch nine off", can every rule hold?
function puzzle(g, s) {
  ground(g, { grid: 0.4 });
  const t = s.lt;
  g.text('THE SWITCH PUZZLE', 120, 130, { size: 34, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: fade(t, 0), spacing: 4 });
  const off = new Array(SW.n + 1).fill(0);
  const hot = t > 3.65 && t < 5.6 ? [4, 9] : [];
  switches(g, off, { appear: seg(t, 0, 0.75), hot });
  // the 1,000 under the last switch gets a word as "a thousand" lands
  g.text('switches', swX(SW.n), SW.y + 132, { size: 28, font: 'sans', color: C.muted, alpha: fade(t, 1.55) });
  RULES.forEach((r, k) => rule(g, r, k, { alpha: fade(t, 2.4 + k * 0.18, 0.3), hot: k === 0 && t > 3.65 && t < 5.6 }));
  g.text('⋮', RX - 56, RY + RULES.length * RDY + 4, { size: 44, font: 'mono', color: C.muted, alpha: fade(t, 3.3) });
  // rule 1 points at its two switches
  const hp = easeOut(seg(t, 3.7, 4.6)) * (1 - seg(t, 5.4, 5.8));
  if (hp > 0) {
    for (const v of [4, 9]) {
      const sx = swX(v - 1);
      ln(g, sx, SW.y + 116, sx, RY - 38, { color: C.amber, width: 3, alpha: hp * 0.8, dash: [6, 8], p: hp });
    }
  }
  // can you set them so every rule holds?
  const q = backOut(seg(t, 5.9, 6.5));
  if (q > 0) {
    g.text('?', 1460, 610, { size: 250 * q, font: 'title', weight: 700, color: C.amber });
    g.text('every rule at once', 1460, 790, { size: 34, font: 'sans', color: C.muted, alpha: fade(t, 7.25) });
  }
}

// a2: checking: set the switches, read down the list (each rule lights green). Finding: the switches churn.
function check(g, s) {
  ground(g, { grid: 0.4 });
  const t = s.lt;
  g.text('THE SWITCH PUZZLE', 120, 130, { size: 34, font: 'mono', weight: 700, color: C.amber, align: 'left', spacing: 4 });
  const finding = t >= 3.85;
  // checking phase: switches flip into the answer, one after another
  const flipK = i => easeInOut(seg(t, 1.6 + i * 0.06, 1.85 + i * 0.06)) * SOL[i];
  // finding phase: a fresh random setting every 0.12 s
  let tryset;
  for (let a = 0; a < 50; a++) {   // a blind guess on a real instance almost never works: skip lucky all-green draws
    const R = rng(900 + 37 * Math.floor(t / 0.12) + a);
    tryset = Array.from({ length: SW.n + 1 }, () => R() < 0.5 ? 1 : 0);
    if (!RULES.every(r => ruleTrue(tryset, r))) break;
  }
  const set = finding ? tryset : SOL;
  switches(g, set, { k: finding ? (i => tryset[i]) : flipK });
  g.text('switches', swX(SW.n), SW.y + 132, { size: 28, font: 'sans', color: C.muted });
  // the read-down: an amber bar sweeps the list, each rule turns green as it passes
  const scan = seg(t, 2.45, 3.4);
  RULES.forEach((r, k) => {
    const passed = scan * RULES.length > k + 0.5;
    const status = finding ? ruleTrue(tryset, r) : passed ? true : null;
    rule(g, r, k, { status, set, under: finding ? 1 : passed ? easeOut(clamp(scan * RULES.length - k - 0.5) * 2) : 0 });
  });
  g.text('⋮', RX - 56, RY + RULES.length * RDY + 4, { size: 44, font: 'mono', color: C.muted });
  if (scan > 0 && scan < 1 && !finding) {
    const y = RY - 33 + scan * RULES.length * RDY;
    ln(g, RX - 90, y, RX + 800, y, { color: C.amber, width: 4, alpha: 0.9 });
  }
  // the right column: CHECK (quick, done) then FIND (?)
  const cx = 1460;
  if (!finding) {
    const a = fade(t, 0.1);
    g.text('CHECK', cx, 560, { size: 120, font: 'title', weight: 700, color: C.fg, alpha: a });
    g.text('read down the list', cx, 650, { size: 34, font: 'sans', color: C.muted, alpha: fade(t, 1.7) });
    const done = seg(t, 3.35, 3.7);
    if (done > 0) { tick(g, cx, 760, 84, { color: C.green, width: 12, p: easeOut(done) }); }
  } else {
    const a = fade(t, 3.85, 0.3);
    g.text('FIND', cx, 560, { size: 120, font: 'title', weight: 700, color: C.amber, alpha: a });
    const ok = RULES.filter(r => ruleTrue(tryset, r)).length;
    g.text(`${ok} of ${RULES.length} rules hold`, cx, 650, { size: 34, font: 'mono', color: ok === RULES.length ? C.green : C.muted, alpha: a });
    g.text('try again …', cx, 720, { size: 34, font: 'sans', color: C.muted, alpha: a * 0.8 });
  }
}

// 2^1000, the number of settings, computed exactly
const BIG = (2n ** 1000n).toString();
const NDIG = BIG.length;   // 302
const PERROW = 52, DIG = { size: 44, cw: 0, x0: 0, y0: 370, lh: 58 };

// a3a: two to the thousandth settings; its digits pour across the screen
const THOUSAND = layer(c => { for (let i = 0; i < 1000; i++) { const x = 130 + (i % 50) * 33.5, y = 180 + Math.floor(i / 50) * 33; c.strokeStyle = C.muted; c.globalAlpha = 0.8; c.lineWidth = 1.5; c.beginPath(); c.roundRect(x, y, 14, 25, 7); c.stroke(); c.fillStyle = C.tru; c.beginPath(); c.arc(x + 7, y + 18, 4.6, 0, 7); c.fill(); } });
function digits(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.lt;
  if (!DIG.cw) { DIG.cw = g.measure('0', { size: DIG.size, font: 'mono' }); DIG.x0 = (W - DIG.cw * PERROW) / 2; }
  g.text(`${fmt(1000)} switches`, W / 2, 112, { size: 36, font: 'mono', weight: 700, color: C.muted, alpha: fade(t, 0.0, 0.3) * (1 - fade(t, 1.0, 0.3)) });
  const crowd = (1 - 0.84 * seg(t, 1.05, 1.5)) * (1 - seg(t, 2.5, 3.3)); if (crowd > 0) g.with(c => { c.globalAlpha = crowd; c.drawImage(THOUSAND, 0, 0); });   // the thousand, before the number
  const k = backOut(seg(t, 1.1, 1.6));
  if (k > 0) {
    const size = 140 * k, sw = g.measure('settings', { size: 56, font: 'sans' });
    const pw = g.measure('2', { size, font: 'title', weight: 700 }) + g.measure(fmt(1000), { size: size * 0.55, font: 'title', weight: 700 }) + size * 0.04;
    const left = W / 2 - (pw + 36 + sw) / 2;
    pow(g, '2', fmt(1000), left, 236, { size, color: C.fg, expColor: C.amber, align: 'left' });
    g.text('settings', left + pw + 36, 252, { size: 56, font: 'sans', color: C.muted, align: 'left', alpha: fade(t, 1.8) });
  }
  // the pour: each digit slides in from the right and settles, left to right, row by row
  const p0 = 2.5, p1 = 3.6;
  g.with(c => {
    c.font = `400 ${DIG.size}px "IBM Plex Mono", monospace`; c.textBaseline = 'middle'; c.textAlign = 'left';
    for (let i = 0; i < NDIG; i++) {
      const ti = p0 + (p1 - p0) * i / NDIG, e = easeOut(seg(t, ti, ti + 0.35));
      if (e <= 0) break;
      const r = Math.floor(i / PERROW), col = i % PERROW;
      const x = DIG.x0 + col * DIG.cw + (1 - e) * 260, y = DIG.y0 + r * DIG.lh;
      c.globalAlpha = e; c.fillStyle = t > ti + 0.35 ? C.tru : C.amber;
      c.fillText(BIG[i], x, y);
    }
  });
  const rows = Math.ceil(NDIG / PERROW), bottom = DIG.y0 + (rows - 1) * DIG.lh + 34;
  const cnt = seg(t, 3.6, 3.9);
  if (cnt > 0) {
    braceH(g, DIG.x0, DIG.x0 + PERROW * DIG.cw, bottom + 8, { dir: 1, d: 28, color: C.amber, alpha: cnt });
    g.text(`more than ${Math.floor(NDIG / 100) * 100} digits: ${NDIG}`, W / 2, bottom + 92, { size: 64, font: 'title', weight: 700, color: C.amber, alpha: cnt });
  }
}

// a3b: trying them all, in order: the last switches flicker, switch 1 does not move for 2^999 tries
const TAIL = 12;   // the last 12 switches: 989 … 1,000
function odometer(g, s) {
  ground(g, { grid: 0.3 });
  const t = s.t, n = Math.floor(t * 15);   // one setting per tick
  g.text('TRY EVERY SETTING, IN ORDER', W / 2, 170, { size: 38, font: 'mono', weight: 700, color: C.amber, spacing: 3, alpha: fade(t, 0, 0.3) });
  const y = 430, xs = [];
  for (let i = 0; i < 2; i++) xs.push([230 + i * 112, i + 1, 0]);
  for (let j = 0; j < TAIL; j++) { const num = 1000 - (TAIL - 1 - j); xs.push([546 + j * 112, num, (n >> (TAIL - 1 - j)) & 1]); }
  xs.forEach(([x, num, on], i) => {
    const a = fade(t, i * 0.02, 0.25);
    toggle(g, x, y, on, { w: 66, h: 120, alpha: a, hot: num === 1 ? C.amber : null });
    g.text(fmt(num), x, y + 98, { size: 30, font: 'mono', weight: 700, color: num === 1 ? C.amber : C.muted, alpha: a });
  });
  g.text('…', 444, y, { size: 56, font: 'mono', weight: 700, color: C.muted });
  // the first switch's wait: 2^999 settings come before it ever turns on
  const a = easeOut(seg(t, 0.7, 1.2));
  braceH(g, 190, 270, y + 140, { dir: 1, d: 26, color: C.amber, alpha: a });
  row(g, [{ s: 'switch 1 first flips after ', font: 'sans' }], 150, y + 214, { size: 44, color: C.fg, alpha: a, align: 'left' });
  const w = g.measure('switch 1 first flips after ', { size: 44, font: 'sans' });
  const pw = pow(g, '2', '999', 150 + w + 6, y + 214, { size: 64, color: C.amber, alpha: a, align: 'left' });
  g.text('tries', 150 + w + pw + 22, y + 214, { size: 44, font: 'sans', color: C.fg, align: 'left', alpha: a });
  g.text('hopeless', W - 160, y + 214, { size: 72, font: 'title', weight: 700, color: C.amber, align: 'right', alpha: easeOut(seg(t, 1.2, 1.6)) });
}

export default {
  id: 'c0',
  shots: {
    t0: [cover(1)],
    a1: [puzzle],
    a2: [check],
    a3: [{ draw: digits, w: 5.1 }, { draw: odometer, w: 2.9 }],
  },
};
