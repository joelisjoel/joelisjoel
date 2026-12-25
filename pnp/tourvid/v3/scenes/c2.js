// EXISTS, BUT UNKNOWN: graph minors prove fast tests exist that nobody can write down; Knuth believes P = NP in that
// sense and that humans will never know the exponent; Levin's search would already be fast if P = NP, unprovably and
// uselessly; Vardi: the space of algorithms is large and barely explored.
import { W, H, C } from '../../src/tokens.js';
import { seg, easeOut, easeInOut, backOut, clamp, lerp, rng } from '../../src/ease.js';
import { ground, quote } from '../../src/series.js';
import { fin, box, power, cross, tick, net } from './lib.js';

// A face-down card: the back of one forbidden pattern nobody has seen.
function card(g, x, y, w, h, { alpha = 1, color = C.eq } = {}) {
  if (alpha <= 0) return;
  box(g, x, y, w, h, { fill: '#0f1722', stroke: color, width: 3, r: 12, alpha });
  box(g, x + 12, y + 12, w - 24, h - 24, { stroke: 'rgba(77,163,255,0.35)', width: 2, r: 8, alpha });
  g.text('?', x + w / 2, y + h / 2 + 4, { size: Math.round(h * 0.42), font: 'title', weight: 700, color: C.amber, alpha });
}

// c1: graph minor theory (Robertson–Seymour, F3.6): a family of networks closed under minors is defined by a finite
// list of forbidden patterns, each testable fast; so a fast test exists, but for most families nobody knows the list.
const SMALL = [
  { n: [[0, -70], [-60, 0], [60, 0], [-90, 70], [-30, 70], [30, 70], [90, 70]], e: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]] },   // a tree
  { n: Array.from({ length: 6 }, (_, i) => [80 * Math.cos(i * Math.PI / 3), 80 * Math.sin(i * Math.PI / 3)]), e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]] },   // a ring
  { n: [[-90, -45], [-30, -45], [30, -45], [90, -45], [-90, 45], [-30, 45], [30, 45], [90, 45]], e: [[0, 1], [1, 2], [2, 3], [4, 5], [5, 6], [6, 7], [0, 4], [1, 5], [2, 6], [3, 7]] },   // a ladder
  { n: [[0, 0], [0, -80], [76, -25], [47, 65], [-47, 65], [-76, -25]], e: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [3, 4]] },   // a wheel, in part
];
function minors(g, s) {
  ground(g);
  const t = s.lt;
  g.text('GRAPH MINOR THEORY', W / 2, 176, { size: 64, font: 'title', weight: 700, color: C.fg, alpha: fin(t, 2.5) });
  g.text('Robertson · Seymour', W / 2, 232, { size: 30, font: 'mono', color: C.muted, alpha: fin(t, 2.8) });
  // a family of networks
  g.text('a family of networks', 420, 316, { size: 30, font: 'mono', weight: 700, color: C.muted, alpha: fin(t, 0.3) });
  const spots = [[290, 460], [550, 460], [290, 690], [550, 690]];
  SMALL.forEach((G, i) => {
    const [cx, cy] = spots[i], a = fin(t, 0.4 + i * 0.25);
    net(g, G.n.map(([x, y]) => [cx + x, cy + y]), G.e, { color: C.fg, edge: C.muted, r: 9, width: 3, alpha: a, progress: seg(t, 0.4 + i * 0.25, 1.2 + i * 0.25) });
  });
  // the arrow into the test
  const ar = easeOut(seg(t, 3.4, 3.9));
  g.line(700, 575, 700 + 100 * ar, 575, { color: C.muted, width: 4, glow: 0, alpha: ar });
  if (ar > 0.9) g.path([[786, 560], [804, 575], [786, 590]], { color: C.muted, width: 4, glow: 0 });
  // the test: proved to exist
  const bx = 830, by = 300, bw = 970, bh = 540, ab = fin(t, 3.5);
  box(g, bx, by, bw, bh, { fill: 'rgba(15,28,43,0.6)', stroke: C.eq, width: 3, r: 14, alpha: ab, dash: [16, 10] });
  g.text('FAST TEST FOR THE FAMILY', bx + bw / 2, by + 56, { size: 48, font: 'title', weight: 700, color: C.eq, alpha: ab, spacing: 2 });
  const ex = fin(t, 4.7);
  tick(g, bx + bw / 2 - 150, by + 112, 16, { color: C.eq, width: 5, alpha: ex, progress: seg(t, 4.7, 5.0) });
  g.text('proved to exist', bx + bw / 2 + 20, by + 114, { size: 34, font: 'mono', weight: 700, color: C.fg, alpha: ex });
  // inside: the forbidden patterns, face down
  g.text('its forbidden patterns:', bx + 50, by + 190, { size: 30, font: 'mono', color: C.muted, align: 'left', alpha: fin(t, 5.8) });
  const cw = 150, chh = 200, gap = 32, n = 5, x0 = bx + (bw - (n * cw + (n - 1) * gap)) / 2;
  for (let i = 0; i < n; i++) {
    const d = easeOut(seg(t, 5.9 + i * 0.18, 6.4 + i * 0.18));
    card(g, x0 + i * (cw + gap), by + 230 - 40 * (1 - d), cw, chh, { alpha: d });
  }
  g.text('a finite list · nobody can write it down', bx + bw / 2, by + bh - 50, { size: 32, font: 'sans', weight: 700, color: C.amber, alpha: fin(t, 7.2) });
}

