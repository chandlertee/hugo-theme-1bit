# Unscii

`unscii-16.woff2` and `unscii-16.ttf` are made from Viznut's `unscii-16.ttf`: https://viznut.fi/unscii/

Unscii is in the public domain, except for the `unscii-16-full` variant, which is GPL because it includes glyphs from GNU Unifont. This theme uses `unscii-16`, not `unscii-16-full`.

I changed two things, with [`scripts/build-font.py`](../../scripts/build-font.py): curly quotes are drawn as straight ones, and the baseline sits under the letters instead of at the bottom of the cell.
