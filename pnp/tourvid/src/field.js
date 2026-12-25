// The tug-of-war field, drawn from the same data and the same placement rules as the page (pnp/pages/tug_v2.html):
// Equal on the left, Not equal on the right, open lemmas on the field placed by how far they reach toward the question,
// proved lemmas still in service in the end zones, retired ones in the stands behind, Truth in a band below.
// Scenes call draw(g, { cam, a, side, grow, lean, hi, dim }) as a pure function of time.
import { W, H, C, FONT } from './tokens.js';
import { clamp, lerp } from './ease.js';

export const D = await (await fetch('../data/tug_v2.json', { cache: 'no-store' })).json();
// statements of lemmas the snapshot keeps no title for (refuted, withdrawn), fetched for the stories: data/titles_extra.json
try { Object.assign(D.titles, await (await fetch('../data/titles_extra.json', { cache: 'no-store' })).json()); } catch (e) { /* optional */ }
const CAT = ['field', 'parked', 'endzone', 'stands', 'refuted', 'withdrawn', 'truth'];
const STW = ['proved', 'conjecture', 'in work', 'refuted', 'blocked', 'withdrawn'];
export const SIDE = { '-1': 'Equal', '1': 'Not equal', '0': 'Truth' };
export const E = D.sides['-1'], N = D.sides['1'], T = D.sides['0'];
export const LEAN = (N.pull - E.pull) / (N.pull + E.pull);
const hash = (a, b) => { let x = Math.imul(a + 1, 73856093) ^ Math.imul(b + 7, 19349663); x = Math.imul(x ^ (x >>> 16), 0x45d9f3b); x = Math.imul(x ^ (x >>> 16), 0x45d9f3b); return ((x ^ (x >>> 16)) >>> 0) / 4294967296; };

// world layout: the home camera shows it 1:1 on the 1920x1080 frame
export const L = { x0: 60, x1: 1860, y0: 184, y1: 690, ty0: 744, ty1: 884 };
export const ZD = { field: [0, 0.545], end: [0.545, 0.805], stands: [0.805, 1] };
export const along = (s, d) => 0.5 + s * 0.5 * d;
export const X = (A) => L.x0 + A * (L.x1 - L.x0);
export const Y = (c) => L.y0 + c * (L.y1 - L.y0);
export const HOME = { x: 960, y: 540, z: 1 };

function depth(u) {
  if (u.cat === 'field') return 0.04 + 0.49 * (1 - u.a) * (0.92 + 0.08 * u.j1);
  if (u.cat === 'parked') return 0.47 + 0.06 * u.j1;
  if (u.cat === 'endzone') return 0.575 + 0.215 * (1 - Math.min(1, u.v / 0.6)) * (0.85 + 0.15 * u.j1) - 0.015 * u.j3;
  return 0.82 + 0.17 * u.j1;
}
export const U = [], byId = new Map();
for (const s of ['-1', '1', '0']) {
  const sd = D.sides[s];
  sd.rows.forEach((r, k) => {
    const u = { s: +s, k, id: sd.ids[k], cat: CAT[r[0]], st: r[1], v: r[2] / 1000, a: r[3] / 1000, dk: r[4] || [], j1: hash(+s + 2, k), j2: hash(k, +s + 5), j3: hash(k + 11, +s + 31) };
    if (u.cat === 'truth') { u.wx = L.x0 + u.j1 * (L.x1 - L.x0); u.wy = L.ty0 + u.j2 * (L.ty1 - L.ty0); }
    else { u.d = depth(u); u.wx = X(along(u.s, u.d)); u.wy = Y(0.04 + 0.92 * u.j2); }
    U.push(u); byId.set(u.id, u);
  });
}
const bySideK = { '-1': [], '1': [], '0': [] };
for (const u of U) bySideK[u.s][u.k] = u;
for (const u of U) u.deps = u.cat === 'field' ? u.dk.map((k) => bySideK[u.s][k]).filter((w) => w && w.cat !== 'stands') : [];

