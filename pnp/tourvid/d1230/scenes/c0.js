import { title, lights, lean, F, C, sides, head, say, fade, LEFT, NOTRUTH, BAND, SUB } from './lib.js';
// frame one: the whole field, and in full light the claims still open when the agents paused
const lit = g => { lights(g, LEFT, { dim: 0.2, r: 5.4, links: 0.4 }); sides(g); };   // no rope here: the picture is what was left open, and a tilted knot would read as a verdict
// a1 (voice: "both answers" 2.8, "in public" 4.3, "OpenGoat" 6.4, "Early Tuesday morning" 7.4, "paused" 9.1)
function meet(g, s) { const t = s.lt, a = fade(t, 1.2, 1.6) * (1 - fade(t, 6.9, 7.3)), b = fade(t, 7.4, 7.8);
  F.draw(g, { a: { ...NOTRUTH, links: 1.6 }, boost: 1.4, ropeAlpha: 1 }); lean(g, F.knotX(), F.ROPE.y + 58, fade(t, 0.3, 0.7)); sides(g);
  head(g, 'TWO TEAMS OF AI AGENTS', 960, BAND, 108, { alpha: a }); say(g, 'one argues P = NP, the other P ≠ NP, on OpenGoat’s public record', 960, SUB, { color: C.muted, alpha: a });
  head(g, t < 9.0 ? 'TUESDAY, DECEMBER 29' : 'PAUSED', 960, BAND, 112, { color: C.amber, alpha: b }); }
export default { id: 'c0', shots: { t0: [title(lit)], a1: [meet] } };
