// The tug of war field exactly as the page draws it (pages/tug_v2.html, joelisjoel.org/projects/pnp/tug/): the record of
// Dec 12, the same zones, the same places, the same sizes and colors. No place is random: height is the claim's place in
// OpenGoat's record, distance to the middle is our score (pages/tug_v2.sources.md, "What each mark shows").
// Scenes call draw(g, { cam, tau, lit, dim, a }) as a pure function of time; at(u, cam) gives a claim's place on screen.
// Data: data/field_1212.json and data/tug_hist_1212.json (pipeline/build_tug_people.py, from the page's own files).
import { W, H, C } from './tokens.js';
import { clamp, lerp } from './ease.js';

export const D = await (await fetch('../data/field_1212.json', { cache: 'no-store' })).json();
const HI = await (await fetch('../data/tug_hist_1212.json', { cache: 'no-store' })).json();
export const COL = { '-1': C.eq, '1': C.neq, '0': C.tru };
export const L = { x0: 40, x1: 1880, y0: 196, y1: 700, ty0: 748, ty1: 852 };   // the home camera shows these 1:1
export const HOME = { x: 960, y: 540, z: 1 };
const Z = { field: [0.04, 0.53], end: [0.56, 0.79], stands: [0.82, 0.99] };
export const X = (s, d) => L.x0 + (0.5 + s * 0.5 * d) * (L.x1 - L.x0);
const at0 = (cat, a, v) => cat === 'field' ? Z.field[0] + (Z.field[1] - Z.field[0]) * (1 - a) : cat === 'parked' ? 0.47 + 0.06 * (1 - a)
  : cat === 'endzone' ? Z.end[0] + (Z.end[1] - Z.end[0]) * (1 - Math.min(1, v / 0.6)) : Z.stands[0];
const LIVE = new Set(['field', 'parked', 'endzone']), smooth = t => t * t * (3 - 2 * t);
const top = L.y0 + 0.02 * (L.y1 - L.y0), bot = L.y0 + 0.98 * (L.y1 - L.y0);

export const S = { '-1': [], '1': [], '0': [] };
for (const s of ['-1', '1', '0']) { const R = D.sides[s].rows, n = R.length;
  R.forEach((r, k) => S[s].push({ s: +s, k, c: (k + 0.5) / n, cat: D.cats[r[0]], st: r[1], v: r[2] / 1000, a: r[3] / 1000, deps: r[4] || [], p: 1 })); }
export const U = [...S['0'], ...S['-1'], ...S['1']];
for (const s of ['-1', '1']) HI.sides[s].track.forEach((tr, k) => { S[s][k].tr = tr; S[s][k].hd = HI.sides[s].deps[k] || null; });
HI.sides['0'].born.forEach((b, k) => { S['0'][k].bm = b; });
for (const u of U) Object.assign(u, { fcat: u.cat, fv: u.v, fa: u.a, fdeps: u.deps });
export const END = Math.round((HI.end - HI.start) / 60);   // minutes from the split (Dec 7) to the snapshot (Dec 12)
const KEYM = HI.keys.map(t => (t - HI.start) / 60);
export const CNT = { '-1': {}, '1': {}, '0': {} };
export const claims = () => ['-1', '1'].reduce((a, s) => a + S[s].reduce((n, u) => n + (u.cat !== 'unborn'), 0), 0);
export const when = m => new Date((HI.start + m * 60) * 1000).toLocaleString('en-US', { timeZone: 'America/Los_Angeles', month: 'long', day: 'numeric' });

// seats in the stands and in Truth's block: the largest square that lets the longest row fit (the page's rule), worked out once
const seat = {};
for (const s of [-1, 1]) { const lane = (Z.stands[1] - Z.stands[0]) / 2 * (L.x1 - L.x0); let q = 6, rows, max;
  do { q -= 0.25; rows = Math.floor((bot - top) / q); const len = new Uint16Array(rows); for (const u of S[s]) if (!LIVE.has(u.fcat)) len[Math.floor(u.c * rows)]++; max = Math.max(...len); } while (max * q > lane);
  seat[s] = { q, rows }; }
{ let q = 8, rows; do { q -= 0.25; rows = Math.ceil(S['0'].length / Math.floor((L.x1 - L.x0) / q)); } while (rows * q > L.ty1 - L.ty0); seat[0] = { q, rows }; }