// ---- the replay (data/tug_hist.json, pipeline/build_tug_history.py): every unit's moves from the split to the snapshot.
// A moment is given in minutes since HI.start (Dec 7, 07:00 UTC). setTime(m, tr) puts every unit where it was then; a
// unit that changed place less than tr minutes before m is shown on its way. setTime(null) restores the snapshot.
export const HI = await (await fetch('../data/tug_hist.json', { cache: 'no-store' })).json();
const HC = HI.cats;                                  // unborn field parked endzone stands refuted withdrawn truth
export const H_END = Math.round((HI.end - HI.start) / 60);
const KEYM = HI.keys.map((t) => (t - HI.start) / 60);
for (const s of ['-1', '1']) HI.sides[s].track.forEach((tr, k) => { const u = bySideK[s][k]; u.tr = tr; const d = HI.sides[s].deps[k]; u.hd = d ? d.map((i) => bySideK[s][i]) : null; });
HI.sides['0'].born.forEach((b, k) => { bySideK['0'][k].bm = b; });
for (const u of U) Object.assign(u, { fcat: u.cat, fv: u.v, fa: u.a, fwx: u.wx, fwy: u.wy, fdeps: u.deps, age: 1e9, from: -1 });
function posFor(u, c, val) {
  const cat = HC[c], v = val / 100;
  const d = cat === 'field' ? 0.04 + 0.49 * (1 - v) * (0.92 + 0.08 * u.j1) : cat === 'parked' ? 0.47 + 0.06 * u.j1
    : cat === 'endzone' ? 0.575 + 0.215 * (1 - Math.min(1, v / 0.6)) * (0.85 + 0.15 * u.j1) - 0.015 * u.j3 : 0.82 + 0.17 * u.j1;
  return [X(along(u.s, d)), Y(0.04 + 0.92 * u.j2)];
}
export let NOW = null;                               // minute shown, or null for the snapshot
let lastTR = null;
export const CNT = { '-1': {}, '1': {}, '0': {} };
const smooth = (t) => t * t * (3 - 2 * t);
export function setTime(m, tr = 90) {
  if (m == null) {
    if (NOW === null) return;
    for (const u of U) Object.assign(u, { cat: u.fcat, v: u.fv, a: u.fa, wx: u.fwx, wy: u.fwy, deps: u.fdeps, age: 1e9, from: -1 });
    NOW = null; return;
  }
  if (m === NOW && tr === lastTR) return;
  NOW = m; lastTR = tr;
  for (const s of ['-1', '1', '0']) for (const c of HC) CNT[s][c] = 0;
  for (const u of U) {
    if (!u.s) { u.cat = u.bm <= m ? 'truth' : 'unborn'; u.age = m - u.bm; CNT['0'][u.cat]++; continue; }
    const t = u.tr; let lo = 0, hi = t.length / 4 - 1, i = -1;
    while (lo <= hi) { const mid = (lo + hi) >> 1; if (t[mid * 4] <= m) { i = mid; lo = mid + 1; } else hi = mid - 1; }
    if (i < 0 || t[i * 4 + 1] === 0) { u.cat = 'unborn'; CNT[u.s].unborn++; continue; }
    const c = t[i * 4 + 1], val = t[i * 4 + 2], h = t[i * 4 + 3];
    u.cat = HC[c]; CNT[u.s][u.cat]++;
    if (c === 1 || c === 2) { u.v = h / 100; u.a = val / 100; } else { u.v = c === 3 ? val / 100 : 0; }
    let [x, y] = posFor(u, c, val);
    u.age = m - t[i * 4]; u.from = i > 0 ? t[(i - 1) * 4 + 1] : 0;
    if (u.age < tr && i > 0 && u.from !== 0) {
      const [x0, y0] = posFor(u, u.from, t[(i - 1) * 4 + 2]), p = smooth(Math.min(1, u.age / tr));
      x = x0 + (x - x0) * p; y = y0 + (y - y0) * p;
    }
    u.wx = x; u.wy = y;
  }
  for (const u of U) if (u.s) u.deps = u.cat === 'field' && u.hd ? u.hd.filter((w) => w.cat === 'field' || w.cat === 'parked' || w.cat === 'endzone') : [];
}
// a unit's moves, and the units that moved from one of `from` into `to` between minutes m0 and m1 (first such move)
export const moves = (u) => { const t = u.tr || [], out = []; for (let i = 0; i < t.length; i += 4) out.push({ m: t[i], cat: HC[t[i + 1]], val: t[i + 2], h: t[i + 3] }); return out; };
export function movers(side, from, to, m0, m1, f = () => true) {
  const res = [];
  for (const u of bySideK[side]) {
    if (!u || !u.tr) continue; const t = u.tr;
    for (let i = 4; i < t.length; i += 4) if (HC[t[i + 1]] === to && from.includes(HC[t[i - 3]]) && t[i] >= m0 && t[i] <= m1 && f(u, t[i])) { res.push({ u, m: t[i] }); break; }
  }
  return res;
}
export const unit = (id) => byId.get(id);
// pull per side at minute m, between the hourly keyframes
export function pullAt(s, m) {
  const P = HI.sides[s].pull; let k = 0;
  while (k < KEYM.length - 2 && KEYM[k + 1] <= m) k++;
  const p = clamp((m - KEYM[k]) / (KEYM[k + 1] - KEYM[k]));
  return lerp(P[k], P[Math.min(k + 1, P.length - 1)], p);
}
export const leanAt = (m) => { const e = pullAt('-1', m), n = pullAt('1', m); return e + n > 0 ? (n - e) / (n + e) : 0; };
// "DEC 9 · 14:00 UTC"
export function clockText(m, hours = true) {
  const d = new Date((HI.start + m * 60) * 1000), mo = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'][d.getUTCMonth()];
  const hh = String(d.getUTCHours()).padStart(2, '0'), mm = hours === 'exact' ? String(d.getUTCMinutes()).padStart(2, '0') : '00';
  return hours ? `${mo} ${d.getUTCDate()} · ${hh}:${mm} UTC` : `${mo} ${d.getUTCDate()}`;
}
// minutes since the replay's start for a UTC time like '2026-12-12T08:00:00Z'
export const minOf = (iso) => (Date.parse(iso) / 1000 - HI.start) / 60;
export const title = (id) => D.titles[id] || '';
export const notes = (id) => D.notes[id] || null;
export const statusWord = (u) => STW[u.st];

