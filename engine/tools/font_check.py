"""Glyph coverage check: every character a video draws must exist in the bundled fonts, or Chromium silently swaps
in another font (Nirmala UI on Windows) or draws tofu boxes. Run it before rendering; qa.py runs it again.

Usage: python tools/font_check.py <name>
Reads src/<name>/subs.json (or narration.srt) and the quoted strings in src/<name>/*.ts / *.tsx, then checks each
character against public/fonts in the engine's font order ('Noto Sans Tamil', 'Noto Sans'), Regular and Bold:
  - Tamil block characters (U+0B80-U+0BFF) must be in Noto Sans Tamil itself,
  - every other visible character must be in Noto Sans Tamil or Noto Sans.
A missing letter, vowel sign, digit or punctuation mark is a FAIL (exit 1): Tamil words would be drawn in another
font or as tofu boxes. A missing symbol or emoji (arrows, ≈, ✓, 🙏, ...) is a WARN: Chromium draws it with a system
symbol/emoji font, so it renders, but it can look different on another machine; check it in the stills.
Needs fontTools (python -m pip install --user fonttools; setup.ps1 installs it).
"""
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); from _win import utf8 as _u8; _u8()  # Windows: force UTF-8 for Tamil text
import json, os, re, sys, unicodedata

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
FONTS = os.path.join(ROOT, "public", "fonts")
# characters that are never drawn as glyphs: whitespace, joiners, direction marks, BOM
INVISIBLE = set("​‌‍‎‏⁠﻿")


def _cmap(file):
    from fontTools.ttLib import TTFont
    return set(TTFont(os.path.join(FONTS, file), lazy=True).getBestCmap())


def texts_of(name):
    """(text, where) for every string the video can draw."""
    d = os.path.join(ROOT, "src", name)
    out = []
    subs = os.path.join(d, "subs.json")
    if os.path.exists(subs):
        out += [(s["text"], f"subs.json {s['start']:.2f}s") for s in json.load(open(subs, encoding="utf-8"))]
    elif os.path.exists(os.path.join(d, "narration.srt")):
        srt = open(os.path.join(d, "narration.srt"), encoding="utf-8").read().strip()
        out += [(" ".join(b.split("\n")[2:]), f"narration.srt cue {b.split(chr(10))[0]}") for b in re.split(r"\n\s*\n", srt)]
    for f in sorted(os.listdir(d)) if os.path.isdir(d) else []:
        if f.endswith((".ts", ".tsx")):
            src = open(os.path.join(d, f), encoding="utf-8").read()
            for ln, line in enumerate(src.split("\n"), 1):
                if line.lstrip().startswith("//"):
                    continue  # plan comments are not drawn
                for m in re.findall(r'"([^"\n]+)"|\'([^\'\n]+)\'|`([^`\n]+)`', line):
                    t = next(x for x in m if x)
                    if not t.isascii():  # ASCII strings are ids/colours/paths; ASCII is always covered anyway
                        out.append((t, f"{f}:{ln}"))
    return out


def check(name):
    """Returns (missing, symbols, n_texts). missing (FAIL) and symbols (WARN) map 'U+XXXX c NAME' -> up to 3 places."""
    tamil = _cmap("NotoSansTamil-Regular.ttf") & _cmap("NotoSansTamil-Bold.ttf")
    latin = _cmap("NotoSans-Regular.ttf") & _cmap("NotoSans-Bold.ttf")
    texts = texts_of(name)
    missing, symbols = {}, {}
    for t, where in texts:
        for ch in t:
            cp = ord(ch)
            if ch.isspace() or ch in INVISIBLE or unicodedata.category(ch) == "Cc":
                continue
            ok = cp in tamil if 0x0B80 <= cp <= 0x0BFF else (cp in tamil or cp in latin)
            if not ok:
                key = f"U+{cp:04X} {ch} {unicodedata.name(ch, '?')}"
                sym = unicodedata.category(ch)[0] == "S" or 0xFE00 <= cp <= 0xFE0F or cp == 0x20E3 or cp >= 0x1F000
                places = (symbols if sym else missing).setdefault(key, [])
                if len(places) < 3:
                    places.append(f"{where}: {t[:40]!r}")
    return missing, symbols, len(texts)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    try:
        miss, syms, n = check(sys.argv[1])
    except ImportError:
        sys.exit("FAIL: fontTools is not installed. Run: python -m pip install --user fonttools")
    if not n:
        sys.exit(f"FAIL: no text found for '{sys.argv[1]}' (src/{sys.argv[1]}/subs.json missing?)")
    for label, d in (("MISSING", miss), ("SYMBOL ", syms)):
        for k, places in d.items():
            print(f"{label} {k}\n    " + "\n    ".join(places))
    if syms:
        print(f"warn: {len(syms)} symbols/emoji are not in the bundled fonts and use a system fallback font: {''.join(k.split()[1] for k in syms)}")
    print(f"FONT CHECK {sys.argv[1]}: {n} strings, " + (f"FAIL ({len(miss)} characters not in the bundled fonts)" if miss else "PASS (every character is in the bundled fonts)"))
    sys.exit(1 if miss else 0)
