---
description: Core engineering, content, media, and deployment guardrails for the Precious Sprouts Schools Next.js website.
---

# Precious Sprouts Schools — Repository Rules

## Architecture & Deployment
- Production (`main`) runs Next.js 16 (App Router) + Tailwind CSS v4 on Vercel (`precious-sprouts-schools.vercel.app`).
- **Never remove or change `"framework": "nextjs"` in `vercel.json`** on `main`, and never delete the preserved `archive/v1-sprout-oasis` branch or `v1.0-sprout-oasis` tag.
- Keep route pages (`src/app/**/page.tsx`) as **Server Components** with explicit `metadata` exports; isolate interactivity into small `"use client"` components under `src/components/`.
- Preserve legacy `.html` → clean route 301 redirects in `next.config.ts`.

## Living-Site Content Discipline
- **Single Source of Truth:** Edit school contacts, academic years, term calendars, announcements, staff, news, and navigation exclusively inside `src/data/*.ts`. Never hardcode academic years, phone numbers, or email addresses inside JSX.
- **Official Live Contacts & Socials:** Official phone/WhatsApp is `0806 008 9905` (`+2348060089905` / `https://wa.me/2348060089905`), email `preciousproutedu@gmail.com`, Instagram `@precious_sprouts_school`, and Facebook `Precious Sprouts Schools`.
- **No Brand, Retired Contact, or Unapproved Claim Leaks:** Never ship internal theme names (`Sprout Oasis Legacy`), sister-school names (`Pure Essence`), retired contacts (`temi2teach@gmail.com`, `2348099397370`, `08099397370`), or `WAEC` / `WASSCE` claims in user-facing copy.
- **Zero Dead Links:** Never commit `href="#"` placeholders. Only render confirmed social URLs, and ensure every CTA, news card, and download button resolves to a real route or file.

## Media & Bespoke Art Standards
- **Never commit raw camera JPEGs/MPOs** into `public/`. Optimize all photography to WebP (`< 300 KB` per image, EXIF orientation fixed & stripped) via `scripts/optimize-media.py` before committing.
- Keep `public/images/og-banner.jpg` at **1200×630** (`< 250 KB`) and referenced via absolute `SITE_URL` (`metadataBase`).
- All bespoke chibi illustrations must depict warm Nigerian/West African skin tones, modest Precious Sprouts attire, completely featureless faces (no eyes/nose/mouth), zero AI-garbled Arabic text, and render with `object-cover` inside organic frames.

## Pre-Push Verification
Before pushing to `origin`:
1. Run `npm run generate:llms && npx tsc --noEmit && npm run lint && npm run build`.
2. Run the `school-site-launch-audit` skill check against `next start` to verify zero dead links, broken images, console errors, or missing SEO/AIO endpoints.
