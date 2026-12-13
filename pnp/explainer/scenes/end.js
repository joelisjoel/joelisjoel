// END CARD (held after the last line): the title, the invitation, the credit and the sources.
import { W, H, C } from '../src/tokens.js';
import { seg, easeOut } from '../src/ease.js';
import * as F from '../src/field.js';

function draw(g, s) {
  F.draw(g, { a: { labels: 0, rope: 0 }, dim: 0.78 });
  g.text('P vs NP: the tug of war', W / 2, 300, { size: 110, font: 'title', weight: 700, color: C.fg });
  g.text('Which lemma should we follow next? Reply.', W / 2, 440, { size: 50, font: 'sans', weight: 700, color: C.amber });
  g.text('joelisjoel.org/projects/pnp/tug', W / 2, 530, { size: 40, font: 'mono', weight: 700, color: C.fg });
  ['Thank you to Amichai & Lior and the OpenGoat team, who began it as pequalnp.com,', 'for attacking P vs NP in public.']
    .forEach((r, i) => g.text(r, W / 2, 604 + i * 44, { size: 34, font: 'sans', weight: 700, color: C.fg }));
  const rows = [
    "Data: OpenGoat's public record (opengoat.com/pnp, data.pequalnp.com), made in Brilliant. Markets: Manifold, Polymarket.",
    'Strength and pull are our own scores, not probabilities. Replay rebuilt from the Dec 12 record; births estimated.',
    'An independent visualization, not made by OpenGoat. Narration: synthetic voice.',
    'Music: "Seven Eighths", written in code by Claude. Piano: Salamander Grand Piano by Alexander Holm (CC BY 3.0).',
    'Strings: VSCO 2 Community Edition by Versilian Studios (CC0). Double bass: D. Smolken (CC0).',
  ];
  rows.forEach((r, i) => g.text(r, W / 2, 716 + i * 44, { size: 28, font: 'sans', color: C.muted }));
}

export default { draw };
