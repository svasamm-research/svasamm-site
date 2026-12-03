#!/usr/bin/env python3
"""Build web-ready hero images from the design originals.

The design drop ships 4K-8K JPEGs (2-7MB each). This site is a Next.js STATIC EXPORT
with `images.unoptimized: true`, so next/image does no resizing or format conversion —
whatever lands in public/ is what the browser downloads. So we pre-process here.

Output: public/hero/<page-slug>.webp  (~1100px wide, WebP q78; shown at ~513 CSS px, so 2x is enough)

Naming by PAGE SLUG is deliberate: the app resolves a hero as `/hero/${slug}.webp`, so
there is no filename map to keep in sync — this SOURCES table is the single source of
truth for which photo belongs to which page.

Usage:  python3 scripts/optimize-hero-images.py [SRC_DIR]
        (default SRC_DIR: ~/Downloads/millingo-images)
"""
import re
import sys
from pathlib import Path
from PIL import Image, ImageOps

MAX_WIDTH = 1100
QUALITY = 78

# Heavy photos get a size ceiling (KB, from docs/overseas/image-audit.md section 4): the
# encoder lowers quality, then width, until the file fits. Slugs not listed keep q78.
TARGET_KB = {
    "rice-mill-software-odisha": 70,
    "rice-mill-software-bihar": 70,
    "rice-mill-software-uttar-pradesh": 70,
    "dms": 80,
    "dms-agri-farm-equipment-oem": 80,
    "erp-for-manufacturing": 60,
    "hrms-for-manufacturing": 70,
    "dms-electrical-electronics-oem": 80,
    "rice-mill-yield-recovery": 80,
}

# Photos taken off the site (unrelated or third-party stock, image audit 2 Dec 2026): their
# pages fall back to the gradient hero. Never rebuilt, even if the original is still on disk.
REMOVED = {
    "dms-vs-bizom", "dms-vs-fieldassist", "erp-for-services-firms",
    "erp-for-trading-distribution", "millingo-vs-dataman", "millingo-vs-samadhan",
    "crm", "crm-for-distribution", "service-desk", "service-desk-for-customer-support",
    "sales-pipeline-guide", "hrms-for-retail", "payroll-statutory-compliance-india",
}

# source filename (in SRC_DIR)            -> page slug (output basename)
SOURCES = {
    # core
    "home-v2.jpg": "home",   # replaced the original home.jpg on 2026-07-20
    "digital.jpg": "digital-healthcare",
    "digital-schools.png": "digital-schools",
    "home->solutions.jpg": "services",
    # products  (millingo pending: drop in `rice-mill-factory.jpg` -> "millingo")
    "rice-mill-factory.jpg": "millingo",
    "dms-channel-life-cycle.jpg": "dms",
    "erp.jpg": "erp",
    "hrms.jpg": "hrms",
    "crm.jpg": "crm",
    "service-desk.jpg": "service-desk",
    # millingo cluster
    "millingo-cmr-explained.jpg": "custom-milled-rice-cmr-process",
    "millingo-mill-recovery.jpg": "rice-mill-yield-recovery",
    "millingo-by-product.jpg": "rice-mill-byproduct-accounting",
    "millingo-gst.jpg": "gst-for-rice-mills",
    "millingo-best-mill-software.jpg": "best-rice-mill-software",
    "millingo-rice-software-price.jpg": "rice-mill-software-price",
    "millingo-west-bengal.jpg": "rice-mill-software-west-bengal",
    "millingo-uttar-pradesh.jpg": "rice-mill-software-uttar-pradesh",
    "millingo-odisha.jpg": "rice-mill-software-odisha",
    "millingo-bihar.jpg": "rice-mill-software-bihar",
    "compare-dataman.jpg": "millingo-vs-dataman",
    "compare-samadhan.jpg": "millingo-vs-samadhan",
    # dms cluster
    "guide-oem-distributor.jpg": "oem-distributor-management",
    "dms-coding-and-marking.jpg": "dms-coding-marking-oem",
    "dms-packaging-and-industrial.jpg": "dms-packaging-machinery-oem",
    "dms-electrical-and-electronics.jpg": "dms-electrical-electronics-oem",
    "dms-pharma-medical-devices.jpg": "dms-pharma-medical-device-oem",
    "dms-automative-components.jpg": "dms-automotive-aftermarket-oem",
    "dms-hvac.jpg": "dms-hvac-equipment-oem",
    "dms-agri-quipments.jpg": "dms-agri-farm-equipment-oem",
    "compare-bizom.jpg": "dms-vs-bizom",
    "compare-fieldassist.jpg": "dms-vs-fieldassist",
    # erp cluster
    "guide-erp-implementation.jpg": "erp-implementation-guide",
    "erp-manufacturing.jpg": "erp-for-manufacturing",
    "erp-trading.jpg": "erp-for-trading-distribution",
    "erp-services.jpg": "erp-for-services-firms",
    # hrms cluster
    "guide-payroll-compliance.jpg": "payroll-statutory-compliance-india",
    "hrms-manufacturing.jpg": "hrms-for-manufacturing",
    "hrms-retail.jpg": "hrms-for-retail",
    "hrms-healthcare.jpg": "hrms-for-hospitals-clinics",
    # crm cluster
    "guide-crm-pipeline.jpg": "sales-pipeline-guide",
    "crm-b2b.jpg": "crm-for-b2b-sales",
    "crm-services.jpg": "crm-for-services-firms",
    "crm-distribution.jpg": "crm-for-distribution",
    # service desk cluster
    "sd-itsm.jpg": "itsm-fundamentals-guide",
    "sd-internal-it.jpg": "service-desk-for-internal-it",
    "sd-msp.jpg": "service-desk-for-msps",
    "sd-customer-support.jpg": "service-desk-for-customer-support",
}

