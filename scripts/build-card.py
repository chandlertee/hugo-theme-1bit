#!/usr/bin/env python3
"""Draw assets/images/1bit-card.png, the background of the title share cards:
the dark color, fading to the light one at the bottom through a Bayer dither.

    python3 scripts/build-card.py assets/images/1bit-card.png

Pixels are 6x6, the size of one font pixel in a 96px title.
"""
import struct
import sys
import zlib

W, H, PX = 1200, 630, 6
DARK, LIGHT = bytes.fromhex("222323"), bytes.fromhex("f0f6f0")
FADE, SOLID = 24, 14  # rows of dither, then rows of solid light, in 6px pixels


def bayer(n):
    if n == 1:
        return [[0]]
    q = bayer(n // 2)
    top = [[4 * v for v in r] + [4 * v + 2 for v in r] for r in q]
    return top + [[4 * v + 3 for v in r] + [4 * v + 1 for v in r] for r in q]


M = bayer(8)
rows = H // PX
raw = bytearray()
for y in range(rows):
    level = (y - (rows - SOLID - FADE)) / FADE
    line = b"".join(
        (LIGHT if level > (M[y % 8][x % 8] + 0.5) / 64 else DARK) * PX for x in range(W // PX)
    )
    raw += (b"\0" + line) * PX


def chunk(kind, data):
    body = kind + data
    return struct.pack(">I", len(data)) + body + struct.pack(">I", zlib.crc32(body))


with open(sys.argv[1], "wb") as f:
    f.write(
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", struct.pack(">IIBBBBB", W, H, 8, 2, 0, 0, 0))
        + chunk(b"IDAT", zlib.compress(bytes(raw), 9))
        + chunk(b"IEND", b"")
    )
