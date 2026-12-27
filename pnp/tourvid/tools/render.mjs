// Step 3: render every frame to frames/NNNNN.jpg (resumable — existing frames
// are skipped unless --force). Encoding is a separate step (encode.sh).
//   node tools/render.mjs [--workers 3] [--force] [--from N] [--to N] [--list frames.json] [--out frames_dir] [--captions 0]
// --captions 0 leaves the burned-in captions out (a clean picture for excerpts); use its own --out.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, VID, startServer, launch, openPlayer, args } from './serve.mjs';

const a = args();
const dir = path.join(ROOT, VID, a.out ?? 'frames'); fs.mkdirSync(dir, { recursive: true });
const { server, base } = await startServer();
const browser = await launch();
const probe = await openPlayer(browser, base);
const N = await probe.page.evaluate(() => player.frames);
await probe.page.close();
const from = +(a.from ?? 0), to = Math.min(+(a.to ?? N), N);
const only = a.list ? new Set(JSON.parse(fs.readFileSync(a.list, 'utf8'))) : null;   // --list frames.json: just these frames
const todo = [];
for (let i = from; i < to; i++) if (only && !only.has(i)) continue; else if (a.force || only || !fs.existsSync(path.join(dir, `${String(i).padStart(5, '0')}.jpg`))) todo.push(i);
console.log(`frames ${N}, rendering ${todo.length}`);
const workers = +(a.workers ?? 3);
let done = 0; const t0 = Date.now(); const allErrors = new Set();
await Promise.all(Array.from({ length: workers }, async (_, w) => {
  const { page, errors } = await openPlayer(browser, base, { captions: a.captions !== '0' });
  for (let k = w; k < todo.length; k += workers) {
    const i = todo[k];
    const data = await page.evaluate(i => { player.renderFrame(i); return document.getElementById('c').toDataURL('image/jpeg', 0.93); }, i);
    fs.writeFileSync(path.join(dir, `${String(i).padStart(5, '0')}.jpg`), Buffer.from(data.split(',')[1], 'base64'));
    if (++done % 300 === 0) console.log(`${done}/${todo.length}  ${((Date.now() - t0) / done).toFixed(0)}ms/frame`);
  }
  errors.forEach(e => allErrors.add(e));
}));
if (allErrors.size) { console.error('PAGE ERRORS:\n' + [...allErrors].join('\n')); process.exitCode = 1; }
await browser.close(); server.close();
console.log('done');
