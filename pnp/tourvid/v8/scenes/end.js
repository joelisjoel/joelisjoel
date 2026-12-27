// The end card: what this was, who to credit, and how to read the numbers.
import { W, C, seg, easeOut, ground, knot } from './lib.js';
import { RECORD_DAY } from '../../src/series.js';
export default { draw(g, s) {
  ground(g, { grid: 0.3 }); const a = easeOut(seg(s.t, 0, 0.5));
  g.text('P vs NP: a review', W / 2, 200, { size: 40, font: 'mono', weight: 700, color: C.amber, alpha: a });
  g.text('Is OpenGoat getting closer?', W / 2, 304, { size: 124, font: 'title', weight: 700, color: C.fg, alpha: a });
  g.text('The question is open.', W / 2, 420, { size: 52, font: 'sans', weight: 700, color: C.fg, alpha: easeOut(seg(s.t, 0.3, 0.9)) });
  [`Record: OpenGoat's public data (opengoat.com/pnp), a project by Ami & Lior, as of ${RECORD_DAY}; steps per line, Dec 13.`,
    'Quotes and outside facts are dated and sourced in the notes. Counts of steps measure effort, not odds.',
    'An independent review, not made by OpenGoat. Narration: synthetic voice.',
    'Music: "Seven Eighths", written in code by Claude. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0).',
    'Strings: VSCO 2 Community Edition by Versilian Studios (CC0). Double bass: D. Smolken (CC0).',
  ].forEach((r, i) => g.text(r, W / 2, 560 + i * 50, { size: 28, font: 'sans', color: C.muted, alpha: easeOut(seg(s.t, 0.5 + i * 0.1, 1.2 + i * 0.1)) }));
} };
