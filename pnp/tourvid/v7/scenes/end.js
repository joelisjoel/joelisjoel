// The end card: what this was, where to go next, and the credits.
import { W, C, seg, easeOut, ground, TWO, day } from './lib.js';
export default { draw(g, s) {
  ground(g, { grid: 0.3 }); const a = easeOut(seg(s.t, 0, 0.5));
  g.text('P vs NP in two minutes', W / 2, 190, { size: 40, font: 'mono', weight: 700, color: C.amber, alpha: a });
  g.text('Three colors, a million dollars', W / 2, 296, { size: 124, font: 'title', weight: 700, color: C.fg, alpha: a });
  g.text('The tour: joelisjoel.org/pnp', W / 2, 420, { size: 56, font: 'sans', weight: 700, color: C.fg, alpha: easeOut(seg(s.t, 0.3, 0.9)) });
  ['Map shapes: US Census Bureau, 2017, from us-atlas. Colorings: our own code, checked by a second solver.',
    `Record: OpenGoat's public data (opengoat.com/pnp), a project by Ami & Lior, as of ${day(TWO.at)}.`,
    'An independent explainer, not made by OpenGoat. Sources are in the tour notes. Narration: synthetic voice.',
    'Music: "Seven Eighths", written in code by Claude. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0).',
    'Strings: VSCO 2 Community Edition by Versilian Studios (CC0). Double bass: D. Smolken (CC0).',
  ].forEach((r, i) => g.text(r, W / 2, 560 + i * 50, { size: 28, font: 'sans', color: C.muted, alpha: easeOut(seg(s.t, 0.5 + i * 0.1, 1.2 + i * 0.1)) }));
} };
