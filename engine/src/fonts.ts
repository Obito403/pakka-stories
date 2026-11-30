// Loads the bundled Noto Sans Tamil / Noto Sans fonts from public/fonts, so every machine (Windows has no Noto Sans
// Tamil by default and would fall back to Nirmala UI) renders exactly the glyphs and widths tools/text-widths.py measures.
// Same font files as the Linux system fonts the completed videos used, so existing renders stay identical.
//
// A render must never continue on a fallback font: if any face fails to load, or the browser still does not match
// Tamil text to Noto Sans Tamil afterwards, the render is cancelled with an error (cancelRender) instead of silently
// producing frames with Nirmala UI / tofu boxes. Per-character coverage of the video's text is checked before render
// and in QA by tools/font-check.py.
import { cancelRender, continueRender, delayRender, staticFile } from "remotion";

const FACES: [string, string, string][] = [
  ["Noto Sans Tamil", "NotoSansTamil-Regular.ttf", "400"],
  ["Noto Sans Tamil", "NotoSansTamil-Bold.ttf", "700"],
  ["Noto Sans", "NotoSans-Regular.ttf", "400"],
  ["Noto Sans", "NotoSans-Bold.ttf", "700"],
];

// Every Tamil consonant, vowel, vowel sign and virama: the bundled face must cover all of them.
const TAMIL_PROBE = "அஆஇஈஉஊஎஏஐஒஓஔஃகஙசஞடணதநபமயரலவழளறனஜஷஸஹாிீுூெேைொோௌ்";

if (typeof document !== "undefined" && typeof FontFace !== "undefined") {
  const handle = delayRender("Loading bundled Tamil fonts");
  Promise.all(
    FACES.map(([family, file, weight]) => {
      const src = `url('${staticFile(`fonts/${file}`)}') format('truetype')`;
      const face = new FontFace(family, src, { weight });
      // Same file under a private alias: the reference the applied() check compares against.
      const ref = new FontFace(`PakkaRef ${family}`, src, { weight });
      return Promise.all([face.load(), ref.load()]).then(
        ([f, r]) => { document.fonts.add(f); document.fonts.add(r); },
        (e) => { throw new Error(`Font ${file} (${family} ${weight}) failed to load from public/fonts: ${e}`); },
      );
    }),
  )
    .then(() => {
      // document.fonts.check() alone returns true when nothing matches, so also prove the face is really applied:
      // the probe text must measure the same with the family name as with a private alias of the bundled file.
      // (Comparing against the generic fallback failed on Linux, where the fallback for Tamil is the identical
      // system Noto Sans Tamil file. A Nirmala UI / tofu fallback still measures differently from the alias.)
      const ctx = document.createElement("canvas").getContext("2d");
      const applied = (family: string, weight: string, text: string) => {
        if (!ctx) return true;
        ctx.font = `${weight} 48px "${family}", monospace`;
        const withFace = ctx.measureText(text).width;
        ctx.font = `${weight} 48px "PakkaRef ${family}", monospace`;
        return Math.abs(withFace - ctx.measureText(text).width) <= 0.5;
      };
      const missing = FACES.filter(([family, , weight]) => {
        const probe = family.includes("Tamil") ? TAMIL_PROBE : "Pakka Stories 0123456789";
        return !document.fonts.check(`${weight} 48px "${family}"`, probe) || !applied(family, weight, probe);
      });
      if (missing.length) {
        throw new Error(`Bundled fonts loaded but not usable for: ${missing.map(([f, , w]) => `${f} ${w}`).join(", ")}`);
      }
      continueRender(handle);
    })
    .catch((e) => {
      console.error("FONT CHECK FAILED, cancelling render (Tamil text would fall back to another font)", e);
      cancelRender(e instanceof Error ? e : new Error(String(e)));
    });
}
