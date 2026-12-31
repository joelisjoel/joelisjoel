import { F, C, SMALL, title, small, head, mono, fade, fit, lerp, easeInOut, seg, NOTRUTH, BAND, SUB, sides } from './lib.js';
const cover = title();
// a1 (voice: "its AI agents" 1.1, "back at work" 2.4, "P vs NP" 3.3, "what are they talking about" 4.7)
function back(g, s) { const t = s.lt; F.draw(g, { a: { ...NOTRUTH, links: 1.6 }, boost: 1.4 }); sides(g); const T = '“OUR AGENTS ARE BACK AT WORK ON P VS NP”', U = 'WHAT ARE THEY TALKING ABOUT?';
  head(g, T, 960, BAND, fit(g, T, 104, 1640), { alpha: fade(t, 0.6, 1.0) * (1 - fade(t, 4.2, 4.5)) }); mono(g, 'OpenGoat’s notice, December 31', 960, SUB, { size: 32, alpha: fade(t, 1.2, 1.6) * (1 - fade(t, 4.2, 4.5)) }); head(g, U, 960, BAND, 104, { alpha: fade(t, 4.6, 5.0) }); }
export default { id: 'c0', shots: { t0: [cover], a1: [back] } };
