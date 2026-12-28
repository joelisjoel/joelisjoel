// The tug of war's picture for the project page: the live rope itself, drawn by the page's own code from its live.json, with a
// headline and the time of the last reading. Usage: node pipeline/tug_cover.cjs <site root> <out.png>   (1280x720)
// Make it into a JPEG with no metadata: ffmpeg -i out.png -map_metadata -1 -q:v 3 images/versions/pnp-tug.jpg
const { chromium } = require(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright'), http = require('http'), fs = require('fs'), path = require('path');
const [root, out] = process.argv.slice(2), T = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2' };
const s = http.createServer((q, r) => { let f = path.join(root, path.normalize(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); }).listen(0, '127.0.0.1', async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 720 } }), bad = []; p.on('pageerror', (e) => bad.push(String(e)));
  await p.goto(`http://127.0.0.1:${s.address().port}/projects/pnp/tug/`); await p.waitForFunction(() => document.querySelector('#asof').textContent.includes('PT'));
  await p.evaluate(() => { const live = document.querySelector('#live'), asof = document.querySelector('#asof').textContent.replace(/^, /, ''), box = document.createElement('div'), h = document.createElement('div'), a = document.createElement('div');
    h.textContent = 'P vs NP: who is settling more?'; a.textContent = `OpenGoat's live totals, ${asof}. One dot is one settled task, not a step toward a proof.`;
    h.style.cssText = 'font:800 54px/1 "Big Shoulders",system-ui,sans-serif;color:#eef1ef;margin:26px 28px 10px'; a.style.cssText = 'font:19px/1.3 system-ui,sans-serif;color:#b9c3bd;margin:0 28px 8px';
    box.append(h, a, live); box.style.cssText = 'position:fixed;inset:0;background:#090c0b;z-index:99'; live.style.cssText = 'height:586px;margin:0 8px;max-width:none;width:auto'; document.body.append(box); });
  await p.waitForTimeout(600); await p.screenshot({ path: out }); console.log(bad.length ? bad : 'cover drawn, no page errors'); await b.close(); s.close(); process.exit(bad.length ? 1 : 0); });
