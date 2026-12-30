// The cover of chapter 6, whose picture is its own map (v6/scenes/map.js): finished on frame one, title under it.
// Chapters 1 to 5 had covers here until they were re-cut on the tug of war field; their title cards are now in fieldkit.js.
import { W, H, C } from './tokens.js';
import { seg, easeInOut, clamp } from './ease.js';
import { TITLES, ground } from './series.js';

const TOP = 108, BOT = 770, MIDY = (TOP + BOT) / 2;   // the picture's band; the credits' corner and the title stay clear of it

// picture(g, t, s): drawn in the band
export function cover(n, picture) { return { draw(g, s) {
  const t = s.t, z = 1 + 0.03 * easeInOut(clamp(t / s.dur)), out = seg(t, s.dur - 0.35, s.dur);
  ground(g, { grid: 0.25 });
  g.with(c => { c.beginPath(); c.rect(0, 0, W, BOT + 6); c.clip(); c.translate(W / 2, MIDY); c.scale(z, z); c.translate(-W / 2, -MIDY); picture(g, t, s); });
  g.with(c => {   // the top edge falls away, so the credit in the corner reads
    const v = c.createLinearGradient(0, 0, 0, 190); v.addColorStop(0, C.bg); v.addColorStop(0.5, 'rgba(9,12,11,0.86)'); v.addColorStop(1, 'rgba(9,12,11,0)');
    c.globalAlpha = n === 3 ? 1 : 0; c.fillStyle = v; c.fillRect(0, 0, W, 190);
  });
  g.text(TITLES[n], 960, 876, { size: 124, font: 'title', weight: 700, color: C.fg });
  g.text('A GUIDED TOUR  ·  CHAPTER ' + n + ' OF 6', 960, 1000, { size: 34, font: 'mono', weight: 700, color: C.amber, spacing: 4 });
  if (out > 0) g.with(c => { c.globalAlpha = out; c.fillStyle = C.bg; c.fillRect(0, 0, W, H); });
} }; }
