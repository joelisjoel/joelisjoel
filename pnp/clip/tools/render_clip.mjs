// Render the clip to frames/NNNNN.jpg, one frame at a time in order
// (positions ease from frame to frame, so frames are rendered sequentially).
// The timeline, captions, words, camera shots and spotlights come from clip.json (tools/clip_text.py), timed to the voiceover;
// after the last line, the end card is rendered for clip.json's "hold" (3 s), so nothing is held at encode time.
// Usage: node tools/render_clip.mjs [--only=a,b,c] [--size=WxH] [--dsf=N]
//   --only writes just those frame numbers, for checks; --size is the page size in CSS px (default 1920x1080,
//   the v3 clip from build_clip_v3.py; 1080x1080 for the square tug clip); --dsf the device scale factor (default 2).
import { createRequire } from 'node:module';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FPS = 30;
const arg = (k, d) => (process.argv.find((a) => a.startsWith(`--${k}=`)) || `--${k}=${d}`).slice(k.length + 3);
const only = arg('only', '').split(',').filter(Boolean).map(Number);
const [VW, VH] = arg('size', process.env.CLIP_SIZE || '1920x1080').split('x').map(Number), DSF = Number(arg('dsf', process.env.CLIP_DSF || 2));
const TXT = JSON.parse(fs.readFileSync(path.join(ROOT, 'clip.json'), 'utf8'));
const N = Math.round((TXT.total + (TXT.hold ?? 0)) * FPS);