let NOW = NaN;
export function setTime(m, tr = 90) {
  if (m === NOW) return; NOW = m;
  for (const s of ['-1', '1', '0']) CNT[s] = {};
  for (const u of U) {
    if (m === null) { u.cat = u.fcat; u.v = u.fv; u.a = u.fa; u.deps = u.fdeps; u.p = 1; }
    else if (!u.s) u.cat = u.bm <= m ? 'truth' : 'unborn';
    else {
      const t = u.tr; let lo = 0, hi = t.length / 4 - 1, i = -1;
      while (lo <= hi) { const mid = (lo + hi) >> 1; if (t[mid * 4] <= m) { i = mid; lo = mid + 1; } else hi = mid - 1; }
      if (i < 0 || t[i * 4 + 1] === 0) { u.cat = 'unborn'; u.deps = []; }
      else {
        const c = t[i * 4 + 1], val = t[i * 4 + 2], h = t[i * 4 + 3]; u.cat = HI.cats[c];
        if (c === 1 || c === 2) { u.v = h / 100; u.a = val / 100; } else { u.v = c === 3 ? val / 100 : 0; u.a = 0; }
        const age = m - t[i * 4], from = i > 0 ? t[(i - 1) * 4 + 1] : 0, was = i > 0 ? t[(i - 1) * 4 + 2] / 100 : 0;
        u.p = age < tr && from !== 0 ? smooth(Math.max(0, age) / tr) : 1; if (u.p < 1) u.d0 = at0(HI.cats[from], was, was);
        u.deps = u.cat === 'field' && u.hd ? u.hd : [];
      }
    }
    CNT[u.s][u.cat] = (CNT[u.s][u.cat] || 0) + 1;
  }
  for (const s of ['-1', '1']) { const { q, rows } = seat[s], len = new Uint16Array(rows);
    for (const u of S[s]) if (LIVE.has(u.cat)) { const d = at0(u.cat, u.a, u.v); u.x = X(+s, u.p < 1 ? u.d0 + (d - u.d0) * u.p : d); u.y = top + u.c * (bot - top); }
    for (const c of ['stands', 'refuted', 'withdrawn']) for (const u of S[s]) { if (u.cat !== c) continue; const r = Math.floor(u.c * rows);
      u.y = top + (r + 0.5) * q; u.x = X(+s, Z.stands[0]) + s * (len[r]++ + 0.5) * q; if (u.p < 1) { const a = X(+s, u.d0); u.x = a + (u.x - a) * u.p; } } }
  for (const u of S['0']) { u.x = L.x0 + (Math.floor(u.k / seat[0].rows) + 0.5) * seat[0].q; u.y = L.ty0 + (u.k % seat[0].rows + 0.5) * seat[0].q; }
}
setTime(null);
export function pullAt(s, m) {
  if (m === null) return D.sides[s].pull;
  const P = HI.sides[s].pull; let k = 0; while (k < KEYM.length - 2 && KEYM[k + 1] <= m) k++;
  return lerp(P[k], P[Math.min(k + 1, P.length - 1)], clamp((m - KEYM[k]) / (KEYM[k + 1] - KEYM[k])));
}
// the knot sits at each side's share of the pull; the rope's ends are 0.2725 of the width from the middle
export const knotX = (m = null) => { const e = pullAt('-1', m), n = pullAt('1', m); return L.x0 + (0.5 + (e + n ? (n - e) / (n + e) : 0) * 0.2725) * (L.x1 - L.x0); };
export const ROPE = { y: L.y0 + 0.5 * (L.y1 - L.y0), x0: X(-1, 0.545), x1: X(1, 0.545) };

export const camMix = (a, b, p) => ({ x: lerp(a.x, b.x, p), y: lerp(a.y, b.y, p), z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), p)) });
export const at = (u, cam = HOME) => [(u.x - cam.x) * cam.z + W / 2, (u.y - cam.y) * cam.z + H / 2];

