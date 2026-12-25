// Tiny static server over the project root + a headless Chromium page with
// the player loaded. Shared by render.mjs and preview.mjs.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');   // the container's preinstalled Playwright (global)

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const VID = process.env.V || 'v0';   // the video folder: V=v3 node tools/render.mjs
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.png': 'image/png', '.ttf': 'font/ttf' };

export async function startServer() {
  const server = http.createServer((req, res) => {
    const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream', 'cache-control': 'no-store' });
    fs.createReadStream(p).pipe(res);
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  return { server, base: `http://127.0.0.1:${server.address().port}` };
}

export async function launch() {
  return chromium.launch({ args: ['--disable-gpu-vsync', '--force-color-profile=srgb'] });
}

export async function openPlayer(browser, base, { chapter = null, captions = true } = {}) {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1200 } });
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push(String(e)));
  const q = new URLSearchParams(); q.set('v', VID); if (chapter) q.set('chapter', chapter); if (!captions) q.set('captions', '0');
  await page.goto(`${base}/src/player.html?${q}`);
  await page.waitForFunction(() => window.ready === true, null, { timeout: 60000 });
  return { page, errors };
}

export function args(argv = process.argv.slice(2)) {
  const o = {}; for (let i = 0; i < argv.length; i++) { const a = argv[i]; if (a.startsWith('--')) { const k = a.slice(2); const v = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true; o[k] = v; } } return o;
}
