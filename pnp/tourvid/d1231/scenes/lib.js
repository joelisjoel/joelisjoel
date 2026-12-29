// Dec 31: one refuted claim whose idea looks right. data/d1231.json (pipeline/daily_slip.py).
import { D, F, C, W, H, clamp, lerp, plate } from '../../src/fielddaily.js';
export * from '../../src/fielddaily.js';
const S = F.S[D.claim.side]; export const U = S[D.claim.k], SIS = S[D.sister.k], Q = S[D.question.k], KNOWN = D.known.map(([, s, k]) => F.S[s][k]);
if (U.fcat !== 'refuted' || KNOWN.some(u => u.fcat !== 'refuted') || SIS.fcat !== 'endzone') throw new Error('the field and the task pages disagree');
const z = 2.6; export const NEAR = { x: U.x + (W / 2 - 330) / z, y: U.y + (H / 2 - 430) / z, z };   // the claim at the left, clear of the panel
export const PX = 700, PW = 1124;                                                              // the panel, x 700 to 1824
export const panel = (g, a = 1, edge = C.amber) => plate(g, PX, 200, PW, 482, { a, edge });
// The ring. Three colors that belong to neither side, each with its letter
export const INK = ['#3fbf7f', '#f3f5f4', '#a88bff'], LET = ['G', 'W', 'V'], NAME = ['green', 'white', 'violet'];
export const spot = (n, i, cx, cy, r) => { const a = -Math.PI / 2 + 2 * Math.PI * i / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a), Math.cos(a), Math.sin(a)]; };
export function dot(g, x, y, r, c, a = 1) { g.with(k => { k.globalAlpha *= a; k.beginPath(); k.arc(x, y, r, 0, 7); k.fillStyle = c == null ? C.bg : INK[c]; k.fill(); k.strokeStyle = c == null ? '#7b8a84' : INK[c]; k.lineWidth = Math.max(1.5, r * 0.1); k.stroke(); }); if (c != null && r > 14) g.text(LET[c], x, y + r * 0.06, { size: r * 1.05, font: 'title', weight: 700, color: '#0b100e', alpha: a }); }
export function banned(g, x, y, r, c, a = 1) { dot(g, x, y, r, c, a * 0.85); g.with(k => { k.globalAlpha *= a; k.strokeStyle = C.neqX ?? '#ffb443'; k.lineWidth = r * 0.26; k.lineCap = 'round'; const q = r * 1.25; k.beginPath(); k.moveTo(x - q, y + q); k.lineTo(x + q, y - q); k.stroke(); }); }
// ban[i] and col[i]: 0, 1, 2 or null. shown: how many places are colored so far
export function ring3(g, n, cx, cy, r, { ban = null, col = null, shown = 99, dr = 44, a = 1, banA = 1, clash = 1 } = {}) {
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, [x0, y0] = spot(n, i, cx, cy, r), [x1, y1] = spot(n, j, cx, cy, r), bad = col && col[i] != null && col[i] === col[j] && i < shown && j < shown;
    g.line(x0, y0, x1, y1, { color: bad ? '#ffb443' : '#55625c', width: bad ? dr * 0.42 : dr * 0.14, glow: 0, alpha: a * (bad ? clash : 1) }); }
  for (let i = 0; i < n; i++) { const [x, y, ux, uy] = spot(n, i, cx, cy, r); dot(g, x, y, dr, col && i < shown ? col[i] : null, a); if (ban) banned(g, x + ux * dr * 1.95, y + uy * dr * 1.95, dr * 0.46, ban[i], a * banA); }
}
export const works = s => D.rings.find(r => r[0] === s)[1]?.split('').map(Number) ?? null;   // a coloring found by trying them all
