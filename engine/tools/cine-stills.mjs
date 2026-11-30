// Renders chosen frames of a composition quickly with one shared browser, for contact sheets. Usage: node tools/cine-stills.mjs <Comp> <outDir> <scale> <frame> [frame...]
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import path from "path";
const [comp, out, scale, ...frames] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const puppeteerInstance = await openBrowser("chrome", { browserExecutable: process.env.PAKKA_BROWSER ?? null, chromiumOptions: { gl: "swangle" } });
const composition = await selectComposition({ serveUrl, id: comp, puppeteerInstance });
for (const f of frames) await renderStill({ serveUrl, composition, frame: Number(f), output: `${out}/${String(f).padStart(6, "0")}.png`, imageFormat: "png", scale: Number(scale), puppeteerInstance });
await puppeteerInstance.close({ silent: true });
