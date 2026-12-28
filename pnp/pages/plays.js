
// Tells the page's own data layer when a video here starts, passes 25, 50 and 75%, and ends: Google Analytics' own event names, once
// each per page view, with the video's file name, the milestone and this page's path, and nothing about the visitor. It sends nothing itself: only a rule in Joel's Tag Manager can pass these on. Skipping ahead doesn't count as watching.
{
  const marks = [25, 50, 75];
  for (const v of document.querySelectorAll('video')) {
    const sent = new Set(); let last = 0;
    const tell = (event, pct) => {
      if (!Array.isArray(window.dataLayer) || sent.has(pct)) return; sent.add(pct);
      const file = new URL(v.currentSrc || v.src, location.href).pathname.split('/').pop();   // no query string
      window.dataLayer.push({ event, video_title: file, video_percent: pct, page_path: location.pathname });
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