// cameras
export const camAt = (wx, wy, z) => ({ x: wx, y: wy, z });
export function camMix(a, b, p) { return { x: lerp(a.x, b.x, p), y: lerp(a.y, b.y, p), z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), p)) }; }
export function zoneCam(s, zone, z = 2) { const [d0, d1] = ZD[zone]; return { x: X(along(s, (d0 + d1) / 2)), y: Y(0.5), z }; }
export const truthCam = (z = 1.6) => ({ x: 960, y: (L.ty0 + L.ty1) / 2 - 40 / z, z });
export const toScreen = (cam, wx, wy) => [(wx - cam.x) * cam.z + W / 2, (wy - cam.y) * cam.z + H / 2];
export const knotWorld = (lean = 1) => [X(0.5 + LEAN * 0.12 * lean), Y(0.5)];

const fmt = (x) => Math.round(x).toLocaleString('en-US');
export { fmt };

// draw the field. a: alpha per layer; side: alpha per side; grow: share of units shown (0..1); lean: 0..1 of the knot's
// lean; hi: [{ id, color }] rings; dim: a dark veil over everything (0..1) for text on top
export function draw(g, o = {}) {
  const c = g.ctx, cam = o.cam || HOME, z = cam.z, k = 1.35 * Math.max(1, Math.sqrt(z));
  const A = { zones: 1, truth: 1, stands: 1, refuted: 1, withdrawn: 1, endzone: 1, parked: 1, field: 1, links: 1, labels: 1, rope: 1, ...o.a };
  const S = { '-1': 1, '1': 1, '0': 1, ...o.side };
  const grow = o.grow ?? 1;
  setTime(o.tau ?? null, o.tr ?? 90);
  const live = NOW !== null, TR = o.tr ?? 90;
  const sx = (wx) => (wx - cam.x) * z + W / 2, sy = (wy) => (wy - cam.y) * z + H / 2;
  g.clear(C.bg);
  c.save();
  // zones
  const rect = (x0, y0, x1, y1, fill, al) => { if (al <= 0) return; c.globalAlpha = al; c.fillStyle = fill; c.fillRect(sx(x0), sy(y0), (x1 - x0) * z, (y1 - y0) * z); };
  for (const s of [-1, 1]) {
    const al = A.zones * (0.35 + 0.65 * S[s]);
    for (const [zn, fill] of [['field', C.field], ['end', s < 0 ? C.eqZone : C.neqZone], ['stands', C.stands]]) {
      const [d0, d1] = ZD[zn], xa = X(along(s, d0)), xb = X(along(s, d1));
      rect(Math.min(xa, xb), L.y0 - 4, Math.max(xa, xb), L.y1 + 4, fill, al);
    }
  }
  rect(L.x0 - 20, L.ty0 - 34, L.x1 + 20, L.ty1 + 14, C.shelf, A.zones * (0.35 + 0.65 * S['0']));
  // centre line
  if (A.zones > 0) { c.globalAlpha = 0.22 * A.zones; c.strokeStyle = C.fg; c.setLineDash([5 * z, 8 * z]); c.lineWidth = 1.2; c.beginPath(); c.moveTo(sx(X(0.5)), sy(L.y0)); c.lineTo(sx(X(0.5)), sy(L.y1)); c.stroke(); c.setLineDash([]); }
  const vis = (u, pad = 30) => { const x = sx(u.wx), y = sy(u.wy); return x > -pad && x < W + pad && y > -pad && y < H + pad; };
  const shown = (u) => u.j3 < grow;
  // links: each open lemma to what it rests on
  if (A.links > 0) {
    c.lineWidth = 0.7 * Math.sqrt(z);
    for (const s of [-1, 1]) {
      const al = A.links * S[s]; if (al <= 0) continue;
      for (const [lo, hi, ga] of [[0, 0.3, 0.035], [0.3, 0.55, 0.07], [0.55, 2, 0.14]]) {
        c.strokeStyle = s < 0 ? C.eq : C.neq; c.globalAlpha = ga * al; c.beginPath();
        for (const u of bySideK[s]) { if (!u || u.cat !== 'field' || u.v < lo || u.v >= hi || !shown(u)) continue;
          for (const w of u.deps) { if (!shown(w)) continue; c.moveTo(sx(u.wx), sy(u.wy)); c.lineTo(sx(w.wx), sy(w.wy)); } }
        c.stroke();
      }
    }
  }
  // dots, faint first, batched into one path per colour and alpha
  const batch = (filter, color, al, size, sq) => {
    if (al <= 0) return; c.globalAlpha = al; c.fillStyle = color; c.beginPath();
    for (const u of U) { if (!filter(u) || !shown(u) || !vis(u)) continue; const x = sx(u.wx), y = sy(u.wy), r = size(u);
      if (sq) c.rect(x - r / 2, y - r / 2, r, r); else { c.moveTo(x + r, y); c.arc(x, y, r, 0, 6.2832); } }
    c.fill();
  };
  batch((u) => u.cat === 'truth' && u.st === 0, C.tru, 0.2 * A.truth * S['0'], () => 1.5 * k, true);
  batch((u) => u.cat === 'truth' && u.st !== 0, C.amber, 0.55 * A.truth * S['0'], () => 1.5 * k, true);
  for (const s of [-1, 1]) {
    const col = s < 0 ? C.eq : C.neq;
    batch((u) => u.s === s && u.cat === 'withdrawn', C.muted, 0.13 * A.withdrawn * S[s], () => 1.3 * k, true);
    batch((u) => u.s === s && u.cat === 'stands', col, 0.3 * A.stands * S[s], () => 1.5 * k, true);
    for (const [lo, hi, al] of [[0, 0.15, 0.3], [0.15, 0.3, 0.5], [0.3, 0.45, 0.68], [0.45, 2, 0.85]])
      batch((u) => u.s === s && u.cat === 'endzone' && u.v >= lo && u.v < hi, col, al * A.endzone * S[s], (u) => (0.9 + 1.2 * Math.min(1, u.v / 0.6)) * k * 0.8, false);
  }
  // refuted: small x marks
  if (A.refuted > 0) {
    c.lineWidth = 0.9 * Math.sqrt(z); c.strokeStyle = C.refuted;
    for (const s of [-1, 1]) { c.globalAlpha = 0.55 * A.refuted * S[s]; c.beginPath(); const r = 2.2 * k * 0.8;
      for (const u of bySideK[s]) { if (!u || u.cat !== 'refuted' || !shown(u) || !vis(u)) continue; const x = sx(u.wx), y = sy(u.wy);
        c.moveTo(x - r, y - r); c.lineTo(x + r, y + r); c.moveTo(x + r, y - r); c.lineTo(x - r, y + r); }
      c.stroke(); }
  }
  // parked: open rings at the back of the field
  if (A.parked > 0) {
    c.lineWidth = 0.9 * Math.sqrt(z);
    for (const s of [-1, 1]) { c.globalAlpha = 0.5 * A.parked * S[s]; c.strokeStyle = s < 0 ? C.eq : C.neq; c.beginPath(); const r = 2.2 * k * 0.85;
      for (const u of bySideK[s]) { if (!u || u.cat !== 'parked' || !shown(u) || !vis(u)) continue; const x = sx(u.wx), y = sy(u.wy); c.moveTo(x + r, y); c.arc(x, y, r, 0, 6.2832); }
      c.stroke(); }
  }
  // the open field: halo by hope, then the core (white at high hope)
  if (A.field > 0) for (const u of U) {
    if (u.cat !== 'field' || !shown(u) || !vis(u, 60)) continue;
    const al = A.field * S[u.s], h = u.v, x = sx(u.wx), y = sy(u.wy), col = u.s < 0 ? C.eq : C.neq;
    if (h > 0.3) { c.globalAlpha = al * (0.1 + 0.25 * h); c.fillStyle = col; c.beginPath(); c.arc(x, y, (4 + 10 * h) * k * 0.8, 0, 6.2832); c.fill(); }
    c.globalAlpha = al * (0.55 + 0.45 * h); c.fillStyle = h > 0.5 ? '#ffffff' : col; c.beginPath(); c.arc(x, y, (1.4 + 3.8 * h) * k * 0.8, 0, 6.2832); c.fill();
  }
  // the replay's moments: a ring where a lemma is born, a flash where one is proved, a red ring where one is refuted
  if (live && (o.flash ?? 1) > 0) {
    const fl = o.flash ?? 1;
    for (const [test, color, r0, r1, a0] of [
      [(u) => u.from === 0 && (u.cat === 'field' || u.cat === 'parked'), null, 2, 9, 0.7],
      [(u) => (u.from === 1 || u.from === 2) && (u.cat === 'endzone' || u.cat === 'stands'), '#ffffff', 2, 7, 0.8],
      [(u) => (u.from === 1 || u.from === 2) && u.cat === 'refuted', C.refuted, 3, 14, 0.9],
      [(u) => (u.from === 1 || u.from === 2) && u.cat === 'withdrawn', C.muted, 2, 6, 0.5]]) {
      for (const s of [-1, 1]) {
        const sideA = S[s] * fl; if (sideA <= 0) continue;
        c.strokeStyle = color || (s < 0 ? C.eq : C.neq); c.lineWidth = 1.2 * Math.sqrt(z);
        const steps = 4;
        for (let b = 0; b < steps; b++) {
          c.globalAlpha = a0 * sideA * (1 - (b + 0.5) / steps); c.beginPath(); let any = false;
          for (const u of bySideK[s]) {
            if (!u || u.age >= TR || !test(u) || !vis(u)) continue;
            const q = u.age / TR; if (Math.floor(q * steps) !== b) continue;
            const x = sx(u.wx), y = sy(u.wy), r = (r0 + (r1 - r0) * q) * k * 0.8; c.moveTo(x + r, y); c.arc(x, y, r, 0, 6.2832); any = true;
          }
          if (any) c.stroke();
        }
      }
    }
  }
  c.restore();
  // rope and knot
  if (A.rope > 0) {
    const [kx, ky] = knotWorld(live ? (o.lean ?? 1) * leanAt(NOW) / LEAN : (o.lean ?? 1)), x0 = sx(X(along(-1, 0.545))), x1 = sx(X(along(1, 0.545))), y = sy(ky), X0 = sx(kx);
    g.with((c) => { c.globalAlpha = 0.8 * A.rope; c.strokeStyle = C.amber; c.lineWidth = 3 * Math.sqrt(z); c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke();
      const kw = 58 * Math.sqrt(z), kh = 22 * Math.sqrt(z); c.globalAlpha = A.rope; c.fillStyle = C.bg; c.lineWidth = 2.5; c.beginPath(); c.roundRect(X0 - kw, y - kh, kw * 2, kh * 2, kh); c.fill(); c.stroke(); });
    g.text('P ?= NP', X0, y + 2, { size: 30 * Math.sqrt(z), font: 'title', weight: 700, color: C.fg, alpha: A.rope });
  }
  // labels: zone names and counts across the top, Truth over its band
  if (A.labels > 0) {
    const lab = (txt, x, y, col, size, weight = 700, font = 'mono') => g.text(txt, x, y, { size, font, weight, color: col, alpha: A.labels });
    for (const s of [-1, 1]) {
      const sd = D.sides[s], col = s < 0 ? C.eq : C.neq, nm = s < 0 ? 'EQUAL' : 'NOT EQUAL', ys = sy(L.y0) - 44;
      const at = (d) => Math.max(110, Math.min(W - 110, sx(X(along(s, d)))));
      const cn = live ? CNT[s] : sd.count;
      lab(`${nm} · FIELD`, at(0.28), ys, col, 22); lab(`${fmt(cn.field)} open`, at(0.28), ys + 26, col, 20, 400);
      lab('END ZONE', at(0.675), ys, col, 22); lab(`${fmt(cn.endzone)} in service`, at(0.675), ys + 26, col, 20, 400);
      lab('STANDS', at(0.905), ys, C.muted, 22); lab(`${fmt(cn.stands)} retired`, at(0.905), ys + 26, C.muted, 20, 400);
    }
    lab(`TRUTH · ${fmt(live ? CNT['0'].truth : T.count.truth)} RE-CHECKED RESULTS · SUPPORTS NEITHER SIDE`, sx(960), sy(L.ty0) - 18, C.tru, 22);
  }
  // highlight rings
  for (const h of o.hi || []) { const u = byId.get(h.id); if (!u) continue; const x = sx(u.wx), y = sy(u.wy), r = (h.r || 16) * Math.sqrt(z);
    g.with((c) => { c.globalAlpha = h.alpha ?? 1; c.strokeStyle = h.color || C.amber; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.stroke(); }); }
  if (o.dim) g.with((c) => { c.fillStyle = `rgba(9,12,11,${o.dim})`; c.fillRect(0, 0, W, H); });
}

