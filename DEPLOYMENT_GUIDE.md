# Precious Sprouts Schools — Deployment, Analytics & Growth Guide

## 1. Current Production & v1 Archive Setup

- **Live Production URL:** `https://precious-sprouts-schools.vercel.app` (auto-deployed from the `main` branch via Vercel GitHub integration).
- **Framework Override:** `vercel.json` on `main` sets `"framework": "nextjs"`, overriding the previous static HTML preset automatically. As optional hygiene, you can also confirm **Vercel Dashboard → Project Settings → General → Framework Preset → Next.js**.
- **Preserved v1 Site:** The original static site (v1) is safely archived on:
  - Git branch: `archive/v1-sprout-oasis` (includes `"framework": null` in `vercel.json` so Vercel keeps rendering it as a standalone static preview deployment).
  - Immutable Git tag: `v1.0-sprout-oasis` (exact pre-migration commit `25df061`).
- **Legacy Link Protection:** All 10 v1 `.html` paths (`/about.html`, `/admissions.html`, `/academics.html`, etc.) and renamed news slugs automatically return **HTTP 301 permanent redirects** so existing Google results and shared WhatsApp links never break.

---

## 2. Connecting Your Custom Domain (`precioussproutsschools.com.ng`)

1. **Register the domain** through any NiRA-accredited registrar (e.g., Whogohost, QServers, Truehost, or Upperlink — typically ₦12,000–₦25,000/year for `.com.ng`).
2. **Add the domain in Vercel:**
   - Open your Vercel project → **Settings → Domains** → click **Add**.
   - Enter `precioussproutsschools.com.ng` (Vercel automatically recommends redirecting `www.precioussproutsschools.com.ng` → apex or vice versa).
3. **Update DNS records at your registrar:**
   - Apex (`@`): `A` record → `76.76.21.21` (or the exact IP shown in your Vercel Domains screen).
   - Subdomain (`www`): `CNAME` record → `cname.vercel-dns.com`.
   - Vercel provisions and renews the **HTTPS SSL certificate automatically** for free once DNS propagates (usually 5–30 minutes).
4. **Flip the canonical URL environment variable (zero code edits needed!):**
   - Go to **Vercel Project → Settings → Environment Variables**.
   - Set `NEXT_PUBLIC_SITE_URL` = `https://precioussproutsschools.com.ng` (Production) and redeploy `main`.
   - All canonical `<link>` tags, Open Graph URLs, `sitemap.xml`, `robots.txt`, JSON-LD `@graph`, and `llms.txt` update automatically.

---

## 3. Setting Up Professional School Emails (Free Options)

Replace `preciousproutedu@gmail.com` with branded addresses such as `admissions@precioussproutsschools.com.ng` and `info@precioussproutsschools.com.ng`:

### Option A: Zoho Mail — Forever Free Plan (Fastest Setup, ₦0/year)
- Supports up to **5 custom-domain mailboxes** (5 GB each) at zero cost.
- Sign up at [zoho.com/mail](https://www.zoho.com/mail/) → choose **Forever Free Plan** → verify your `.com.ng` domain via TXT record → add Zoho's MX, SPF, and DKIM DNS records at your registrar.

### Option B: Google Workspace for Education Fundamentals (Free for Eligible Schools)
- Accredited K–12 institutions qualify for free Google Workspace (`@precioussproutsschools.com.ng` Gmail, Drive, Classroom, Meet).
- Apply at [edu.google.com](https://edu.google.com/workspace-for-education/editions/overview/) with your school registration documents and domain verification.

### After Email Activation
1. Update the email address in `src/data/site.ts` (single source of truth across Navbar, Footer, Admissions, Contact, Prospectus, Legal pages, JSON-LD, and `llms.txt`).
2. Update your Formspree (`mjgaleqo`) notification recipient email in your Formspree dashboard so admissions & contact forms deliver straight to `admissions@precioussproutsschools.com.ng`.

---

## 4. Analytics, Conversion Tracking & Environment Variables

The site includes zero-overhead, environment-driven analytics (`src/components/analytics/AnalyticsScripts.tsx`) plus automatic UTM & referral source capture on the Admissions form (`utm_source`, `utm_medium`, `utm_campaign`, and *"How did you hear about Precious Sprouts?"*).

Add any of the following optional keys in **Vercel Project → Settings → Environment Variables** and redeploy:

| Environment Variable | Example Value | Purpose |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | `https://precioussproutsschools.com.ng` | Canonical URL for SEO, OpenGraph, `sitemap.xml`, JSON-LD & `llms.txt` |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | `abc123...` | Google Search Console HTML `<meta>` verification token |
| `NEXT_PUBLIC_GA_ID` | `G-XXXXXXXXXX` | Loads Google Analytics 4 (`gtag.js`) lazily after hydration; 0 bytes loaded when unset |
| `NEXT_PUBLIC_META_PIXEL_ID` | `123456789012345` | Loads Meta Pixel for Instagram & Facebook admissions campaign tracking; 0 bytes loaded when unset |

- **Tip for Instagram & Facebook Campaigns:** Share links tagged with UTMs such as `https://precious-sprouts-schools.vercel.app/admissions?utm_source=instagram&utm_medium=social&utm_campaign=term2_admissions` — our Admissions Portal captures those UTMs silently into every Formspree submission so you see which posts bring real enquiries!
- **Vercel Analytics & Speed Insights:** Enable both under your Vercel Project dashboard (**Analytics** and **Speed Insights** tabs) to monitor real Nigerian mobile Core Web Vitals.

---

## 5. Google Business Profile, LEAMSP & SchoolsCompass NAP Sync

Local parents in Ikotun and Alimosho overwhelmingly discover schools through **Google Maps**, **Instagram**, and **Nigerian school directories**. Keep your **Name, Address, and Phone (NAP)** 100% identical across every listing:

- **Exact School Name:** `Precious Sprouts Schools`
- **Exact Campus Address:** `53, Oduduwa Street, Governor Road, Ikotun, Lagos State, Nigeria`
- **Exact Phone / WhatsApp:** `0806 008 9905` (`+234 806 008 9905`)
- **Official Email:** `preciousproutedu@gmail.com`
- **Website:** `https://precious-sprouts-schools.vercel.app` *(update to `.com.ng` once live)*
- **Instagram:** `https://www.instagram.com/precious_sprouts_school`
- **Facebook:** `https://www.facebook.com/share/v/1Pi8NrBVXu/`

### Local Discovery Checklist
1. **Google Business Profile (GBP):** Claim/verify at [business.google.com](https://business.google.com/), set primary category **School** (secondary: *Islamic School*, *Primary School*, *Secondary School*, *Nursery School*), add hours (`Mon–Fri 7:30 AM – 3:30 PM`), upload bright campus & RER photos, and invite 10–15 happy parents to leave genuine Google reviews each term.
2. **Google Search Console:** Verify ownership via DNS TXT or `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, then submit `/sitemap.xml`.
3. **Directory Listings (NAP Sync):** Ensure your **LEAMSP** member directory entry and **SchoolsCompass** (`schoolscompass.com.ng`) profile show the exact same phone (`0806 008 9905`), Ikotun address, and website link so Google's local Knowledge Graph connects all citations cleanly.

---

## 6. Ongoing School Content Updates

Edit the typed files in `src/data/` (`site.ts`, `session.ts`, `announcements.ts`, `calendar.ts`, `news.ts`, `faculty.ts`, `gallery.ts`) and push to `main`. Before committing new campus photos, always run `npm run optimize:media` so images stay crisp and lightweight (`< 300 KB` WebP), and run `npm run generate:llms` so AI discovery files stay synchronized.
