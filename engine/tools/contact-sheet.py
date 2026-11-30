"""Tiles numbered stills (<frame>.png) into contact sheets with a time label on each tile.
Usage: python tools/contact-sheet.py <dir> [per_sheet=24] [cols=4]   writes <dir>/S0.jpg, S1.jpg ..."""
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); from _win import utf8 as _u8; _u8()  # Windows: force UTF-8 for Tamil text
import sys, glob, os
from PIL import Image, ImageDraw
d = sys.argv[1]; per = int(sys.argv[2]) if len(sys.argv) > 2 else 24; cols = int(sys.argv[3]) if len(sys.argv) > 3 else 4
fs = sorted(glob.glob(os.path.join(d, "[0-9]*.png")), key=lambda p: int(os.path.basename(p)[:-4]))
w = 480
for k in range(0, len(fs), per):
    chunk = fs[k:k + per]; ims = [Image.open(f).convert("RGB") for f in chunk]
    h = int(ims[0].height * w / ims[0].width); rows = (len(ims) + cols - 1) // cols
    sh = Image.new("RGB", (cols * w, rows * h), "black"); dr = ImageDraw.Draw(sh)
    for i, (im, f) in enumerate(zip(ims, chunk)):
        x, y = (i % cols) * w, (i // cols) * h; sh.paste(im.resize((w, h)), (x, y))
        dr.rectangle([x, y, x + 120, y + 18], fill="black"); dr.text((x + 4, y + 3), f"{k + i} t={int(os.path.basename(f)[:-4]) / 30:.1f}", fill="yellow")
    sh.save(os.path.join(d, f"S{k // per}.jpg"), quality=82)
print("ok", (len(fs) + per - 1) // per, "sheets")
