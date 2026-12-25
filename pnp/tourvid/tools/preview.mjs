// Self-check helper: contact sheet of evenly spaced (or chosen) frames.
//   node tools/preview.mjs --chapter ch1 [--n 16] [--times 0.5,3,7.2] [--out file.png] [--full]
// --times are seconds relative to the chapter start. --full also writes each
// frame at 1920x1080 next to the sheet (file-<t>.png) for close inspection.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, VID, startServer, launch, openPlayer, args } from './serve.mjs';

const a = args();
const { server, base } = await startServer();
const browser = await launch();
const { page, errors } = await openPlayer(browser, base, { chapter: a.chapter || null });
const info = await page.evaluate(() => ({ total: player.total, t0: player.t0, shots: player.shots.map(s => ({ id: s.line.id, start: s.start, dur: s.dur })) }));
let times;
if (a.times) times = String(a.times).split(',').map(Number);
else { const n = +(a.n ?? 16); times = Array.from({ length: n }, (_, k) => (k + 0.5) * info.total / n); }
const out = a.out || path.join(ROOT, VID, 'out', `preview-${a.chapter || 'all'}.png`);
fs.mkdirSync(path.dirname(out), { recursive: true });
const png = await page.evaluate(async ({ times, full }) => {
  const cols = 4, sw = 480, sh = 270, rows = Math.ceil(times.length / cols);
  const sheet = document.createElement('canvas'); sheet.width = cols * sw; sheet.height = rows * (sh + 24);
  const sc = sheet.getContext('2d'); sc.fillStyle = '#222'; sc.fillRect(0, 0, sheet.width, sheet.height);
  const src = document.getElementById('c'); const fulls = [];
  times.forEach((t, k) => {
    const T = player.t0 + t; player.renderAt(T);
    const shot = player.shots.find(s => T >= s.start && T < s.start + s.dur) || player.shots.at(-1);
    const x = (k % cols) * sw, y = Math.floor(k / cols) * (sh + 24);
    sc.drawImage(src, x, y + 24, sw, sh);
    sc.fillStyle = '#ff0'; sc.font = '16px monospace'; sc.fillText(`t=${t.toFixed(2)}s  ${shot.line.id}`, x + 6, y + 17);
    if (full) fulls.push(src.toDataURL('image/png'));
  });
  return { sheet: sheet.toDataURL('image/png'), fulls };
}, { times, full: !!a.full });
fs.writeFileSync(out, Buffer.from(png.sheet.split(',')[1], 'base64'));
png.fulls.forEach((d, k) => fs.writeFileSync(out.replace(/\.png$/, `-${times[k].toFixed(2)}.png`), Buffer.from(d.split(',')[1], 'base64')));
console.log(`chapter ${a.chapter || 'all'}: ${info.total.toFixed(2)}s, ${info.shots.length} shots`);
for (const s of info.shots) console.log(`  ${s.id.padEnd(4)} ${(s.start - info.t0).toFixed(2).padStart(6)}s  ${s.dur.toFixed(2)}s`);
if (errors.length) { console.log('ERRORS:\n' + errors.join('\n')); process.exitCode = 1; }
console.log('wrote', out);
await browser.close(); server.close();