// c2a: Donald Knuth (2014): graph minors "tipped the balance" (F3.7). A balance with Not equal heavier; a
// face-down card lands on Equal's pan and tips it. Re-keyed Dec 25 to the re-voiced line: "said in 2014" ~1.0–1.8,
// "tipped the balance" ~2.3–3.34, "Knuth believes P equals NP" from 3.69; c2b "in that sense" to 6.07, "a fast method
// exists" 6.41–7.58, "nonconstructive" ~9.5–10.39. c3: "Knuth wrote" 1.10–1.75, the quote 2.11–4.87.
function balance(g, s) {
  ground(g);
  const t = s.lt, px = W / 2, py = 330, L = 440;
  const drop = easeIn2(seg(t, 1.3, 1.95));
  const th = lerp(0.16, -0.14, backOut(seg(t, 1.95, 2.8)));   // radians; positive: Not equal (right) is down
  g.text('DONALD KNUTH', W / 2, 176, { size: 64, font: 'title', weight: 700, color: C.fg, alpha: fin(t, 0.1) });
  g.text('2014', W / 2, 232, { size: 30, font: 'mono', color: C.muted, alpha: fin(t, 0.3) });
  // post and base
  g.line(px, py, px, 760, { color: C.muted, width: 8, glow: 0 });
  g.path([[px - 120, 780], [px, 744], [px + 120, 780]], { color: C.muted, width: 6, glow: 0, closed: true, fill: C.field });
  // beam
  const ex = Math.cos(th) * L, ey = Math.sin(th) * L;
  const A = [px - ex, py - ey], B = [px + ex, py + ey];
  g.line(A[0], A[1], B[0], B[1], { color: C.fg, width: 8, glow: 0 });
  g.dot(px, py, 14, { color: C.amber, glow: 0 });
  // pans hang straight down
  const hang = 190, pw = 260;
  const pan = ([x, y], lab, col, hot) => {
    g.line(x, y, x - pw / 2 + 20, y + hang, { color: C.muted, width: 2, glow: 0 });
    g.line(x, y, x + pw / 2 - 20, y + hang, { color: C.muted, width: 2, glow: 0 });
    g.with(c => { c.beginPath(); c.moveTo(x - pw / 2, y + hang); c.quadraticCurveTo(x, y + hang + 50, x + pw / 2, y + hang); c.closePath(); c.fillStyle = hot ? 'rgba(77,163,255,0.25)' : C.field; c.fill(); c.strokeStyle = col; c.lineWidth = 4; c.stroke(); });
    g.text(lab, x, y + hang + 80, { size: 48, font: 'mono', weight: 700, color: col });
    return y + hang;
  };
  const hot = fin(t, 3.75);
  const ay = pan(A, 'P = NP', C.eq, hot > 0.5);
  pan(B, 'P ≠ NP', C.neq, false);
  // the card falls onto Equal's pan
  const cw = 90, chh = 120, cy = lerp(110, ay - chh, drop);
  card(g, A[0] - cw / 2, cy, cw, chh, { alpha: fin(t, 0.2, 0.3) });
  g.text('graph minors', A[0] - cw / 2 - 150, cy + chh / 2, { size: 30, font: 'mono', weight: 700, color: C.amber, align: 'right', alpha: fin(t, 0.4) * (1 - fin(t, 3.0)) });
  g.text('“tipped the balance”', A[0], ay + 150, { size: 36, font: 'sans', weight: 700, color: C.amber, alpha: fin(t, 2.4) });
  g.text('Knuth believes P = NP', W / 2, 846, { size: 40, font: 'sans', weight: 700, color: C.eq, alpha: fin(t, 3.75) });
}
const easeIn2 = x => x * x;