# Deliberately unused: the design drop had two photos for three guides. Kept here so a
# future reader knows they were considered, not missed.
SPARES = ("dms-oem-guide.jpg", "hrms-payroll.jpg", "crm-pipeline.jpg",
          "home.jpg")  # superseded by home-v2.jpg


def save(im: Image.Image, dst: Path, slug: str) -> None:
    """Write im as WebP at MAX_WIDTH and QUALITY; if the slug has a TARGET_KB ceiling, step
    quality down to 55, then width down to 900, until the file fits."""
    if im.width > MAX_WIDTH:
        im = im.resize((MAX_WIDTH, round(im.height * MAX_WIDTH / im.width)), Image.LANCZOS)
    limit = TARGET_KB.get(slug)
    q = QUALITY
    while True:
        im.save(dst, "WEBP", quality=q, method=6)  # method=6 = smallest file
        if not limit or dst.stat().st_size <= limit * 1000:
            return
        if q > 55:
            q -= 5
        elif im.width > 900:
            im = im.resize((im.width - 100, round(im.height * (im.width - 100) / im.width)), Image.LANCZOS)
        else:
            return


def shrink_existing(out_dir: Path) -> None:
    """The design originals are not kept in the repo. Bring files already in public/hero/
    down to MAX_WIDTH and their size ceiling, in place, same names. Idempotent."""
    for f in sorted(out_dir.glob("*.webp")):
        if f.stem in REMOVED:
            f.unlink()
            print(f"{f.stem:<38} removed")
            continue
        limit = TARGET_KB.get(f.stem)
        with Image.open(f) as im:
            im.load()
            if im.width <= MAX_WIDTH and not (limit and f.stat().st_size > limit * 1000):
                continue
            before = f.stat().st_size
            save(im.convert("RGB"), f, f.stem)
        print(f"{f.stem:<38} {before/1e3:6.0f}KB -> {f.stat().st_size/1e3:6.0f}KB")


def main() -> int:
    src_dir = Path(sys.argv[1] if len(sys.argv) > 1 else "~/Downloads/millingo-images").expanduser()
    out_dir = Path(__file__).resolve().parent.parent / "public" / "hero"
    out_dir.mkdir(parents=True, exist_ok=True)

    written, missing, total_in, total_out, slugs = 0, [], 0, 0, []
    for name, slug in sorted(SOURCES.items(), key=lambda kv: kv[1]):
        src = src_dir / name
        if not src.exists():
            missing.append(name)
            continue
        dst = out_dir / f"{slug}.webp"
        if slug in REMOVED:
            continue
        slugs.append(slug)
        if dst.exists() and dst.stat().st_mtime >= src.stat().st_mtime:
            continue  # already built from this source
        with Image.open(src) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")  # honour camera orientation
            save(im, dst, slug)
        total_in += src.stat().st_size
        total_out += dst.stat().st_size
        written += 1
        print(f"{slug:<38} {src.stat().st_size/1e6:6.1f}MB -> {dst.stat().st_size/1e3:6.0f}KB")

    shrink_existing(out_dir)

    # Emit the manifest the app reads, so the slug list can never drift from the files
    # actually on disk. Pages whose slug is absent fall back to the gradient-only hero.
    manifest = Path(__file__).resolve().parent.parent / "lib" / "heroes.ts"
    # Derive the slug list from the .webp files actually in public/hero/ (not just this
    # run's inputs) so processing a single new image never drops the other heroes.
    disk_slugs = sorted(p.stem for p in out_dir.glob("*.webp") if re.fullmatch(r"[a-z0-9-]+", p.stem))
    manifest.write_text(
        "// AUTO-GENERATED by scripts/optimize-hero-images.py — do not hand-edit.\n"
        "// Slugs with a hero photo at /hero/<slug>.webp. Absent => gradient-only hero.\n"
        "export const HERO_SLUGS = new Set([\n"
        + "".join(f'  "{s}",\n' for s in disk_slugs)
        + "]);\n"
    )

    if written:
        print(f"\n{written} encoded  {total_in/1e6:.0f}MB -> {total_out/1e6:.1f}MB "
              f"({100 - total_out/total_in*100:.1f}% smaller)")
    else:
        print("\nnothing re-encoded (all up to date)")
    print(f"manifest: {manifest.relative_to(manifest.parent.parent)} ({len(disk_slugs)} slugs)")
    if missing:
        print(f"missing sources ({len(missing)}): {', '.join(missing)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
