// Loads the bundled Noto Sans Tamil / Noto Sans fonts from public/fonts, so every machine (Windows has no Noto Sans
// Tamil by default and would fall back to Nirmala UI) renders exactly the glyphs and widths tools/text-widths.py measures.
// Same font files as the Linux system fonts the completed videos used, so existing renders stay identical.
import { continueRender, delayRender, staticFile } from "remotion";

const FACES: [string, string, string][] = [
  ["Noto Sans Tamil", "NotoSansTamil-Regular.ttf", "400"],
  ["Noto Sans Tamil", "NotoSansTamil-Bold.ttf", "700"],
  ["Noto Sans", "NotoSans-Regular.ttf", "400"],
  ["Noto Sans", "NotoSans-Bold.ttf", "700"],
];

if (typeof document !== "undefined" && typeof FontFace !== "undefined") {
  const handle = delayRender("Loading bundled Tamil fonts");
  Promise.all(
    FACES.map(([family, file, weight]) => {
      const face = new FontFace(family, `url('${staticFile(`fonts/${file}`)}') format('truetype')`, { weight });
      return face.load().then((f) => { document.fonts.add(f); });
    }),
  )
    .catch((e) => console.error("Font load failed; text widths may differ", e))
    .finally(() => continueRender(handle));
}
