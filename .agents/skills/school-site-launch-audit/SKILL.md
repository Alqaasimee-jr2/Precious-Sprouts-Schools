---
name: school-site-launch-audit
description: >-
  Runs a comprehensive pre-launch QA, link-synchrony, media-weight, SEO, AIO
  (llms.txt/JSON-LD), and accessibility audit on Next.js school websites before
  deploying to Vercel. Use when preparing a school site for deployment, after
  redesigns, or when auditing live site polish.
---

# School Site Launch Audit

Verify a Next.js school website end-to-end before pushing to production.

## Steps

1. **Build & Generate AIO Manifests**
   ```bash
   npm run generate:llms
   npx tsc --noEmit
   npm run lint
   npm run build
   ```

2. **Check Media Payload & Naming**
   - Verify no raw `MPO` files or images `> 400 KB` exist in `public/images/`.
   - Confirm `og-banner` is `1200×630` and `< 250 KB`.
   - Confirm zero filenames contain spaces or `@`.

3. **Run Automated Site Crawl**
   Start the production server (`npm run start`) and run [audit_site.py](./scripts/audit_site.py):
   ```bash
   python3 .agents/skills/school-site-launch-audit/scripts/audit_site.py http://localhost:3000
   ```
   The script validates:
   - HTTP 200 on all static & dynamic routes (`/`, `/about`, `/academics`, `/admissions`, `/student-life`, `/faculty`, `/gallery`, `/news`, `/calendar`, `/contact`, `/careers`, `/resources/*`, `/privacy-policy`, `/terms-of-use`, `/sitemap`).
   - HTTP 200 on technical endpoints: `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `/manifest.webmanifest`.
   - HTTP 301 on legacy `/*.html` redirects (when configured).
   - **Zero** `href="#"` placeholders, broken internal links, broken images (`naturalWidth === 0`), or browser console/page errors.
   - Exactly one `<h1>` per page, non-empty `<title>`, `<meta name="description">`, canonical URL, absolute `og:image`, and valid `application/ld+json` (`School` / `FAQPage` / `NewsArticle`).
   - Zero leaked internal theme names or sister-school copy.

4. **Check Accessibility & Form Integrity**
   - Confirm forms use real `<form onSubmit>` validation (never `onClick` bypassing `required`), have explicit `<label htmlFor>`, and safely `encodeURIComponent()` WhatsApp handoffs.
   - Verify `<MotionConfig reducedMotion="user">` and visible mobile touch targets (no hover-only CTAs).
