#!/usr/bin/env python3
"""Photographs of the running app become the site's screens (Mithun, 31 Dec 2026: "I want the full latest").

SRC holds PNGs at 2x of Svasamm One v0.18.0 (commit b304b889a) on a demo mill with a year of records:
  <name>.png       1440 x 900, the whole window          -> public/screens/<name>.webp, 1600 x 1000
  mod-<id>.png     the page without the menu, 1.6 : 1     -> mod-<id>.webp, 1240 x 775
  ph-<id>.png      the app itself at 460 px wide          -> mod-<id>-phone.webp, 900 x 900
  tall-<id>.png    the desk page, cut to the columns that matter, for apps that do not open on a phone

⛔ Only full, colourful pages. The gate, daily report, stacks, planning and brokers have too little in the demo
mill, so they keep the design boards' pictures (scripts/module-screens.py). Demo firms only, never a client's.

  python3 scripts/app-screens.py SRC && node scripts/screen-versions.mjs
"""
import os
import sys

from PIL import Image

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "screens")
FULL = ("millingo-today millingo-cmr millingo-batch millingo-reports erp-finance erp-orders erp-receipts erp-inventory "
        "erp-reorder erp-ageing people-monthend people-payroll people-attendance").split()
MODS = "purchase quality production bags cmr sales gangs stores accounts cost".split()
NARROW = {"accounts": 58, "cmr": 98, "purchase": 58, "stores": 58, "quality": 54}  # id: where the square starts, in CSS px
CUT = {"production": (8, 190, 560), "bags": (8, 84, 570), "cost": (8, 340, 660), "sales": (8, 62, 610), "gangs": (8, 62, 640)}


def save(im, name):
    path = os.path.join(OUT, name + ".webp")
    im.save(path, quality=82, method=6)
    return f"{name} {os.path.getsize(path) // 1024}k"


if __name__ == "__main__":
    src = sys.argv[1]
    png = lambda n: Image.open(os.path.join(src, n + ".png")).convert("RGB")
    print(*[save(png(n).resize((1600, 1000), Image.LANCZOS), n) for n in FULL], sep="\n")
    print(*[save(png("mod-" + n).resize((1240, 775), Image.LANCZOS), "mod-" + n) for n in MODS], sep="\n")
    for n, y in NARROW.items():
        print(save(png("ph-" + n).crop((0, 2 * y, 920, 2 * y + 920)).resize((900, 900), Image.LANCZOS), f"mod-{n}-phone"))
    for n, (x, y, w) in CUT.items():
        print(save(png("tall-" + n).crop((2 * x, 2 * y, 2 * (x + w), 2 * (y + w))).resize((900, 900), Image.LANCZOS), f"mod-{n}-phone"))
