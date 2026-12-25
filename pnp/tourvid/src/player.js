// Timeline assembly + per-frame rendering. Loaded by player.html; driven by
// tools/render.mjs (frames) and tools/preview.mjs (contact sheets), or live
// in a browser for scrubbing (?t=seconds, or play mode).
//
// Scene contract (scenes/chN-*.js):
//   export default { id: 'ch1', shots: { <lineId>: [shot, shot, ...], ... } }
// Each narration line's slot is split among its shots by weight (hard cuts).
// A shot is either a function draw(g, s) or { draw, w = 1, wipe = false }.
//   s = { t, dur, p, lt, lp, line, chapter, T, frame }
//     t/dur/p : seconds into shot / shot length / t/dur (0..1)
//     lt/lp   : seconds / progress into the whole narration line
//     T       : absolute video time (use for beat-synced pulses)
// Shots must be pure functions of time (no state carried between frames).
import { W, H, FPS, C, FONT, GLOW } from './tokens.js';
import { G } from './g.js';
import { clamp, seg, easeOut, rng } from './ease.js';

const CAPTION = { size: 40, maxW: 1560, y: H - 84 };  // bottom row inside title-safe (5% from the edge), Ops ruling Dec 25
const WIPE_S = 0.25;

const V = new URLSearchParams(location.search).get('v') || 'v0';
export async function createPlayer(canvas, { captions = true, only = null } = {}) {
  const timing = await (await fetch(`../${V}/timing.json`, { cache: 'no-store' })).json();
  for (const f of [`400 40px ${FONT.mono}`, `700 40px ${FONT.mono}`, `700 40px ${FONT.title}`, `400 40px ${FONT.sans}`, `700 40px ${FONT.sans}`]) await document.fonts.load(f);
  let endCard = null;
  try { endCard = (await import(`../${V}/scenes/end.js?v=${Date.now()}`)).default; } catch (e) { console.error('end card load failed', e); }
  const HOLD = only ? 0 : (timing.hold || 0);

  const shots = [];
  for (const ch of timing.chapters) {
    if (only && ch.id !== only) continue;
    let mod;
    try { mod = (await import(`../${V}/scenes/${ch.id}.js?v=${Date.now()}`)).default; }
    catch (e) { console.error('scene load failed', ch.id, e); mod = { shots: {} }; }
    for (const line of ch.lines) {
      let list = (mod.shots && mod.shots[line.id]) || [placeholder];
      list = list.map(s => typeof s === 'function' ? { draw: s, w: 1 } : { w: 1, ...s });
      const wsum = list.reduce((a, s) => a + s.w, 0);
      let t0 = line.start;
      list.forEach((s, i) => {
        const dur = line.dur * s.w / wsum;
        shots.push({ ...s, start: t0, dur, line, chapter: ch, first: i === 0 && line === ch.lines[0] });
        t0 += dur;
      });
    }
  }

  const ctx = canvas.getContext('2d');
  const g = new G(ctx);
  const t0 = only ? shots[0].start : 0;
  const total = only ? shots.at(-1).start + shots.at(-1).dur - t0 : timing.total + HOLD;

  function drawShot(sh, T) {
    const t = clamp(T - sh.start, 0, sh.dur - 1e-6);
    const s = { t, dur: sh.dur, p: t / sh.dur, lt: T - sh.line.start, lp: clamp((T - sh.line.start) / sh.line.dur), line: sh.line, chapter: sh.chapter, T, frame: Math.round(T * FPS) };
    ctx.save(); g.clear();
    try { sh.draw(g, s); } catch (e) { console.error(sh.line.id, e); errorCard(g, sh.line.id, e); }
    ctx.restore();
  }

  function renderAt(T) {
    if (!only && T >= timing.total && endCard) {   // the end card, held after the last line
      const t = T - timing.total;
      ctx.save(); g.clear();
      try { endCard.draw(g, { t, dur: HOLD, p: t / HOLD, T, frame: Math.round(T * FPS) }); } catch (e) { console.error('end', e); errorCard(g, 'end', e); }
      ctx.restore(); vignette(g); return;
    }
    const i = shots.findIndex(s => T >= s.start && T < s.start + s.dur);
    const sh = shots[i < 0 ? shots.length - 1 : i];
    const into = T - sh.start;
    if (sh.wipe && i > 0 && into < WIPE_S) {
      // Quick wipe: previous shot frozen at its last frame, new one revealed left->right.
      const prev = shots[i - 1];
      drawShot(prev, prev.start + prev.dur - 1e-3);
      const x = W * easeOut(into / WIPE_S);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, x, H); ctx.clip(); drawShot(sh, T); ctx.restore();
      g.line(x, 0, x, H, { color: C.amber, width: 4, glow: 0 });
    } else drawShot(sh, T);

    if (sh.first && sh.chapter.stamp !== false && sh.chapter.id !== timing.chapters[0].id) chapterStamp(g, sh.chapter, T - sh.chapter.start);
    if (captions) caption(g, sh.line, T);
    vignette(g);
  }

  return {
    timing, shots, total, t0,
    frames: Math.round(total * FPS),
    renderFrame(n) { renderAt(t0 + n / FPS + 1e-4); },
    renderAt,
  };
}

