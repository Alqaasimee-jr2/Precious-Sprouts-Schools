#!/usr/bin/env python3
"""
Pre-launch QA, link-synchrony, media-weight, SEO, AIO, and accessibility audit
for Next.js school websites.

Usage:
  python3 .agents/skills/school-site-launch-audit/scripts/audit_site.py [BASE_URL] [--repo-root PATH]
"""

from __future__ import annotations

import argparse
import json
import sys
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path
from typing import Any

from PIL import Image
from playwright.sync_api import sync_playwright

CORE_ROUTES = [
    "/",
    "/about",
    "/academics",
    "/admissions",
    "/student-life",
    "/faculty",
    "/gallery",
    "/news",
    "/calendar",
    "/contact",
    "/careers",
    "/resources/prospectus",
    "/resources/uniform-policy",
    "/resources/application-form",
    "/privacy-policy",
    "/terms-of-use",
    "/sitemap",
]

TECH_ENDPOINTS = [
    "/robots.txt",
    "/sitemap.xml",
    "/llms.txt",
    "/llms-full.txt",
    "/manifest.webmanifest",
]

LEGACY_HTML_REDIRECTS = {
    "/index.html": "/",
    "/about.html": "/about",
    "/academics.html": "/academics",
    "/admissions.html": "/admissions",
    "/calendar.html": "/calendar",
    "/contact.html": "/contact",
    "/faculty.html": "/faculty",
    "/gallery.html": "/gallery",
    "/news.html": "/news",
    "/student-life.html": "/student-life",
}

FORBIDDEN_SUBSTRINGS = [
    "sprout oasis",
    "pure essence",
    "temi2teach@gmail.com",
    "2348099397370",
    "08099397370",
    "0809 939 7370",
    "ibogun",
    "waec",
    "wassce",
]

MAX_IMAGE_BYTES = 400 * 1024
MAX_OG_BYTES = 250 * 1024