// c2b: in what sense (F3.7): some number M and some algorithm solve every n-bit NP problem in n^M steps; "such a proof
// will almost surely be nonconstructive".
function exponent(g, s) {
  ground(g);
  const t = s.lt;
  g.text('every NP problem of size n, solved in', W / 2, 250, { size: 40, font: 'sans', color: C.muted, alpha: fin(t, 5.3) });
  const q = fin(t, 9.6, 0.5);
  const P = drawPow(g, W / 2 - 60, 450, 220, q);
  g.text('steps', P.x + P.bw + 4 + P.es * 0.75, 470, { size: 56, font: 'sans', weight: 700, color: C.fg, align: 'left', alpha: fin(t, 5.4) });
  g.text('a fast method exists', W / 2, 640, { size: 48, font: 'sans', weight: 700, color: C.eq, alpha: fin(t, 6.45) });
  const st = fin(t, 9.45, 0.35);
  if (st > 0) g.with(c => {
    c.translate(W / 2, 770); c.rotate(-0.04); c.globalAlpha = st;
    const w = 720; c.strokeStyle = C.amber; c.lineWidth = 5; c.strokeRect(-w / 2, -52, w, 104);
  });
  g.text('NONCONSTRUCTIVE', W / 2, 772, { size: 72, font: 'title', weight: 700, color: C.amber, alpha: st, spacing: 6 });
  g.text('Knuth, 2014', W / 2 + 360, 850, { size: 28, font: 'mono', color: C.muted, align: 'right', alpha: fin(t, 6.6) });
}
// n^M, with M turning into a question mark: q 0..1
function drawPow(g, cx, cy, size, q, { alpha = 1, mColor = C.fg } = {}) {
  const bw = g.measure('n', { size, font: 'mono', weight: 700 }), es = Math.round(size * 0.62);
  const x = cx - bw / 2 - es * 0.3;
  g.text('n', x, cy, { size, font: 'mono', weight: 700, color: C.fg, align: 'left', alpha });
  g.text('M', x + bw + 4, cy - size * 0.42, { size: es, font: 'mono', weight: 700, color: mColor, align: 'left', alpha: alpha * (1 - q) });
  g.text('?', x + bw + 4, cy - size * 0.42, { size: es, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: alpha * q });
  return { x, bw, es };
}

// c3: about its exponent Knuth wrote "I also think human beings will never know such a value." (F3.7)
function never(g, s) {
  ground(g);
  const t = s.lt;
  const { x, bw, es } = drawPow(g, W / 2, 270, 150, fin(t, 2.1, 0.5), { mColor: C.amber });
  const mx = x + bw + 4 + es * 0.3, my = 270 - 150 * 0.42;
  const a = fin(t, 0.2);
  g.circle(mx, my, 50, { color: C.amber, width: 3, glow: 0, alpha: a, progress: seg(t, 0.2, 0.8) });
  g.text('its exponent', mx + 76, my, { size: 34, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: fin(t, 0.4) });
  quote(g, 'I also think human beings will never know such a value.', 'DONALD KNUTH · 2014', { x: 300, y: 480, w: 1340, size: 60, p: seg(t, 2.05, 4.85) });
}

