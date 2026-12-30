// Drives the page in a browser, on a desktop and a phone, and checks what a
// reader would do. Usage: node tools/check_page.cjs [folder for screenshots]
const { chromium, devices } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const root = process.env.SITE || path.join(__dirname, '../viz'), page = process.env.SITE ? 'projects/codetrees/viz/' : '', out = process.argv[2];
const type = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
let bad = 0; const ok = (c, what) => { if (!c) { bad++; console.log('FAIL', what); } };
const srv = http.createServer((q, r) => { const f = path.join(root, q.url.split('?')[0].replace(/\/$/, '/index.html')); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': type[path.extname(f)] || 'text/plain' }); r.end(b); }); }).listen(0, async () => {
  const base = `http://127.0.0.1:${srv.address().port}/${page}`, b = await chromium.launch();
  const run = async (who, opt) => {
    const c = await b.newContext(opt), p = await c.newPage(); p.setDefaultTimeout(6000);
    p.on('pageerror', (e) => ok(false, `${who}: ${e.message}`));
    const open = async (hash) => { await p.goto('about:blank'); await p.goto(base + hash); await p.waitForFunction('window.codetree'); await p.waitForTimeout(500); };
    const shot = (n) => out && p.screenshot({ path: `${out}/${who}-${n}.png` });
    const press = (s) => (opt.hasTouch ? p.tap(s) : p.click(s)), text = (s) => p.innerText(s);
    await open(''); await shot('whole');
    const total = await text('#nf');
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${who}: scrolls sideways`);
    for (const id of ['play', 'views', 'share', 'reset']) { const q = await p.locator('#' + id).boundingBox(); ok(q && q.height >= 44 && q.width >= 44 && q.x >= 0 && q.x + q.width <= p.viewportSize().width, `${who}: #${id} is small or off screen`); }
    await press('#newto'); ok((await text('#note')).includes('projects'), `${who}: walk 1`); await shot('walk1');
    for (let i = 2; i < 5; i++) await press('#next');
    ok((await text('#note')).includes('Joel'), `${who}: walk 4`); await press('#next'); ok(await p.isHidden('#note'), `${who}: walk ends`);
    const hit = await p.evaluate(() => { const a = codetree.hits.find((h) => h.kind === 'author' && h.id === 1); return [a.x, a.y]; });
    await (opt.hasTouch ? p.touchscreen.tap(...hit) : p.mouse.click(...hit)); await p.waitForTimeout(500);
    ok((await text('#pop')).includes('Agent team'), `${who}: tapping a team`);
    const link = await p.evaluate('location.hash'); ok(/sel=t-/.test(link), `${who}: the address holds the team: ${link}`);
    await press('#share'); ok(/selected/.test(await text('.vz-share')), `${who}: share says what is shared`); await shot('share'); await p.keyboard.press('Escape');
    await open(link); ok((await text('#pop')).includes('Agent team'), `${who}: a link opens its view`);
    const id = await p.evaluate(() => codetree.H.layout(codetree.H.last).get(0).kids.find((k) => k.name === 'projects').id);
    await open('#view=whole&sel=n' + id);        // walk the tree by its names alone: down two, up one
    const seen = [];
    for (let i = 0; i < 2; i++) { const r = p.locator('.rows button').first(); ok((await r.boundingBox()).height >= 44, `${who}: a row is small`); await r.scrollIntoViewIfNeeded(); await (opt.hasTouch ? r.tap() : r.click()); seen.push(await text('#pop h2')); }
    await p.waitForTimeout(1000); await shot('inside');
    const up = p.locator('.way button').last(); await (opt.hasTouch ? up.tap() : up.click()); ok(new Set(seen).size === 2 && (await text('#pop h2')) === seen[0], `${who}: down and back up: ${seen}`);
    await press('#views'); await shot('views'); await press('a[href="#view=first-day"]'); await p.waitForTimeout(500);
    ok((await text('#date')) === '2026-10-11' && (await text('#nf')) !== total, `${who}: the first day`);
    await open('#view=folder-moves'); await shot('moving'); await p.waitForFunction(() => /play/i.test(document.getElementById('play').ariaLabel), null, { timeout: 9000 }); ok(+(await p.inputValue('#scrub')) === 178, `${who}: a replay stops where it should`);
    await open('#view=nonsense&at=1,2&sel=x&step=9e9'); ok((await text('#nf')) === total, `${who}: a bad link opens home`);
    await press('#play'); await p.waitForTimeout(900); const n = +(await text('#nf')); ok(n > 0 && n < +total, `${who}: play starts from the beginning`);
    await c.close();
  };
  await Promise.all([run('desktop', { viewport: { width: 1280, height: 800 } }), run('phone', { ...devices['iPhone 13'] }), run('small', { ...devices['iPhone SE'] })]);
  await b.close(); srv.close(); console.log(bad ? `${bad} failed` : 'page: all checks pass'); process.exit(bad ? 1 : 0);
});
