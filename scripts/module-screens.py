#!/usr/bin/env python3
"""The home page's module screens: SRC/desk/<id>.png (1204 px wide board) and SRC/phone/<id>.png (480 px wide), both
photographed at 2x, become public/screens/mod-<id>.webp and mod-<id>-phone.webp.

The boards are the design canvases of 26 Dec 2026 (svasamm-design, branch v017-six, cbc3f02), rendered by
svasamm-platform/scripts/render-canvas-offline.mjs. Mithun, 26 Dec 2026: every module is shown, released or not, with
no "Coming" label. Photographs of the running app replace them once v0.17.0 is in production.

⛔ What is not built is cut out: the Accounts board's "Send a photo of a bill" strip. The Production board's row of
drawing states at the top is cut too. No client's name may be on a board: look at every picture before shipping.

  python3 scripts/module-screens.py SRC
"""
import os
import sys

from PIL import Image

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "screens")
IDS = "gate purchase quality production daily stacks bags cmr planning sales brokers gangs stores accounts cost".split()
BLUE = (18, 87, 201)


def near(a, b):
    return all(abs(x - y) < 14 for x, y in zip(a, b))


def without_strip(im):
    """Take out the full-width blue strip and the gap under it."""
    x = im.width - 60
    rows = [y for y in range(150, im.height // 2) if near(im.getpixel((x, y)), BLUE)]
    a, b = rows[0] - 10, rows[-1] + 24
    out = Image.new("RGB", (im.width, im.height - (b - a)), "white")
    out.paste(im.crop((0, 0, im.width, a)), (0, 0))
    out.paste(im.crop((0, b, im.width, im.height)), (0, a))
    return out


def make(src, kind, name):
    im = Image.open(os.path.join(src, kind, name + ".png")).convert("RGB")
    if name == "production":
        im = im.crop((0, 150 if kind == "desk" else 256, im.width, im.height))
    if name == "accounts":
        im = without_strip(im)
    if kind == "desk":
        im = im.crop((0, 0, im.width, round(im.width / 1.6))).resize((1240, 775), Image.LANCZOS)
        path = f"mod-{name}.webp"
    else:  # a white edge, because a narrow board draws up to its sides
        page = Image.new("RGB", (im.width + 56, im.width + 56), "white")
        page.paste(im.crop((0, 0, im.width, im.width + 28)), (28, 28))
        im, path = page.resize((900, 900), Image.LANCZOS), f"mod-{name}-phone.webp"
    im.save(os.path.join(OUT, path), quality=80, method=6)
    return path, os.path.getsize(os.path.join(OUT, path)) // 1024


if __name__ == "__main__":
    for n in IDS:
        print(*make(sys.argv[1], "desk", n), *make(sys.argv[1], "phone", n))