// tau: a minute of the replay, or null for the snapshot. lit: claims shown at full strength while the rest fall to `dim`.
// boost: how much larger than on the page the marks are drawn (the video is watched on phones).
// a: layers { links, truth, ground, rope, zones }. dimBy: per side, for a scene about one side.
export function draw(g, { cam = HOME, tau = null, lit = null, dim = 0.14, a = {}, side = {}, boost = 1.25, ropeAlpha = 0 } = {}) {
  setTime(tau);
  const c = g.ctx, z = cam.z, A = { links: 1, truth: 1, zones: 1, all: 1, ...a }, k = boost * Math.pow(z, 0.7);
  const sx = x => (x - cam.x) * z + W / 2, sy = y => (y - cam.y) * z + H / 2, SA = { '-1': 1, '1': 1, '0': 1, ...side };
  g.clear(C.bg); c.save();
  const rect = (x0, y0, x1, y1, f, al = 1) => { c.globalAlpha = al; c.fillStyle = f; c.fillRect(sx(Math.min(x0, x1)), sy(y0), Math.abs(x1 - x0) * z, (y1 - y0) * z); };
  if (A.zones > 0) {
    for (const s of [-1, 1]) for (const [d0, d1, f] of [[0, 0.545, '#141a17'], [0.545, 0.805, s < 0 ? C.eqZone : C.neqZone], [0.805, 1, C.stands]]) rect(X(s, d0), L.y0 - 6, X(s, d1), L.y1 + 6, f, A.zones);
    if (A.truth > 0) rect(L.x0, L.ty0 - 8, L.x1, L.ty1 + 8, C.shelf, A.zones * A.truth);
    c.globalAlpha = 0.18 * A.zones; c.strokeStyle = C.fg; c.setLineDash([5 * z, 8 * z]); c.lineWidth = 1.4; c.beginPath(); c.moveTo(sx(960), sy(L.y0)); c.lineTo(sx(960), sy(L.y1)); c.stroke(); c.setLineDash([]);
  }
  const on = u => !lit || lit.has(u), vis = (x, y, p = 20) => x > -p && x < W + p && y > -p && y < H + p;
  // links: each open claim to what it rests on; brighter for a stronger claim
  if (A.links > 0) for (const s of [-1, 1]) { c.strokeStyle = COL[s]; c.lineWidth = 0.7 * Math.sqrt(z) * boost;
    for (const u of S[s]) { if (u.cat !== 'field' || !u.deps.length) continue; const al = (0.025 + 0.1 * u.v) * A.links * SA[s] * (on(u) ? 1 : dim); if (al < 0.003) continue;
      c.globalAlpha = al; c.beginPath(); const x = sx(u.x), y = sy(u.y); for (const d of u.deps) { const w = S[s][d]; if (!w || !LIVE.has(w.cat)) continue; c.moveTo(x, y); c.lineTo(sx(w.x), sy(w.y)); } c.stroke(); } }
  // marks, faint first, as the page orders them; batched by color and strength
  const sq = (list, col, al, q) => { if (al <= 0) return; c.globalAlpha = al; c.fillStyle = col; const w = Math.max(1, q * 0.72 * z); c.beginPath(); for (const u of list) { const x = sx(u.x), y = sy(u.y); if (vis(x, y)) c.rect(x - w / 2, y - w / 2, w, w); } c.fill(); };
  if (A.truth > 0 && SA['0'] > 0) { const al = A.truth * SA['0'] * (lit ? dim * 2 : 1), T = S['0'].filter(u => u.cat === 'truth'); sq(T.filter(u => u.st === 0), C.tru, 0.42 * al, seat[0].q); sq(T.filter(u => u.st !== 0), C.amber, al, seat[0].q); }
  for (const pass of lit ? [false, true] : [true]) for (const s of [-1, 1]) {
    const m = A.all * SA[s] * (pass ? 1 : dim), P = lit ? S[s].filter(u => on(u) === pass) : S[s], q = seat[s].q;
    sq(P.filter(u => u.cat === 'withdrawn'), C.muted, 0.4 * m, q); sq(P.filter(u => u.cat === 'stands'), COL[s], 0.75 * m, q); sq(P.filter(u => u.cat === 'refuted'), '#ffffff', 0.95 * m, q);
    c.fillStyle = COL[s]; for (const u of P) if (u.cat === 'endzone') { const x = sx(u.x), y = sy(u.y); if (!vis(x, y)) continue; const h = Math.min(1, u.v / 0.6); c.globalAlpha = (0.25 + 0.6 * h) * m; c.beginPath(); c.arc(x, y, (0.9 + 1.2 * h) * k, 0, 7); c.fill(); }
    c.strokeStyle = COL[s]; c.lineWidth = 0.8 * k; c.globalAlpha = 0.45 * m; for (const u of P) if (u.cat === 'parked') { const x = sx(u.x), y = sy(u.y); if (!vis(x, y)) continue; c.beginPath(); c.arc(x, y, 2 * k, 0, 7); c.stroke(); }
    for (const u of P) if (u.cat === 'field') { const x = sx(u.x), y = sy(u.y), h = u.v; if (!vis(x, y, 60)) continue;
      if (h > 0.35) { c.globalAlpha = (0.12 + 0.25 * h) * m; c.fillStyle = COL[s]; c.beginPath(); c.arc(x, y, (4 + 9 * h) * k, 0, 7); c.fill(); }
      c.globalAlpha = (0.55 + 0.45 * h) * m; c.fillStyle = h > 0.5 ? '#ffffff' : COL[s]; c.beginPath(); c.arc(x, y, (1.4 + 3.6 * h) * k, 0, 7); c.fill(); }
  }
  c.restore();
  if (ropeAlpha > 0) rope(g, cam, { tau, alpha: ropeAlpha });
}
// the page's rope and knot
export function rope(g, cam = HOME, { tau = null, alpha = 1, size = 1, x = null } = {}) {
  const z = cam.z, sx = v => (v - cam.x) * z + W / 2, y = (ROPE.y - cam.y) * z + H / 2, kx = sx(x ?? knotX(tau)), hw = 86 * size, hh = 32 * size;
  g.line(sx(ROPE.x0), y, sx(ROPE.x1), y, { color: C.amber, width: 5 * size, glow: 0, alpha: 0.85 * alpha });
  g.with(c => { c.globalAlpha = alpha; c.fillStyle = C.bg; c.strokeStyle = C.amber; c.lineWidth = 4 * size; c.beginPath(); c.roundRect(kx - hw, y - hh, hw * 2, hh * 2, hh); c.fill(); c.stroke(); });
  g.text('P ?= NP', kx, y + 3 * size, { size: Math.min(44, 44 * 146 / g.measure('P ?= NP', { size: 44, font: 'title', weight: 700 })) * size, font: 'title', weight: 700, color: C.fg, alpha });
  return [kx, y];
}
