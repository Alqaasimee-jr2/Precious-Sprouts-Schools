# Precious Sprouts Schools — Deployment & Custom Domain Guide

## 1. Current Production & v1 Archive Setup

- **Live Production URL:** `https://precious-sprouts-schools.vercel.app` (auto-deployed from the `main` branch via Vercel GitHub integration).
- **Framework Override:** `vercel.json` on `main` sets `"framework": "nextjs"`, overriding the previous static HTML preset automatically. As optional hygiene, you can also confirm **Vercel Dashboard → Project Settings → General → Framework Preset → Next.js**.
- **Preserved v1 Site:** The original static site ("Sprout Oasis" v1) is safely archived on:
  - Git branch: `archive/v1-sprout-oasis` (includes `"framework": null` in `vercel.json` so Vercel keeps rendering it as a standalone static preview deployment).
  - Immutable Git tag: `v1.0-sprout-oasis` (exact pre-migration commit `25df061`).
- **Legacy Link Protection:** All 10 v1 `.html` paths (`/about.html`, `/admissions.html`, `/academics.html`, etc.) automatically return **HTTP 301 permanent redirects** to their clean Next.js routes so existing Google results and shared WhatsApp links never break.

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
   - Add:
     - `NEXT_PUBLIC_SITE_URL` = `https://precioussproutsschools.com.ng` (Production)
     - *(Optional)* `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` = your Google Search Console verification token.
   - Click **Deployments → Redeploy** on the latest `main` deployment.
   - All canonical `<link>` tags, Open Graph URLs, `sitemap.xml`, `robots.txt`, JSON-LD `@graph`, and `llms.txt` update to your custom domain automatically.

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

## 4. Search Console, Analytics & Ongoing Updates

- **Google Search Console:** Verify ownership via DNS TXT record or `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, then submit `https://precioussproutsschools.com.ng/sitemap.xml` (or `https://precious-sprouts-schools.vercel.app/sitemap.xml` immediately).
- **Vercel Analytics & Speed Insights:** Enable both under your Vercel Project dashboard (**Analytics** and **Speed Insights** tabs) to monitor real Nigerian mobile Core Web Vitals.
- **Updating School Content:** Edit the typed files in `src/data/` (`session.ts`, `announcements.ts`, `calendar.ts`, `news.ts`, `faculty.ts`, `gallery.ts`) and push to `main`. Before committing new campus photos, always run `npm run optimize:media` so images stay crisp and lightweight (`< 300 KB` WebP).
