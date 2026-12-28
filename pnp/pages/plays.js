
// Tells the page's own data layer when a video here starts, passes 10, 25, 50 and 75%, and ends: Google Analytics' own names, once each
// per page view. It sends nothing itself: only a rule in Joel's Tag Manager can pass these on. Skipping ahead doesn't count as watching.
{
  const marks = [10, 25, 50, 75];
  for (const v of document.querySelectorAll('video')) {
    const sent = new Set(); let last = 0;
    const tell = (event, pct) => {
      if (!Array.isArray(window.dataLayer) || sent.has(pct)) return; sent.add(pct);
      const file = new URL(v.currentSrc || v.src, location.href).pathname;
      window.dataLayer.push({ event, video_provider: 'self', video_title: file.split('/').pop().replace(/\.\w+$/, ''), video_url: file,
        video_percent: pct, video_current_time: Math.round(v.currentTime), video_duration: Math.round(v.duration || 0) });
    };
    v.addEventListener('playing', () => { last = v.currentTime; tell('video_start', 0); });
    v.addEventListener('seeking', () => { last = v.currentTime; });   // the new place, set before the first timeupdate there
    v.addEventListener('timeupdate', () => {
      const now = v.currentTime; if (v.seeking) return;
      for (const m of marks) { const t = v.duration * m / 100; if (last < t && now >= t) tell('video_progress', m); }
      last = now;
    });
    v.addEventListener('ended', () => tell('video_complete', 100));
  }
}