// screen position of a unit under a camera
export function at(id, cam = HOME) { const u = byId.get(id); return toScreen(cam, u.wx, u.wy); }

// wrap text into rows that fit maxW
export function wrapRows(g, text, maxW, size, font = 'sans', weight = 400, maxRows = 9) {
  const words = String(text).split(/\s+/), rows = []; let row = '';
  for (const w of words) { const t = row ? `${row} ${w}` : w; if (g.measure(t, { size, font, weight }) > maxW && row) { rows.push(row); row = w; } else row = t; }
  if (row) rows.push(row);
  if (rows.length > maxRows) { rows.length = maxRows; rows[maxRows - 1] = rows[maxRows - 1].replace(/\s*\S*$/, '') + ' …'; }
  return rows;
}

// a lemma's card: id, side and status, then its statement word for word (cut with … when long), then optional notes
export function card(g, x, y, w, id, { alpha = 1, rows = 5, foot = [], size = 30, reveal = 1, status = null } = {}) {
  const u = byId.get(id), col = u.s < 0 ? C.eq : u.s > 0 ? C.neq : C.tru;
  const text = title(id) || 'Statement not loaded in this view.';
  const lines = wrapRows(g, text, w - 56, size, 'sans', 400, rows);
  const lh = size * 1.3, h = 70 + lines.length * lh + foot.length * 34 + 22;
  g.with((c) => { c.globalAlpha = alpha; c.fillStyle = 'rgba(17,24,21,0.96)'; c.fillRect(x, y, w, h); c.fillStyle = col; c.fillRect(x, y, 6, h); c.strokeStyle = C.rule; c.lineWidth = 1.5; c.strokeRect(x, y, w, h); });
  g.text(`${id} · ${SIDE[u.s]} · ${status ?? statusWord(u)}`, x + 28, y + 36, { size: 22, font: 'mono', color: C.muted, align: 'left', alpha });
  const n = Math.ceil(lines.length * clamp(reveal));
  lines.slice(0, n).forEach((r, i) => g.text(r, x + 28, y + 76 + i * lh, { size, font: 'sans', color: C.fg, align: 'left', alpha }));
  foot.forEach((f, i) => g.text(f, x + 28, y + 76 + lines.length * lh + 6 + i * 34, { size: 22, font: 'mono', color: C.amber, align: 'left', alpha }));
  return h;
}

// pick units for examples, deterministically
export function pick(filter, n = 1, order = (u) => -u.v) { return U.filter(filter).sort((a, b) => order(a) - order(b)).slice(0, n); }
