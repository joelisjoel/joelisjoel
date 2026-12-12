// COLD OPEN: the title over the whole field, from the first frame (the thumbnail), one typed line.
import { W, H, C } from '../src/tokens.js';
import { seg, easeOut, easeInOut } from '../src/ease.js';
import * as F from '../src/field.js';

function title(g, s) {
  const z = 1 + 0.05 * easeInOut(s.p);
  F.draw(g, { cam: { x: 960, y: 520, z }, a: { labels: 0 }, dim: 0.5 });
  g.with((c) => { const v = c.createLinearGradient(0, 260, 0, 760); v.addColorStop(0, 'rgba(9,12,11,0)'); v.addColorStop(0.5, 'rgba(9,12,11,0.75)'); v.addColorStop(1, 'rgba(9,12,11,0)'); c.fillStyle = v; c.fillRect(0, 260, W, 500); });
  g.text('P vs NP', W / 2, 420, { size: 200, font: 'title', weight: 700, color: C.fg });
  g.text('THE TUG OF WAR', W / 2, 560, { size: 72, font: 'title', weight: 700, color: C.amber, spacing: 10 });
  g.type('Two teams of AI agents. One open question.', W / 2, 660, seg(s.t, 0.6, 2.6), { size: 44, font: 'sans', color: C.fg });
  g.text('OpenGoat v2 · its public record · December 12, 2026', W / 2, 1000, { size: 26, font: 'mono', color: C.muted, alpha: easeOut(seg(s.t, 1.5, 2.2)) });
}

export default { id: 'ch0', shots: { t0: [title] } };