class NoRedirectHandler(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def http_get_raw(url: str, follow_redirects: bool = True) -> tuple[int, dict[str, str], bytes]:
    opener = (
        urllib.request.build_opener()
        if follow_redirects
        else urllib.request.build_opener(NoRedirectHandler())
    )
    req = urllib.request.Request(url, headers={"User-Agent": "SchoolSiteAudit/1.0"})
    try:
        with opener.open(req, timeout=15) as resp:
            return resp.status, dict(resp.headers.items()), resp.read()
    except urllib.error.HTTPError as exc:
        return exc.code, dict(exc.headers.items()), exc.read()
    except Exception as exc:
        return 0, {}, str(exc).encode("utf-8")


def audit_media(repo_root: Path, failures: list[str], warnings: list[str]) -> None:
    images_dir = repo_root / "public" / "images"
    if not images_dir.exists():
        failures.append(f"Media directory missing: {images_dir}")
        return

    total_bytes = 0
    file_count = 0
    for path in sorted(images_dir.rglob("*")):
        if not path.is_file():
            continue
        file_count += 1
        rel = path.relative_to(repo_root).as_posix()
        size = path.stat().st_size
        total_bytes += size

        if " " in path.name or "@" in path.name:
            failures.append(f"Unsafe filename (space or @): {rel}")

        if size > MAX_IMAGE_BYTES:
            failures.append(f"Image exceeds 400 KB ({size / 1024:.1f} KB): {rel}")

        if path.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp", ".avif", ".mpo"}:
            try:
                with Image.open(path) as img:
                    fmt = (img.format or "").upper()
                    if fmt == "MPO":
                        failures.append(f"Raw MPO image detected in public/: {rel}")
                    if path.name == "og-banner.jpg":
                        if img.size != (1200, 630):
                            failures.append(f"og-banner.jpg dimensions {img.size}, expected (1200, 630)")
                        if size > MAX_OG_BYTES:
                            failures.append(f"og-banner.jpg exceeds 250 KB ({size / 1024:.1f} KB)")
            except Exception as exc:
                warnings.append(f"Could not inspect image {rel}: {exc}")

    og_path = images_dir / "og-banner.jpg"
    if not og_path.exists():
        warnings.append("public/images/og-banner.jpg not found")

    print(f"[MEDIA] Checked {file_count} image files totaling {total_bytes / (1024 * 1024):.2f} MB")


def audit_technical_endpoints(base_url: str, failures: list[str]) -> list[str]:
    discovered_routes: list[str] = []
    for endpoint in TECH_ENDPOINTS:
        url = f"{base_url}{endpoint}"
        status, headers, body = http_get_raw(url, follow_redirects=True)
        if status != 200:
            failures.append(f"Technical endpoint {endpoint} returned HTTP {status}")
            continue
        text = body.decode("utf-8", errors="replace").strip()
        if not text:
            failures.append(f"Technical endpoint {endpoint} returned empty body")
            continue

        if endpoint == "/sitemap.xml":
            try:
                root = ET.fromstring(text)
                for loc in root.iter():
                    if loc.tag.endswith("loc") and loc.text:
                        parsed = urllib.parse.urlparse(loc.text.strip())
                        if parsed.path:
                            discovered_routes.append(parsed.path)
            except ET.ParseError as exc:
                failures.append(f"/sitemap.xml invalid XML: {exc}")
        elif endpoint == "/manifest.webmanifest":
            try:
                data = json.loads(text)
                if not data.get("name"):
                    failures.append("/manifest.webmanifest missing 'name'")
            except json.JSONDecodeError as exc:
                failures.append(f"/manifest.webmanifest invalid JSON: {exc}")
        elif endpoint in ("/llms.txt", "/llms-full.txt"):
            lower = text.lower()
            for bad in FORBIDDEN_SUBSTRINGS:
                if bad in lower:
                    failures.append(f"Leaked forbidden string '{bad}' in {endpoint}")

    print(
        f"[TECH] Checked {len(TECH_ENDPOINTS)} endpoints; discovered {len(discovered_routes)} sitemap routes"
    )
    return discovered_routes


def audit_legacy_redirects(base_url: str, failures: list[str]) -> None:
    for old_path, expected_dest in LEGACY_HTML_REDIRECTS.items():
        status, headers, _ = http_get_raw(f"{base_url}{old_path}", follow_redirects=False)
        location = headers.get("Location") or headers.get("location") or ""
        if status != 301:
            failures.append(f"Legacy redirect {old_path} returned HTTP {status} (expected 301)")
        else:
            parsed_loc = urllib.parse.urlparse(location).path or location
            if parsed_loc != expected_dest:
                failures.append(
                    f"Legacy redirect {old_path} points to '{location}' (expected '{expected_dest}')"
                )
    print(f"[REDIRECTS] Checked {len(LEGACY_HTML_REDIRECTS)} legacy .html 301 redirects")


def audit_routes_with_playwright(
    base_url: str, routes: list[str], failures: list[str], warnings: list[str]
) -> None:
    checked_internal_hrefs: dict[str, int] = {}
    has_school_schema = False

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()

        for route in routes:
            console_errors: list[str] = []
            page_errors: list[str] = []

            page.on("console", lambda msg, errs=console_errors: errs.append(msg.text) if msg.type == "error" else None)
            page.on("pageerror", lambda err, errs=page_errors: errs.append(str(err)))

            url = f"{base_url}{route}"
            try:
                resp = page.goto(url, wait_until="networkidle", timeout=25000)
            except Exception as exc:
                failures.append(f"Route {route} failed to load: {exc}")
                page.remove_listener("console", console_errors)
                continue

            status = resp.status if resp else 0
            if status != 200:
                failures.append(f"Route {route} returned HTTP {status}")

            # Trigger lazy images across viewport
            page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
            page.wait_for_timeout(350)
            page.evaluate("window.scrollTo(0, 0)")
            page.wait_for_timeout(150)

            dom: dict[str, Any] = page.evaluate(
                """() => {
                    const title = document.title.trim();
                    const descEl = document.querySelector('meta[name="description"]');
                    const desc = descEl ? (descEl.getAttribute('content') || '').trim() : '';
                    const canonicalEl = document.querySelector('link[rel="canonical"]');
                    const canonical = canonicalEl ? (canonicalEl.getAttribute('href') || '').trim() : '';
                    const ogImgEl = document.querySelector('meta[property="og:image"]');
                    const ogImg = ogImgEl ? (ogImgEl.getAttribute('content') || '').trim() : '';
                    const h1Count = document.querySelectorAll('h1').length;

                    const anchors = Array.from(document.querySelectorAll('a'));
                    const deadHashes = [];
                    const internalHrefs = [];
                    for (const a of anchors) {
                        const rawHref = (a.getAttribute('href') || '').trim();
                        if (rawHref === '#' || rawHref.toLowerCase().startsWith('javascript:')) {
                            deadHashes.push({ text: (a.textContent || '').trim().slice(0, 50), href: rawHref });
                        } else if (rawHref.startsWith('/') && !rawHref.startsWith('//')) {
                            internalHrefs.push(rawHref.split('#')[0].split('?')[0] || '/');
                        }
                    }

                    const imgs = Array.from(document.querySelectorAll('img'));
                    const brokenImgs = imgs
                        .filter((img) => {
                            const style = window.getComputedStyle(img);
                            return style.display !== 'none' && (!img.complete || img.naturalWidth === 0);
                        })
                        .map((img) => img.getAttribute('src') || img.alt || 'unknown');

                    const jsonLdNodes = Array.from(document.querySelectorAll('script[type="application/ld+json"]'));
                    const jsonLdRaw = jsonLdNodes.map((n) => n.textContent || '');

                    const bodyText = (document.body ? document.body.innerText : '').toLowerCase();

                    // Check forms & labels
                    const forms = Array.from(document.querySelectorAll('form'));
                    const unlabeledInputs = [];
                    for (const form of forms) {
                        const fields = form.querySelectorAll('input:not([type="hidden"]):not([type="submit"]):not([aria-hidden="true"]), select, textarea');
                        for (const field of fields) {
                            const id = field.getAttribute('id');
                            const aria = field.getAttribute('aria-label') || field.getAttribute('aria-labelledby');
                            const hasFor = id && form.querySelector(`label[for="${CSS.escape(id)}"]`);
                            const wrapped = field.closest('label');
                            if (!aria && !hasFor && !wrapped) {
                                unlabeledInputs.push(field.getAttribute('name') || field.tagName);
                            }
                        }
                    }

                    return {
                        title,
                        desc,
                        canonical,
                        ogImg,
                        h1Count,
                        deadHashes,
                        internalHrefs: Array.from(new Set(internalHrefs)),
                        imgCount: imgs.length,
                        brokenImgs,
                        jsonLdRaw,
                        bodyText,
                        formCount: forms.length,
                        unlabeledInputs,
                    };
                }"""
            )

            if not dom["title"]:
                failures.append(f"Route {route} missing <title>")
            if not dom["desc"]:
                failures.append(f"Route {route} missing <meta name='description'>")
            if not dom["canonical"]:
                warnings.append(f"Route {route} missing <link rel='canonical'>")
            if not dom["ogImg"] or not dom["ogImg"].startswith("http"):
                failures.append(f"Route {route} has missing or non-absolute og:image: '{dom['ogImg']}'")
            if dom["h1Count"] != 1:
                failures.append(f"Route {route} has {dom['h1Count']} <h1> tags (expected exactly 1)")
            if dom["deadHashes"]:
                failures.append(f"Route {route} has dead '#' links: {dom['deadHashes'][:5]}")
            if dom["brokenImgs"]:
                failures.append(f"Route {route} has broken images: {dom['brokenImgs'][:5]}")
            if dom["unlabeledInputs"]:
                failures.append(f"Route {route} has unlabeled form inputs: {dom['unlabeledInputs']}")

            for raw_ld in dom["jsonLdRaw"]:
                try:
                    parsed_ld = json.loads(raw_ld)
                    serialized = json.dumps(parsed_ld)
                    if '"School"' in serialized or '"EducationalOrganization"' in serialized:
                        has_school_schema = True
                except json.JSONDecodeError as exc:
                    failures.append(f"Route {route} invalid JSON-LD: {exc}")

            for bad in FORBIDDEN_SUBSTRINGS:
                if bad in dom["bodyText"]:
                    failures.append(f"Route {route} contains leaked forbidden text: '{bad}'")

            if console_errors:
                failures.append(f"Route {route} console errors: {console_errors[:3]}")
            if page_errors:
                failures.append(f"Route {route} uncaught page errors: {page_errors[:3]}")

            for href in dom["internalHrefs"]:
                if href not in checked_internal_hrefs:
                    st, _, _ = http_get_raw(f"{base_url}{href}", follow_redirects=True)
                    checked_internal_hrefs[href] = st
                    if st != 200:
                        failures.append(f"Internal link '{href}' (found on {route}) returned HTTP {st}")

            # Reset page listeners by creating fresh page periodically or detaching
            page.close()
            page = context.new_page()

        browser.close()

    if not has_school_schema:
        failures.append("No JSON-LD School / EducationalOrganization schema found across crawled routes")

    print(
        f"[ROUTES] Audited {len(routes)} routes & verified {len(checked_internal_hrefs)} unique internal links"
    )


def main() -> int:
    parser = argparse.ArgumentParser(description="School Site Launch Audit")
    parser.add_argument("base_url", nargs="?", default="http://localhost:3000", help="Running site base URL")
    parser.add_argument("--repo-root", default=".", help="Repository root directory")
    args = parser.parse_args()

    base_url = args.base_url.rstrip("/")
    repo_root = Path(args.repo_root).resolve()

    failures: list[str] = []
    warnings: list[str] = []

    print(f"=== School Site Launch Audit: {base_url} ===")
    audit_media(repo_root, failures, warnings)
    sitemap_routes = audit_technical_endpoints(base_url, failures)
    audit_legacy_redirects(base_url, failures)

    all_routes: list[str] = []
    for r in CORE_ROUTES + sitemap_routes:
        clean = r if r.startswith("/") else f"/{r}"
        if clean not in all_routes:
            all_routes.append(clean)

    audit_routes_with_playwright(base_url, all_routes, failures, warnings)

    if warnings:
        print("\nWARNINGS:")
        for w in warnings:
            print(f"  [WARN] {w}")

    if failures:
        print(f"\nFAILURES ({len(failures)}):")
        for f in failures:
            print(f"  [FAIL] {f}")
        return 1

    print("\nALL AUDIT CHECKS PASSED (0 failures)!")
    return 0


if __name__ == "__main__":
    sys.exit(main())
