// Every line of attack at once: as long as its count of claims; bright = in play, pale = out of play.
import { glow, F, C, seg, easeInOut, fade, fmt, head, say, mono, plate, sides, NOTRUTH, BAND, SUB, WIL, DIR, ALG, PCX, META, GCT, FAST, EXI } from './lib.js';
const NE = [WIL, DIR, ALG, PCX, META, GCT], EQ = [FAST, EXI], MAX = Math.max(...NE.map(l => l.n), ...EQ.map(l => l.n)), LEN = 560, LIT = new Set([...NE, ...EQ].flatMap(l => l.u));
function chart(g, s) {
  const t = s.lt; F.draw(g, { lit: LIT, dim: 0.1, a: { ...NOTRUTH, links: 0.7 }, boost: 1.4 }); glow(g, LIT, F.HOME, { r: 2.4, a: 0.5 }); sides(g); plate(g, 96, 214, 1728, 470, { a: 0.9 });
  for (const [L, x0, d] of [[EQ, 930, -1], [NE, 990, 1]]) L.forEach((l, i) => { const y = 262 + i * 72, k = easeInOut(seg(t, 0.2 + i * 0.12, 1.4 + i * 0.12)), w = LEN * l.n / MAX * k, p = l.n ? w * l.play.length / l.n : 0, al = d > 0 ? 'left' : 'right', a = fade(t, 0.1 + i * 0.12);
    say(g, l.name, x0, y, { align: al, size: 30, weight: 700, alpha: a });
    g.with(c => { c.fillStyle = l.col; c.globalAlpha = 1; c.fillRect(d > 0 ? x0 : x0 - p, y + 20, p, 20); c.globalAlpha = 0.32; c.fillRect(d > 0 ? x0 + p : x0 - w, y + 20, w - p, 20); });
    say(g, l.n ? fmt(l.n) : '0', x0 + d * (w + 14), y + 31, { align: al, size: 28, color: C.fg, alpha: a }); });
  const b = fade(t, 2.1, 2.5); head(g, 'WHERE THE WORK IS, NOT WHO WILL WIN', 960, BAND, 92, { color: C.amber, alpha: fade(t, 3.8, 4.2) });
  say(g, 'claims on each line, Dec 12. Bright = still in play: open, blocked, or proved under one that is', 960, SUB, { color: C.muted, alpha: b });
}
export default { id: 'c3', shots: { d1: [chart] } };
