// node tools/stills.mjs <outDir> <comp> <f1,f2,...>  — render stills from one bundle (no video).
import { bundle } from '@remotion/bundler'; import { renderStill, selectComposition, openBrowser } from '@remotion/renderer'; import path from 'path';
const [out, comp, list] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts') });
const browser = await openBrowser('chrome', { browserExecutable: process.env.CHROME });
for (const f of list.split(',').map(Number)) { const c = await selectComposition({ serveUrl, id: comp, puppeteerInstance: browser }); await renderStill({ composition: c, serveUrl, frame: f, output: `${out}/${comp}_${String(f).padStart(4, '0')}.png`, puppeteerInstance: browser }); console.log('ok', f); }
await browser.close({ silent: true });