// c4: Levin's universal search (F3.13): run every program side by side, each with a share of the time, and check each
// answer it offers (checking is fast). If P = NP this one program finds satisfying settings fast whenever they exist;
// nobody could prove how fast, and it is "completely impractical".
const LANES = 8, LY0 = 340, LDY = 58, TX0 = 360, TX1 = 1300, CKX = 1560;
const WIN = 5;   // the lane whose answer checks out (any one would do: nobody knows which)
const RATE = Array.from({ length: LANES }, (_, k) => 1.6 * Math.pow(0.68, k));
function levin(g, s) {
  ground(g);
  const t = s.lt, t0 = 3.6, tw = 7.0;
  g.text('LEONID LEVIN', 120, 180, { size: 64, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: fin(t, 0.1) });
  g.text('universal search', 120, 236, { size: 32, font: 'mono', color: C.muted, align: 'left', alpha: fin(t, 0.4) });
  const ia = fin(t, 2.0);
  box(g, W - 120 - 300, 146, 300, 80, { fill: C.bg, stroke: C.amber, width: 3, r: 8, alpha: ia });
  g.text('IF P = NP', W - 120 - 150, 188, { size: 48, font: 'title', weight: 700, color: C.amber, alpha: ia, spacing: 3 });
  const la = fin(t, 3.5), won = t >= tw ? 1 : 0;
  g.text('every program, each with a share of the time', TX0, LY0 - 52, { size: 28, font: 'mono', color: C.muted, align: 'left', alpha: la });
  g.text('CHECK', CKX, LY0 - 52, { size: 30, font: 'mono', weight: 700, color: C.muted, alpha: la });
  for (let k = 0; k < LANES; k++) {
    const y = LY0 + k * LDY, a = fin(t, 3.5 + k * 0.08, 0.3);
    const dim = won && k !== WIN ? 0.4 : 1;
    g.text(`program ${k + 1}`, TX0 - 24, y, { size: 28, font: 'mono', color: won && k === WIN ? C.eq : C.muted, align: 'right', alpha: a * dim });
    box(g, TX0, y - 16, TX1 - TX0, 32, { fill: C.field, stroke: C.rule, width: 2, r: 6, alpha: a });
    // progress through its current attempt; each time it fills, it offers an answer to the checker
    let ph = Math.max(0, Math.min(t, tw) - t0) * RATE[k];   // the search stops once an answer checks
    if (k === WIN) ph = Math.max(0, Math.min(1, (t - t0) / (tw - t0)));   // its first answer arrives at tw
    const f = k === WIN && t >= tw ? 1 : ph % 1, nDone = Math.floor(ph);
    const col = k === WIN && won ? C.eq : C.fg;
    if (a > 0) box(g, TX0 + 3, y - 12, (TX1 - TX0 - 6) * f, 24, { fill: col, r: 4, alpha: a * (k === WIN && won ? 0.9 : 0.55) * dim });
    // the last answer it offered: wrong ones get a cross that fades
    if (k !== WIN && nDone >= 1) {
      const since = (ph - nDone) / RATE[k] + Math.max(0, t - tw);
      const fade = clamp(1 - since / 0.7);
      if (fade > 0) {
        g.line(TX1 + 10, y, lerp(TX1 + 10, CKX - 30, clamp(since / 0.2)), y, { color: C.muted, width: 2, glow: 0, alpha: fade * 0.6 * dim });
        cross(g, CKX, y, 12, { color: C.refuted, width: 4, alpha: fade * dim });
      }
    }
  }
  // the answer that checks: a satisfying setting
  const wy = LY0 + WIN * LDY, wa = fin(t, tw, 0.3);
  if (wa > 0) {
    g.line(TX1 + 10, wy, CKX - 30, wy, { color: C.eq, width: 3, glow: 0, alpha: wa });
    tick(g, CKX, wy, 16, { color: C.eq, width: 6, alpha: wa, progress: seg(t, tw, tw + 0.3) });
    g.text('satisfying', CKX + 34, wy - 2, { size: 28, font: 'mono', weight: 700, color: C.eq, align: 'left', alpha: fin(t, tw + 0.3) });
  }
  g.text('⋮', TX0 - 90, LY0 + LANES * LDY - 6, { size: 40, font: 'mono', weight: 700, color: C.muted, alpha: fin(t, 4.2) });
  // the whole stack is one program you could write today
  const br = fin(t, 4.4);
  g.with(c => { c.globalAlpha = br; c.strokeStyle = C.amber; c.lineWidth = 4; c.beginPath(); c.moveTo(TX0 - 230, LY0 - 26); c.lineTo(TX0 - 250, LY0 - 26); c.lineTo(TX0 - 250, LY0 + (LANES - 1) * LDY + 26); c.lineTo(TX0 - 230, LY0 + (LANES - 1) * LDY + 26); c.stroke(); });
  const b1 = br * (1 - fin(t, 8.6, 0.3)), b2 = fin(t, 8.7) * (1 - fin(t, 10.2, 0.3));
  g.text('all of them, interleaved: one program you could write today', W / 2, 852, { size: 34, font: 'sans', weight: 700, color: C.amber, alpha: b1 });
  g.text('how fast? nobody could prove it', W / 2, 852, { size: 38, font: 'sans', weight: 700, color: C.amber, alpha: b2 });
  // useless in practice
  const u = fin(t, 10.35, 0.3);
  if (u > 0) {
    g.with(c => { c.translate(820, 560); c.rotate(-0.06); c.globalAlpha = u; c.fillStyle = 'rgba(9,12,11,0.88)'; c.fillRect(-470, -70, 940, 140); c.strokeStyle = C.neq; c.lineWidth = 6; c.strokeRect(-470, -70, 940, 140); });
    g.with(c => { c.translate(820, 562); c.rotate(-0.06); g.text('USELESS IN PRACTICE', 0, 0, { size: 84, font: 'title', weight: 700, color: C.neq, alpha: u, spacing: 4 }); });
  }
}

