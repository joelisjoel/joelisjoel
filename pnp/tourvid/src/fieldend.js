// The end card of a tour chapter, over the tug of war field: the chapter, where to go next, and the credits.
import { W, H, C } from './tokens.js';
import { seg, easeOut, lerp } from './ease.js';
import * as F from './tugfield.js';
export function fieldEnd({ kicker, title, next, still = 'P vs NP is still open.', record }) {
  return { draw(g, s) {
    const a = easeOut(seg(s.t, 0, 0.5)), f = i => easeOut(seg(s.t, 0.4 + i * 0.1, 1.0 + i * 0.1)), say = (t, y, o) => g.text(t, W / 2, y, { font: 'sans', ...o });
    F.draw(g, { a: { truth: 0, links: lerp(1.6, 0.8, a), all: lerp(1, 0.55, a) }, boost: 1.4, ropeAlpha: 1 - a });
    g.with(c => { c.globalAlpha = 0.93 * a; c.fillStyle = 'rgba(9,12,11,0.95)'; c.fillRect(300, 196, 1320, 474); });
    g.text(kicker, W / 2, 246, { size: 34, font: 'mono', weight: 700, color: C.muted, alpha: a });
    g.text(title, W / 2, 330, { size: Math.min(110, 110 * 1240 / g.measure(title, { size: 110, font: 'title', weight: 700 })), font: 'title', weight: 700, color: C.fg, alpha: a });
    g.text('joelisjoel.org/pnp', W / 2, 428, { size: 60, font: 'mono', weight: 700, color: C.amber, alpha: a });
    say('Explore the map  ·  Watch the series', 512, { size: 44, weight: 700, color: C.fg, alpha: f(0) }); say(next || still, 598, { size: 40, color: C.muted, alpha: f(1) });
    [`Record: OpenGoat's public data (opengoat.com/pnp), a project by Ami & Lior, as of ${record}. Field: Dec 12.`, 'An independent explainer, not made by OpenGoat. Outside facts are dated and sourced in the tour notes.',
      'Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0).', 'Strings: VSCO 2 Community Edition by Versilian Studios (CC0). Double bass: D. Smolken (CC0).',
    ].forEach((r, i) => say(r, 748 + i * 46, { size: 28, color: C.muted, alpha: f(i + 1) }));
  } };
}