// video seconds -> [record minutes, segment index]
function at(v) {
  const k = Math.max(0, TXT.segments.findIndex((s) => v >= s.v0 && v < s.v1));
  const s = TXT.segments[v >= TXT.segments.at(-1).v1 ? TXT.segments.length - 1 : k];
  const p = Math.min(1, Math.max(0, (v - s.v0) / (s.v1 - s.v0)));
  return [(s.h0 + (s.h1 - s.h0) * p) * 60, TXT.segments.indexOf(s)];
}
const SKELETON = (body) => `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=${VW}"><style>:root{color-scheme:dark}body{margin:0;font:14px system-ui}[hidden]{display:none!important}</style></head><body>${body}</body></html>`;
const srv = http.createServer((req, res) => {
  const f = path.join(ROOT, req.url.split('?')[0].replace(/^\/+/, '') || 'clip.html');
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  const b = fs.readFileSync(f);
  if (f.endsWith('.html')) { res.writeHead(200, { 'content-type': 'text/html' }); return res.end(SKELETON(b.toString())); }
  res.writeHead(200, { 'content-type': 'application/json' }); res.end(b);
}).listen(0);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: VW, height: VH }, deviceScaleFactor: DSF, colorScheme: 'dark' });
const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
await page.goto(`http://localhost:${srv.address().port}/clip.html`);
await page.waitForFunction(() => window.__clip, null, { timeout: 30000 });
await page.evaluate(() => document.fonts.ready);
await page.evaluate((eb) => { const e = document.querySelector('#clipHdr .eb'); if (e) e.textContent = eb; }, TXT.eyebrow);
console.log('size', `${VW}x${VH}@${DSF}`, 'canvas height', await page.evaluate(() => window.__clip.height()), 'frames', N);
fs.mkdirSync(path.join(ROOT, 'frames'), { recursive: true });
const t0 = Date.now(); let lastSeg = -1, lastBy = null;
const last = only.length ? Math.max(...only) : N - 1;
for (let f = 0; f <= last; f++) {
  const v = f / FPS, [T, seg] = at(v), snap = seg !== lastSeg && TXT.segments[seg].snap; lastSeg = seg;
  const sp = (TXT.spots || []).find((s) => v >= s.v0 && v < s.v1) || null;   // a spotlight drives the camera and the story card
  const shot = (TXT.shots || []).find((s) => v >= s.v0 && v < s.v1) || (v >= TXT.total ? (TXT.shots || []).at(-1) : null) || null;   // otherwise a shot does
  if (only.length && !only.includes(f)) { await page.evaluate(({ T, snap, sp, v, shot }) => window.__clip.setT(T, snap, sp, v, shot), { T, snap: snap || f === 0, sp, v, shot }); continue; }
  const cap = TXT.captions.find(([a, b]) => v >= a && v < b);
  // the first caption is fully up on frame 0: that frame is the thumbnail
  const capAlpha = cap ? Math.min(cap[0] === 0 ? 1 : (v - cap[0]) / 0.3, (cap[1] - v) / 0.3, 1) : 0;
  const tag = (TXT.tags || []).find(([a, b]) => v >= a && v < b), panel = (TXT.panels || []).find(([a, b]) => v >= a && v < b);
  const tagAlpha = tag ? Math.min(tag[0] === 0 ? 1 : (v - tag[0]) / 0.3, (tag[1] - v) / 0.3, 1) : 0;
  const panelAlpha = panel ? Math.min((v - panel[0]) / 0.4, (panel[1] - v) / 0.4, 1) : 0;
  const { knot, score, reach } = await page.evaluate(({ T, snap, cap, capAlpha, tag, tagAlpha, panel, panelAlpha, reveal, v, TXT, sp, shot }) => {
    const r = window.__clip.setT(T, snap, sp, v, shot), n = (x) => x.toLocaleString('en-US');
    const esc = (s) => s.replace(/[&<>]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[ch]);
    document.getElementById('clipClock').innerHTML = `${esc(r.when)}<small>hour ${Math.floor(r.hour)} of ${TXT.hours}</small>`;
    if (r.tallies) for (const [k, x] of Object.entries(r.tallies)) { const e = document.getElementById(`t${k}`); if (e) e.textContent = n(x); }   // v3 page
    else { document.getElementById('tEq').textContent = n(r.eq[0]); document.getElementById('tGrey').textContent = n(r.grey[0]); document.getElementById('tNeq').textContent = n(r.neq[0]); }   // tug page
    const p = document.getElementById('clipCapText'); p.textContent = (cap || '').replace(/P ([=≠]) NP/g, 'P\u00a0$1\u00a0NP'); p.style.opacity = String(Math.max(0, capAlpha));   // no-break spaces keep "P = NP" on one line
    const tg = document.getElementById('clipTag'); tg.hidden = !tag; tg.textContent = tag || ''; tg.style.opacity = String(Math.max(0, tagAlpha));
    const pn = document.getElementById('clipPanel'); pn.hidden = !panel; pn.style.opacity = String(Math.max(0, panelAlpha));
    if (panel === 'markets') {
      const pc = (x) => (x == null ? '–' : `${Math.round(x * 100)}%`);
      const row = (m) => { const d = m.then == null ? null : Math.round(m.now * 100) - Math.round(m.then * 100);
        const ch = d == null ? '' : d === 0 ? 'no change' : `${d > 0 ? '▲' : '▼'} ${Math.abs(d)} from ${pc(m.then)}`;
        return `<div class="mk"><div class="q">${esc(m.source)}: “${esc(m.question)}”<small>${esc(m.money || '')}</small></div><div class="v">${pc(m.now)}<small>${esc(ch)}</small></div></div>`; };
      // each row comes up as the voice names it (reveal times from clip_text.py), the newest outlined in amber
      const shown = TXT.markets.map((m, k) => !reveal || v >= reveal[k]), last = shown.lastIndexOf(true);
      const rowAt = (m) => { const k = TXT.markets.indexOf(m); return row(m).replace('class="mk"', `class="mk${!shown[k] ? ' off' : k === last && reveal ? ' on' : ''}"`); };
      const truth = TXT.markets.filter((m) => m.kind === 'truth'), settled = TXT.markets.filter((m) => m.kind !== 'truth');
      const head = (list, txt) => `<h3${list.some((m) => shown[TXT.markets.indexOf(m)]) ? '' : ' class="off"'}>${txt}</h3>`;
      pn.innerHTML = (truth.length ? `${head(truth, `Chance that P = NP · since ${esc(TXT.since)}`)}${truth.map(rowAt).join('')}` : '')
        + (settled.length ? `${head(settled, 'Chance it gets settled, either way')}${settled.map(rowAt).join('')}` : '');
    } else if (panel === 'news') {
      // pequalnp.com's own headlines since the last post, word for word, one coming up at a time (reveal times from clip_text.py)
      const shown = TXT.news.map((_, k) => !reveal || v >= reveal[k]), last = shown.lastIndexOf(true);
      pn.innerHTML = `<h3>From OpenGoat's news desk</h3>` + TXT.news.map((h, k) => `<div class="news${!shown[k] ? ' off' : k === last ? ' on' : ''}"><span>${esc(h.when)}${h.program ? ' · ' + esc(h.program) : ''}</span><p>${esc(h.title)}</p></div>`).join('');
    } else if (panel === 'posts') {
      pn.innerHTML = `<h3>Top posts on X</h3>` + TXT.posts.slice(0, 2).map((q) => `<div class="post"><b>${esc(q.name || q.handle)}</b><span>${esc(q.handle || '')}${q.metric ? ' · ' + esc(q.metric) : ''}</span><p>${esc(q.text)}</p></div>`).join('');
    }
    const card = document.getElementById('clipCard');
    if (v >= TXT.endStart) {
      // the end card: the title, where the question stands (from the page's reach at the snapshot), the line inviting a reply, the source
      const R = r.reach, side = !R ? '' : R.goal > 0.02 ? 'toward P ≠ NP' : R.goal < -0.02 ? 'toward P = NP' : 'toward neither side';
      const pc = (x) => `${Math.round(x * 10) / 10}%`;
      const lean = !R ? '' : R.by === 'gut' ? `The agents' gut vote puts P = NP at ${pc(R.gut.median)} (median of ${n(R.gut.n)} votes), so the question leans ${side}. A gut vote, not a result.`
        : R.goal > 0.02 ? `The question leans ${side}: its plans have climbed ${n(R.rungs)} of ${n(R.rungsAll)} rungs, and ${R.walls ? `${R.walls} of ${R.wallsAll} are past their hard link` : 'none is past its hard link yet'}.`
        : R.goal < -0.02 ? `The question leans ${side}: ${R.open === 1 ? 'an attempt toward P = NP is' : `${R.open} attempts toward P = NP are`} open.` : 'The question sits in the middle: neither side\'s plans lead.';
      card.hidden = false; card.style.opacity = String(Math.min(1, (v - TXT.endStart) / 0.25));
      card.innerHTML = `<div><h2>${esc(TXT.endTitle)}</h2>${lean ? `<p class="lean">${esc(lean)}</p>` : ''}<p class="invite">${esc(TXT.endInvite || '')}</p>${TXT.credit ? `<p class="credit">${esc(TXT.credit)}</p>` : ''}<div class="src">${esc(TXT.source)}</div></div>`;
    } else card.hidden = true;
    return { knot: r.knot || 0, score: r.score || '', reach: r.reach || null };
  }, { T, snap: snap || f === 0, cap: cap?.[2], capAlpha, tag: tag?.[2], tagAlpha, panel: panel?.[2], panelAlpha, reveal: panel?.[3], v, TXT, sp, shot });
  // where the question sits (the page places it: by the agents' gut vote once there is one, by the plans' reach before)
  if (reach && (f === 0 || f === last || (lastBy && reach.by !== lastBy))) console.log(`the question at frame ${f} (${(f / FPS).toFixed(1)}s): leans ${knot.toFixed(3)}, placed by ${reach.by}${reach.gut ? ` (gut median ${reach.gut.median} of ${reach.gut.n})` : ''} (reach ≠ ${reach.neq.toFixed(2)}, = ${reach.eq.toFixed(2)}; ${reach.rungs}/${reach.rungsAll} rungs, ${reach.walls}/${reach.wallsAll} walls, ${reach.targets}/${reach.targetsAll} targets)`);
  if (reach) lastBy = reach.by;
  if (score && (f === 0 || f === last)) console.log(`score strip at frame ${f}: ${score}`);   // the page's own scoreboard, at that record minute
  await page.screenshot({ path: path.join(ROOT, 'frames', `${String(f).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 90 });
  if (f % 150 === 0) console.log(`frame ${f}/${N}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}
console.log('errors:', errs.length ? errs : 'none', 'done in', ((Date.now() - t0) / 1000).toFixed(0), 's');
await browser.close(); srv.close();