function placeholder(g, s) {
  g.grid({ alpha: 0.6 });
  g.text(`[${s.line.id}] scene not written yet`, W / 2, H / 2 - 40, { size: 44, color: C.amber });
  g.text(`${s.chapter.title}`, W / 2, H / 2 + 30, { size: 32, color: C.dim });
}

function errorCard(g, id, e) {
  g.clear('#200'); g.text(`ERROR in ${id}: ${e.message}`.slice(0, 90), W / 2, H / 2, { size: 30, color: C.red });
}

// Chapter stamp: a dark tab that slides in top-left over the first ~1.8 s of a chapter.
function chapterStamp(g, ch, t) {
  if (t > 1.8) return;
  const num = String(ch.n ?? ch.id.replace(/\D/g, ''));
  const a = t < 0.12 ? t / 0.12 : clamp((1.8 - t) / 0.3);
  const y = 96, h = 64;
  const w = 130 + g.measure(ch.title.toUpperCase(), { size: 40, font: 'title', weight: 700, spacing: 2 });
  const x = 64 - (1 - easeOut(t / 0.2)) * 400;
  g.with(c => { c.globalAlpha = a; c.fillStyle = 'rgba(9,12,11,0.9)'; c.fillRect(x, y - h / 2, w, h); c.fillStyle = C.amber; c.fillRect(x, y + h / 2 - 3, w, 3); });
  g.text(num.padStart(2, '0'), x + 22, y + 2, { size: 26, font: 'mono', weight: 700, color: C.amber, align: 'left', alpha: a });
  g.text(ch.title.toUpperCase(), x + 92, y + 3, { size: 40, font: 'title', weight: 700, color: C.fg, align: 'left', alpha: a, spacing: 2 });
}

// Subtitles: shown while the line is being spoken. Long lines are split at sentence boundaries so at most 2 rows show.
function caption(g, line, T) {
  const lt = T - line.start;
  if (!line.text || lt > line.speech + 0.25) return;
  const chunks = splitCaption(line.text, g);
  const totalChars = chunks.reduce((a, c) => a + c.length, 0);
  let acc = 0, cur = chunks[0];
  for (const c of chunks) { if (lt / line.speech >= acc / totalChars) cur = c; acc += c.length; }
  const rows = wrap(g, cur);
  const lh = CAPTION.size * 1.3, top = CAPTION.y - (rows.length - 1) * lh;
  const wmax = Math.max(...rows.map(r => g.measure(r, { size: CAPTION.size, font: 'sans' })));
  g.with(c => { c.fillStyle = 'rgba(9,12,11,0.82)'; c.fillRect(W / 2 - wmax / 2 - 22, top - CAPTION.size * 0.78, wmax + 44, (rows.length - 1) * lh + CAPTION.size * 1.56); });
  rows.forEach((r, k) => g.text(r, W / 2, top + k * lh, { size: CAPTION.size, font: 'sans', color: C.fg }));
}

const capCache = new Map();
function splitCaption(text, g) {
  if (capCache.has(text)) return capCache.get(text);
  const sentences = text.match(/[^.!?]+[.!?]*/g).map(s => s.trim()).filter(Boolean);
  const out = [];
  for (const s of sentences) {
    const last = out.at(-1);
    if (last && wrap(g, last + ' ' + s).length <= 2 && (last + s).length < 95) out[out.length - 1] = last + ' ' + s;
    else out.push(s);
  }
  capCache.set(text, out); return out;
}

function wrap(g, text) {
  const words = text.split(' '); const rows = []; let row = '';
  for (const w of words) {
    const t = row ? row + ' ' + w : w;
    if (g.measure(t, { size: CAPTION.size, font: 'sans' }) > CAPTION.maxW && row) { rows.push(row); row = w; } else row = t;
  }
  if (row) rows.push(row); return rows;
}

// A soft vignette: the film's only overlay.
function vignette(g) {
  g.with(c => {
    const v = c.createRadialGradient(W / 2, H / 2, H * 0.55, W / 2, H / 2, H * 1.1);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.45)');
    c.fillStyle = v; c.fillRect(0, 0, W, H);
  });
}
