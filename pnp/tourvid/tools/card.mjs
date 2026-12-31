// The project card's picture for the site (640x360 and a 1280x720 copy): the tug of war field between the two end zones, large, with its side names.
// No knot: a card has no room to say "leans by pull, not proof". Same data and drawing as the daily videos.
//   V=d0101 node tools/card.mjs <out folder>
import fs from 'node:fs';
import path from 'node:path';
import { startServer, launch, openPlayer } from './serve.mjs';

const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
const { server, base } = await startServer(), browser = await launch(), { page, errors } = await openPlayer(browser, base, {});
const pics = await page.evaluate(async () => {
  const { F, C, NOTRUTH, head } = await import('/src/fielddaily.js'), { G } = await import('/src/g.js'), W = 1920, H = 1080;
  const c = Object.assign(document.createElement('canvas'), { width: W, height: H }), g = new G(c.getContext('2d')); g.ctx.fillStyle = '#0a0d0c'; g.ctx.fillRect(0, 0, W, H);
  const cam = { x: 960, y: F.HOME.y - 162, z: 1.34 }; F.draw(g, { cam, a: { ...NOTRUTH, links: 1.7 }, boost: 1.9 });
  g.ctx.fillStyle = '#0a0d0c'; g.ctx.fillRect(0, 0, W, 270);
  head(g, 'P = NP', 470, 158, 176, { color: C.eq }); head(g, 'P ≠ NP', 1450, 158, 176, { color: C.neq });
  return [[1280, 720], [640, 360]].map(([w, h]) => { const d = Object.assign(document.createElement('canvas'), { width: w, height: h }), x = d.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, w, h); return [w, d.toDataURL('image/jpeg', 0.88)]; });
});
for (const [w, d] of pics) { const f = path.join(out, `pnp-card-${w}.jpg`); fs.writeFileSync(f, Buffer.from(d.split(',')[1], 'base64')); console.log(f, fs.statSync(f).size); }
if (errors.length) { console.log('ERRORS:\n' + errors.join('\n')); process.exitCode = 1; }
await browser.close(); server.close();
