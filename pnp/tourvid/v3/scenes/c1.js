// Reason 1: one puzzle is enough, and it runs all through Equal's side.
import { glow, F, C, G, Q, CO, PAL, BLANK, BLUE, card, row, seg, easeInOut, lerp, fade, fmt, head, say, floor, sides, NOTRUTH, BAND, SUB } from './lib.js';
const NV = CO.find(m => m.st.name === 'Nevada'); if (!NV.ok || NV.cs.some(c => c.col < 0)) throw new Error('Nevada’s counties are not colored');
const ORDER = [...NV.cs].sort((a, b) => a.cy - b.cy), CEQ = G.coloring.eq, CNE = G.coloring.ne;
function nevada(g, x, y, w, h, k, a) { if (a <= 0) return; const [x0, y0, x1, y1] = NV.st.box, z = Math.min(w / (x1 - x0), h / (y1 - y0)), n = ORDER.length * k;
  g.with(c => { c.globalAlpha = a; c.translate(x + w / 2, y + h / 2); c.scale(z, z); c.translate(-(x0 + x1) / 2, -(y0 + y1) / 2); c.lineJoin = 'round'; ORDER.forEach((m, i) => { c.fillStyle = i < n ? PAL[m.col] : BLANK; c.fill(m.path); c.strokeStyle = C.bg; c.lineWidth = 3 / z; c.stroke(m.path); }); }); }
// b1 (voice: "one puzzle" 0.7, "color a map" 2.0, "three colors" 2.8, "no neighbors" 4.1, "fast on every map" 6.4, "P = NP" 7.9)
function puzzle(g, s) {
  const t = s.lt, k = easeInOut(seg(t, 0.4, 6)), on = CEQ.u.slice(0, Math.ceil(CEQ.n * k)); F.draw(g, { cam: BLUE, lit: new Set(on), dim: lerp(0.5, 0.12, fade(t, 0, 1)), a: { ...NOTRUTH, links: 1.6 }, side: { '1': 0.45 }, boost: 1.4 }); glow(g, on, BLUE, { r: 2.2 }); floor(g);
  card(g, 'REASON 1', 'ONE PUZZLE', fade(t, 0.3)); nevada(g, 1540, 262, 250, 378, seg(t, 2.2, 5.0), fade(t, 1.4));
  ['Color a map with', 'three colors, so that', 'no neighbors match.'].forEach((r, i) => say(g, r, 1112, 392 + i * 56, { align: 'left', size: 38, alpha: fade(t, [1.9, 2.7, 4.0][i]) })); say(g, 'Nevada, by county', 1112, 612, { align: 'left', size: 30, color: C.muted, alpha: fade(t, 1.6) });
  head(g, 'FAST ON EVERY MAP?', 960, BAND, 104, { alpha: fade(t, 5.9, 6.3) * (1 - fade(t, 7.4, 7.6)) }); head(g, 'IF IT’S FAST ON EVERY MAP, P = NP', 960, BAND, 104, { color: C.eq, alpha: fade(t, 7.6, 7.9) });
}
// b2 (voice: "nearly two thousand" 2.0, "for not equal" 4.9, "71" 6.5): both sides at once
function both(g, s) {
  const t = s.lt, cam = F.camMix(BLUE, F.HOME, easeInOut(seg(t, 0, 1.4))), ne = fade(t, 5.0, 5.6), on = ne > 0 ? [...CEQ.u, ...CNE.u] : CEQ.u, k = easeInOut(seg(t, 1.8, 3.6));
  F.draw(g, { cam, lit: new Set(on), dim: 0.12, a: { ...NOTRUTH, links: 1.4 }, boost: 1.4 }); glow(g, CEQ.u, cam, { r: 2.2 }); glow(g, CNE.u, cam, { r: 3.6, a: ne }); floor(g, 1 - seg(t, 0, 1.0)); sides(g, fade(t, 1.0, 1.6));
  head(g, fmt(CEQ.n * k), 480, BAND - 6, 118, { color: C.eq, alpha: fade(t, 1.8) }); say(g, `mention coloring, at least (${fmt(Q.read['-1'])} read)`, 480, SUB, { size: 30, color: C.muted, alpha: fade(t, 1.8) });
  head(g, fmt(CNE.n), 1440, BAND - 6, 118, { color: C.neq, alpha: fade(t, 5.9, 6.3) }); say(g, `mention it, at least (${fmt(Q.read['1'])} read)`, 1440, SUB, { size: 30, color: C.muted, alpha: fade(t, 5.9, 6.3) });
}
export default { id: 'c1', shots: { b1: [puzzle], b2: [both] } };