// c5: Moshe Vardi (2012 poll, F3.9): "The space of algorithms is very large and we are only at the beginning of its
// exploration." A dark field of possible algorithms; the camera pulls back from the small lit patch we have explored.
const FIELD = (() => {
  const R = rng(3303), pts = [];
  for (let i = 0; i < 3200; i++) pts.push([(R() * 2 - 1) * 3800, (R() * 2 - 1) * 2200, 0.15 + R() * 0.35, 2 + R() * 1.5]);
  return pts;
})();
const PATCH = [-2150, 680], PR = 230;
const KNOWN = (() => {
  const R = rng(77), pts = [];
  for (let i = 0; i < 260; i++) { const a = R() * Math.PI * 2, r = PR * Math.sqrt(R()) * (0.8 + 0.2 * Math.cos(3 * a)); pts.push([PATCH[0] + r * Math.cos(a), PATCH[1] + r * Math.sin(a) * 0.85]); }
  return pts;
})();
const LEVIN = [PATCH[0] + 175, PATCH[1] - 20];
const Z0 = 1.0, Z1 = 0.29, AT0 = [720, 500];   // start: the patch at AT0, one world unit per pixel; end: the whole field
function space(g, s) {
  g.clear(C.bg);
  const t = s.lt, m = easeInOut(seg(t, 3.4, 6.9));
  const z = Math.exp(lerp(Math.log(Z0), Math.log(Z1), m));
  const cx = lerp(PATCH[0] + (W / 2 - AT0[0]) / Z0, 0, m), cy = lerp(PATCH[1] + (H / 2 - AT0[1]) / Z0, 0, m);
  const sx = x => W / 2 + (x - cx) * z, sy = y => H / 2 + (y - cy) * z;
  g.with(c => {
    c.fillStyle = C.muted;
    for (const [x, y, a, r] of FIELD) {
      const X = sx(x), Y = sy(y);
      if (X < -5 || X > W + 5 || Y < -5 || Y > H + 5) continue;
      c.globalAlpha = a; c.beginPath(); c.arc(X, Y, r, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = C.fg; c.globalAlpha = 0.85;
    const r = lerp(3.6, 2.2, m);
    for (const [x, y] of KNOWN) { c.beginPath(); c.arc(sx(x), sy(y), r, 0, Math.PI * 2); c.fill(); }
  });
  const near = 1 - fin(t, 3.3, 0.4);
  g.text('algorithms we know', sx(PATCH[0]), sy(PATCH[1]) - PR * z - 46, { size: 34, font: 'mono', weight: 700, color: C.fg, alpha: fin(t, 0.3) * near });
  // Levin's search is one of them: if P = NP it is already fast (F3.13), and still useless
  const lx = sx(LEVIN[0]), ly = sy(LEVIN[1]);
  g.circle(lx, ly, lerp(14, 6, m), { color: C.eq, width: 3, glow: 0, fill: C.eq });
  const la = fin(t, 0.6) * near;
  g.line(lx + 18, ly, sx(PATCH[0]) + PR * z + 40, ly, { color: C.eq, width: 2, glow: 0, alpha: la });
  g.text("Levin's search", sx(PATCH[0]) + PR * z + 56, ly - 22, { size: 36, font: 'mono', weight: 700, color: C.eq, align: 'left', alpha: la });
  g.text('if P = NP: fast, and useless', sx(PATCH[0]) + PR * z + 56, ly + 24, { size: 30, font: 'mono', color: C.fg, align: 'left', alpha: fin(t, 1.2) * near });
  g.text('MOSHE VARDI', 120, 176, { size: 64, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: fin(t, 3.4) });
  g.text('2012 poll', 120, 232, { size: 30, font: 'mono', color: C.muted, align: 'left', alpha: fin(t, 3.6) });
  g.text('the space of algorithms', W / 2 + 300, 420, { size: 52, font: 'title', weight: 700, color: C.muted, alpha: fin(t, 5.2), spacing: 3 });
  // the explored patch, ringed
  const ra = fin(t, 7.0);
  if (ra > 0) {
    g.circle(sx(PATCH[0]), sy(PATCH[1]), PR * z * 1.3, { color: C.amber, width: 4, glow: 0, alpha: ra, progress: seg(t, 7.0, 7.6) });
    g.text('explored so far', sx(PATCH[0]) + PR * z * 1.3 + 24, sy(PATCH[1]), { size: 36, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: fin(t, 7.4) });
  }
}

export default {
  id: 'c2',
  shots: {
    c1: [minors],
    c2: [{ draw: balance, w: 5.2 }, { draw: exponent, w: 6.8 }],
    c3: [never],
    c4: [levin],
    c5: [space],
  },
};
