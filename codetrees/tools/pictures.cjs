// Draws the page's two pictures from the viz itself, panels hidden: site/home.jpg (640x360), site/versions.jpg (1280x720).
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '../viz'), type = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, q.url === '/' ? 'index.html' : q.url.split('?')[0]); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': type[path.extname(f)] || 'text/plain' }); r.end(b); }); }).listen(0, async () => {
  const b = await chromium.launch();
  for (const [name, w, h, dist] of [['versions', 1280, 720, 3.0], ['home', 640, 360, 2.9]]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
    await p.goto(`http://127.0.0.1:${srv.address().port}/`); await p.waitForFunction('window.codetree');
    await p.addStyleTag({ content: '.vz-hud,.vz-controls,.vz-stamp,#pop{display:none!important}' });
    await p.evaluate(([d]) => { codetree.frame(d); }, [dist]); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(__dirname, `../site/${name}.jpg`), type: 'jpeg', quality: 88 }); await p.close();
  }
  await b.close(); srv.close();
});
