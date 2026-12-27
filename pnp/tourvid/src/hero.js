// The title card. House rule (Joel, Dec 27): frame one is a finished title card over a hero shot of the picture the series
// is about, so it also serves as the thumbnail. Here: the red and blue field of Dec 13, with "P=NP?" as the knot the rope
// pulls on, and the chapter's name below. Nothing fades in; the camera eases closer and the knot gives a little each way.
import { W, H, C } from './tokens.js';
import { seg, easeOut, easeInOut, clamp } from './ease.js';
import { TITLES } from './series.js';
import * as F from './field.js';

const HERO = { z: 1.3, y: 440 };   // the field's zoom, and where its middle (the rope) sits on screen
export function heroCard(n) { return { draw(g, s) {
  const t = s.t, k = easeInOut(clamp(t / s.dur)), z = HERO.z * (1 + 0.03 * k), out = seg(t, s.dur - 0.35, s.dur);
  // the field without Truth's band: the camera is set so the rope stays at HERO.y while it eases closer
  F.draw(g, { cam: { x: 960, y: F.Y(0.5) + (H / 2 - HERO.y) / z, z }, a: { labels: 0, rope: 0, truth: 0, field: 1.25, endzone: 1.25, parked: 1.2, links: 2.2 } });
  g.with((c) => {   // Truth's empty shelf, and everything below the field, falls to the ground colour
    const y1 = HERO.y + (F.L.y1 - F.Y(0.5) + 5) * z; c.fillStyle = C.bg; c.fillRect(0, y1, W, H - y1);
  });
  // the pull: a slow give each way, none at t = 0
  const x = 960 + 14 * Math.sin(t * 2.1) * easeOut(seg(t, 0, 1.2)), y = HERO.y, hw = 340, hh = 124;
  g.line(-10, y, x - hw, y, { color: C.eq, width: 10, glow: 0 });
  g.line(x + hw, y, W + 10, y, { color: C.neq, width: 10, glow: 0 });
  g.with((c) => {
    c.fillStyle = 'rgba(9,12,11,0.96)'; c.strokeStyle = C.amber; c.lineWidth = 8;
    c.beginPath(); c.roundRect(x - hw, y - hh, hw * 2, hh * 2, hh); c.fill(); c.stroke();
  });
  g.text('P=NP?', x, y + 15, { size: 210, font: 'title', weight: 700, color: C.fg, spacing: 4 });
  g.text(n ? TITLES[n] : 'Visualizing complexity', 960, 876, { size: 124, font: 'title', weight: 700, color: C.fg });
  g.text('A GUIDED TOUR  ·  CHAPTER ' + n + ' OF 6', 960, 1000, { size: 34, font: 'mono', weight: 700, color: C.amber, spacing: 4 });
  if (out > 0) g.with((c) => { c.globalAlpha = out; c.fillStyle = C.bg; c.fillRect(0, 0, W, H); });
} }; }
