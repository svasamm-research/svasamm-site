#!/usr/bin/env python3
"""Cut a product screen for the site: a few rows for the desk, the columns that matter for a phone.

A whole screen shrunk to a phone's 320 px cannot be read (Mithun, 26 Dec 2026: cut them as the portfolio does,
desk and phone apart). A cut is rows of pieces; a piece joins ranges of the board, in CSS px, so columns can be
left out. Every row is scaled to the cut's width. What a cut shows must still add up: read it before shipping.

SRC holds the boards photographed at 4x (<Board>.png). Release 1's come from the Millingo canvas of 13 Dec 2026
(svasamm-design f8a50fb, built with canvas2/build.py, rendered by render-canvas-offline.mjs at deviceScaleFactor 4).

  python3 scripts/cut-screens.py SRC      writes public/screens/<name>.webp and <name>-phone.webp, prints their sizes
"""
import os
import sys

from PIL import Image

Z = 4
DESK, PHONE = 1240, 960  # px written: 542 and 320 CSS px at two and three times
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "screens")
# name: (desk rows, phone rows); a row is (board, x ranges, y ranges)
CUTS = {
    "millingo-cut-load": (
        [("PaddyEntry", [(160, 345), (355, 500), (520, 660), (690, 760), (795, 885)], [(214, 274), (444, 698)])],
        [("PaddyEntry", [(160, 330), (692, 760), (797, 885)], [(214, 274), (444, 698)])]),
    "millingo-cut-batch": (
        [("Batch", [(22, 150), (340, 425), (540, 672), (780, 906), (1036, 1182)], [(528, 782)])],
        [("Batch", [(22, 136), (558, 674), (796, 908)], [(528, 782)])]),
    "millingo-cut-cmr": (
        [("CMRHome", [(30, 692)], [(135, 274), (322, 385)])],
        [("CMRHome", [(36, 370)], [(136, 224)]), ("CMRHome", [(150, 278), (927, 1053)], [(449, 599)])]),
    "millingo-cut-bills": (
        [("PurchaseBills", [(172, 385), (495, 715), (738, 870), (893, 985)], [(214, 408), (614, 682)])],
        [("PurchaseBills", [(172, 336), (738, 870), (893, 975)], [(214, 408), (614, 682)])]),
    # The desk keeps the whole gate; a phone gets the weighbridge and two counts.
    "millingo-gate": (
        None,
        [("Gate", [(22, 322)], [(179, 322)]), ("Gate", [(336, 636)], [(179, 245)]), ("Gate", [(765, 1065)], [(179, 245)])]),
}


def piece(src, board, xs, ys):
    im = Image.open(os.path.join(src, board + ".png")).convert("RGB")
    out = Image.new("RGB", (sum(b - a for a, b in xs) * Z, sum(b - a for a, b in ys) * Z))
    y = 0
    for a, b in ys:
        x = 0
        for c, d in xs:
            out.paste(im.crop((c * Z, a * Z, d * Z, b * Z)), (x, y))
            x += (d - c) * Z
        y += (b - a) * Z
    return out


def cut(src, rows, width):
    parts = [piece(src, *r) for r in rows]
    parts = [p.resize((width, round(p.height * width / p.width)), Image.LANCZOS) for p in parts]
    gap = 24
    out = Image.new("RGB", (width, sum(p.height for p in parts) + gap * (len(parts) - 1)), "white")
    y = 0
    for p in parts:
        out.paste(p, (0, y))
        y += p.height + gap
    return out


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    for name, (desk, phone) in CUTS.items():
        for rows, width, file in ((desk, DESK, name), (phone, PHONE, name + "-phone")):
            if rows:
                im = cut(sys.argv[1], rows, width)
                im.save(os.path.join(OUT, file + ".webp"), quality=86, method=6)
                print(file, im.size)
