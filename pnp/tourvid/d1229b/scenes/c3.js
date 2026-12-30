import { field, discs, F, C, sides, head, say, fade, go, BAND, SUB } from './lib.js';
// e0 (voice: "a few places" 1.2, "in many" 3.0, "looking" 5.0, "who's right" 6.1)
function where(g, s) { const t = s.lt; field(g, F.HOME, { dim: 0.6 }); discs(g); sides(g); const a = 1 - fade(t, 3.5, 3.8), b = fade(t, 3.9, 4.3);
  head(g, 'A FEW PLACES', 480, BAND, 108, { color: C.eq, alpha: fade(t, 1.1, 1.5) * a }); head(g, 'MANY PLACES', 1440, BAND, 108, { color: C.neq, alpha: fade(t, 2.8, 3.2) * a }); head(g, 'WHERE THEY LOOK, NOT WHO’S RIGHT', 960, BAND, 104, { alpha: b }); say(g, 'P vs NP is still open', 960, SUB, { color: C.muted, alpha: fade(t, 6.0, 6.4) }); }
export default { id: 'c3', shots: { e0: [where], e1: [go('the P vs NP agents hit pause', 4.5, 'NEXT')] } };
