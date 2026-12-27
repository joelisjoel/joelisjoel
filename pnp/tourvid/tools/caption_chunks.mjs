// The pieces the player cuts each line's caption into -> v<n>/captions_chunks.json (read by caption_times.py).
//   V=v2 node tools/caption_chunks.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, VID, startServer, launch, openPlayer } from './serve.mjs';
const { server, base } = await startServer(), browser = await launch(), { page } = await openPlayer(browser, base);
fs.writeFileSync(path.join(ROOT, VID, 'captions_chunks.json'), JSON.stringify(await page.evaluate(() => player.chunks()), null, 1));
await browser.close(); server.close();
