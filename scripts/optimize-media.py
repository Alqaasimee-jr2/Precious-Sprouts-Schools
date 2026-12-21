#!/usr/bin/env python3
"""
Batch optimize raw school photography (JPEG / MPO / PNG) into clean kebab-case
WebP assets under public/images/campus/ with EXIF orientation fixed & stripped.

Usage:
  python3 scripts/optimize-media.py [--input DIR] [--output DIR] [--manifest FILE]
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

from PIL import Image, ImageOps

CURATED_SLUGS: dict[str, str] = {
    "blue house.JPG": "blue-house",
    "class.JPG": "class",
    "classroom.JPG": "classroom",
    "cooking practice.JPG": "cooking-practice",
    "cultural day.JPG": "cultural-day",
    "independence day.JPG": "independence-day",
    "long jump girl.JPG": "long-jump-girl",
    "long jump.JPG": "long-jump",
    "lower primary.JPG": "lower-primary",
    "mosque and kids praying.JPG": "mosque-and-kids-praying",
    "nursery.JPG": "nursery",
    "olumo rock trip/IMG_4130.jpg": "olumo-rock-trip-4130",
    "olumo rock trip/IMG_4168.JPG": "olumo-rock-trip-4168",
    "olumo rock trip/IMG_4261.jpg": "olumo-rock-trip-4261",
    "olumo rock trip/IMG_4283.jpg": "olumo-rock-trip-4283",
    "olumo rock trip/IMG_4285.jpg": "olumo-rock-trip-4285",
    "olumo rock trip/IMG_4294.jpg": "olumo-rock-trip-4294",
    "redhouse.JPG": "red-house",
    "rer 2025.JPG": "rer-2025",
    "rer performance.JPG": "rer-performance",
    "rer talk.JPG": "rer-talk",
    "sanitation day.JPG": "sanitation-day",
    "school pic.jpg": "school-campus",
    "snr school presentation.JPG": "senior-school-presentation",
    "sports fest pic.jpg": "sports-fest",
    "taekwondo group.JPG": "taekwondo-group",
    "tailoring day.JPG": "tailoring-day",
    "teacher and student.JPG": "teacher-and-student",
    "teacher grp pic.jpg": "teacher-group",
    "teakwondo action.JPG": "taekwondo-action",
    "train trip/IMG_2554@900055644.jpg": "train-trip-2554",
    "train trip/LRM_20240523_125028.jpg": "train-trip-20240523",
    "train trip/PSX_20240524_173215.jpg": "train-trip-20240524",
    "upper primary.JPG": "upper-primary",
    "yellow house (2).JPG": "yellow-house-2",
    "yellow house.JPG": "yellow-house",
}

SUPPORTED_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".mpo"}
MAX_FILE_BYTES = 380 * 1024  # Safe ceiling below 400 KB limit


def slugify_relative_path(rel_posix: str) -> str:
    if rel_posix in CURATED_SLUGS:
        return CURATED_SLUGS[rel_posix]
    no_ext = str(Path(rel_posix).with_suffix(""))
    cleaned = no_ext.lower().replace("teakwondo", "taekwondo").replace("@", "-")
    cleaned = re.sub(r"[^a-z0-9]+", "-", cleaned).strip("-")
    return cleaned or "campus-photo"


def optimize_one(src: Path, dest: Path, max_dim: int) -> tuple[int, int, int]:
    with Image.open(src) as raw:
        # Handle multi-frame MPO by selecting primary frame, fixing EXIF rotation, converting to RGB
        raw.seek(0)
        img = ImageOps.exif_transpose(raw)
        if img.mode != "RGB":
            img = img.convert("RGB")

        # Resize proportionally without upscaling smaller photos
        if max(img.size) > max_dim:
            img.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)

        # Encode to WebP with EXIF completely stripped; step down quality if needed to stay < 380 KB
        qualities = [82, 76, 70, 64]
        for q in qualities:
            img.save(dest, format="WEBP", quality=q, method=6)
            size = dest.stat().st_size
            if size <= MAX_FILE_BYTES:
                return img.width, img.height, size

        # Final safeguard: slightly smaller dimension if still above ceiling
        img.thumbnail((1080, 1080), Image.Resampling.LANCZOS)
        img.save(dest, format="WEBP", quality=72, method=6)
        return img.width, img.height, dest.stat().st_size


def main() -> int:
    parser = argparse.ArgumentParser(description="Optimize raw campus photos to WebP")
    parser.add_argument(
        "--input",
        default="raw-photos",
        help="Input directory containing raw photos (default: raw-photos)",
    )
    parser.add_argument(
        "--output",
        default="public/images/campus",
        help="Output directory for optimized WebP assets (default: public/images/campus)",
    )
    parser.add_argument(
        "--manifest",
        default="",
        help="Optional JSON file path to write the campus photo manifest",
    )
    args = parser.parse_args()

    input_dir = Path(args.input).resolve()
    output_dir = Path(args.output).resolve()

    if not input_dir.exists():
        print(f"Error: input directory not found: {input_dir}", file=sys.stderr)
        return 1

    output_dir.mkdir(parents=True, exist_ok=True)

    sources = sorted(
        p for p in input_dir.rglob("*") if p.is_file() and p.suffix.lower() in SUPPORTED_EXTS
    )
    if not sources:
        print(f"No supported images found in {input_dir}", file=sys.stderr)
        return 1

    seen_slugs: set[str] = set()
    manifest: list[dict[str, object]] = []
    total_raw = 0
    total_opt = 0

    for src in sources:
        rel_posix = src.relative_to(input_dir).as_posix()
        base_slug = slugify_relative_path(rel_posix)
        slug = base_slug
        counter = 2
        while slug in seen_slugs:
            slug = f"{base_slug}-{counter}"
            counter += 1
        seen_slugs.add(slug)

        max_dim = 1600 if slug == "school-campus" else 1200
        dest = output_dir / f"{slug}.webp"
        raw_bytes = src.stat().st_size
        width, height, opt_bytes = optimize_one(src, dest, max_dim)

        total_raw += raw_bytes
        total_opt += opt_bytes

        manifest.append(
            {
                "original": rel_posix,
                "slug": slug,
                "path": f"/images/campus/{slug}.webp",
                "width": width,
                "height": height,
                "bytes": opt_bytes,
            }
        )

    manifest.sort(key=lambda item: str(item["slug"]))

    if args.manifest:
        manifest_path = Path(args.manifest).resolve()
        manifest_path.parent.mkdir(parents=True, exist_ok=True)
        manifest_path.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")

    max_item = max(manifest, key=lambda item: int(item["bytes"]))
    reduction = (1 - (total_opt / total_raw)) * 100 if total_raw else 0
    print(
        f"Optimized {len(manifest)} photos: "
        f"{total_raw / (1024 * 1024):.2f} MB -> {total_opt / (1024 * 1024):.2f} MB "
        f"({reduction:.1f}% reduction)"
    )
    print(
        f"Largest output: {max_item['slug']}.webp "
        f"({int(max_item['bytes']) / 1024:.1f} KB, {max_item['width']}x{max_item['height']})"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
