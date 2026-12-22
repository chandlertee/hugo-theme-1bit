#!/usr/bin/env python3
"""Build assets/fonts/unscii-16.woff2 from Viznut's unscii-16.ttf.

    pip install fonttools brotli
    curl -O https://viznut.fi/unscii/unscii-16.ttf
    python3 scripts/build-font.py unscii-16.ttf assets/fonts/unscii-16.woff2

Use unscii-16, which is public domain. unscii-16-full is GPL.

Two changes, no glyphs redrawn:
  - The curly quotes look like accents ("I´m"), so they're pointed at the
    straight ones. The text itself keeps its curly quotes.
  - The font puts its baseline at the bottom of the 16-pixel cell, 3 pixels
    under the letters. Moving it up puts underlines where they belong and
    lines the text up with other fonts, like the math fallback.
"""
import sys
from fontTools.ttLib import TTFont

src, dst = sys.argv[1:3]
font = TTFont(src)
em = font["head"].unitsPerEm
drop = em * 3 // 16

glyf = font["glyf"]
for name in glyf.keys():
    glyph = glyf[name]
    if glyph.isComposite():
        continue  # its parts move
    if glyph.numberOfContours > 0:
        glyph.coordinates.translate((0, -drop))
        glyph.recalcBounds(glyf)
for name in glyf.keys():
    if glyf[name].isComposite():
        glyf[name].recalcBounds(glyf)

hhea, os2 = font["hhea"], font["OS/2"]
hhea.ascent = os2.sTypoAscender = os2.usWinAscent = em - drop
hhea.descent = os2.sTypoDescender = -drop
os2.usWinDescent = drop
hhea.lineGap = os2.sTypoLineGap = 0

for table in font["cmap"].tables:
    for curly, straight in {0x2018: 0x27, 0x2019: 0x27, 0x201C: 0x22, 0x201D: 0x22}.items():
        if curly in table.cmap and straight in table.cmap:
            table.cmap[curly] = table.cmap[straight]

font.flavor = "woff2"
font.save(dst)
