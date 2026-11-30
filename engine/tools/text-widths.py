"""Measures real rendered text widths (Noto Sans Tamil Bold, complex-script shaping via raqm) for every string a video
uses, so graphics can fit text inside boxes and subtitles can break into single lines exactly.
Usage: python tools/text-widths.py <name>   reads src/<name>/shots.ts + src/<name>/subs.json, writes src/<name>/textw.json
Output: { text: width at font-size 100 } (scene units scale linearly with font size). Also stores every word of the subtitles."""
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); from _win import utf8 as _u8; _u8()  # Windows: force UTF-8 for Tamil text
import json, re, sys
from PIL import ImageFont

name = sys.argv[1]
from PIL import features
_F = _o.path.join(_o.path.dirname(_o.path.abspath(__file__)), "..", "public", "fonts")
if not features.check("raqm"):
    print("WARNING: Pillow has no RAQM (complex-script shaping); Tamil widths may be off by a few %. Run: python -m pip install --upgrade pillow")
_LAYOUT = ImageFont.Layout.RAQM if features.check("raqm") else ImageFont.Layout.BASIC
font = ImageFont.truetype(_o.path.join(_F, "NotoSansTamil-Bold.ttf"), 100, layout_engine=_LAYOUT)
latin = ImageFont.truetype(_o.path.join(_F, "NotoSans-Bold.ttf"), 100)
texts = set()
src = open(f"src/{name}/shots.ts", encoding="utf-8").read()
texts |= {m for m in re.findall(r'"([^"\n]{1,80})"', src) if not re.fullmatch(r"[a-zA-Z0-9_#./ -]*", m) or " " in m or len(m) > 2}
for s in json.load(open(f"src/{name}/subs.json", encoding="utf-8")):
    texts.add(s["text"])
    texts |= set(s["text"].split())
    texts.add(" ")


def width(t):
    # Tamil font for Tamil runs; it also covers Latin digits/letters, which is what the browser falls back to first
    return font.getlength(t)


out = {t: round(width(t), 1) for t in sorted(texts)}
json.dump(out, open(f"src/{name}/textw.json", "w", encoding="utf-8"), ensure_ascii=False)
print(len(out), "strings measured")
