// The end card, over the field: where to go, and the credits.
import { W, H, C, F, seg, easeOut, lerp, head, say, mono, plate, NOTRUTH } from './lib.js';
export default { draw(g, s) {
  const a = easeOut(seg(s.t, 0, 0.5)), f = i => easeOut(seg(s.t, 0.4 + i * 0.1, 1.0 + i * 0.1));
  F.draw(g, { a: { ...NOTRUTH, links: lerp(1.6, 0.8, a), all: lerp(1, 0.55, a) }, boost: 1.4, ropeAlpha: 1 - a });
  plate(g, 300, 226, 1320, 440, { a: 0.93 * a });
  head(g, 'P VS NP: THE TUG OF WAR', 960, 300, 116, { alpha: a }); mono(g, 'joelisjoel.org/pnp', 960, 400, { size: 60, color: C.amber, alpha: a });
  say(g, 'Explore the map  ·  Watch the series', 960, 488, { size: 44, weight: 700, alpha: f(0) }); say(g, 'P vs NP is still open.', 960, 580, { size: 40, color: C.muted, alpha: f(1) });
  ['Field: OpenGoat’s public record of Dec 12, 2026 (opengoat.com/pnp), a project by Ami & Lior. Pull is our own score.', 'An independent explainer, not made by OpenGoat. Sources are in the tour notes.', 'Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0).', 'Strings: VSCO 2 Community Edition by Versilian Studios (CC0). Double bass: D. Smolken (CC0).',
  ].forEach((r, i) => say(g, r, 960, 748 + i * 46, { size: 28, color: C.muted, alpha: f(i + 1) }));
} };
