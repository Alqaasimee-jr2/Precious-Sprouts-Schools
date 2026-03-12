# Precious Sprouts Schools — Website Redesign Walkthrough

## Summary
The entire Precious Sprouts Schools website has been redesigned under the **"Sprout Oasis Legacy"** theme — blending Islamic geometric heritage, African cultural identity, and 21st-century UI/UX.

---

## Pages Redesigned (10 total)

| Page | Key Features |
|------|-------------|
| [index.html](file:///c:/Users/DELL/Desktop/Precious%20Sprouts%20Schools/index.html) | Three.js 3D globe hero, stats strip with animated counters, journey timeline, heritage section, testimonials |
| [about.html](file:///c:/Users/DELL/Desktop/Precious%20Sprouts%20Schools/about.html) | Story photo grid, mission/vision cards, Islamic core values on dark navy, leadership team |
| [academics.html](file:///c:/Users/DELL/Desktop/Precious%20Sprouts%20Schools/academics.html) | 4-tab level selector (Crèche→SSS), subject chips, check-lists, boarding banner, highlights grid |
| [admissions.html](file:///c:/Users/DELL/Desktop/Precious%20Sprouts%20Schools/admissions.html) | 5-step horizontal process timeline, split form/sidebar layout, requirement chips, download cards |
| [student-life.html](file:///c:/Users/DELL/Desktop/Precious%20Sprouts%20Schools/student-life.html) | 5-item mosaic gallery grid, 8-club grid, boarding life section, detailed daily timeline |
| [contact.html](file:///c:/Users/DELL/Desktop/Precious%20Sprouts%20Schools/contact.html) | Info cards, WhatsApp deep-link card, contact form, map placeholder, parents quick-links grid |
| [gallery.html](file:///c:/Users/DELL/Desktop/Precious%20Sprouts%20Schools/gallery.html) | Masonry photo grid with keyboard-accessible lightbox |
| [faculty.html](file:///c:/Users/DELL/Desktop/Precious%20Sprouts%20Schools/faculty.html) | Leadership section + 8-teacher card grid, "Join our team" CTA |
| [news.html](file:///c:/Users/DELL/Desktop/Precious%20Sprouts%20Schools/news.html) | Blog-style 6-card grid with category labels, current notices section |
| [calendar.html](file:///c:/Users/DELL/Desktop/Precious%20Sprouts%20Schools/calendar.html) | 3 color-coded term cards with event tag chips (exams, holidays, Islamic, events) |

---

## Design System

### Color Palette
- **Deep Islamic Blue** `#003366` — navigation, headings, cards
- **Warm African Gold** `#D4AF37` — accents, CTAs, step numbers
- **Sky Blue** `#87CEEB` — highlights, feature strips
- **Earth Green** `#228B22` — eco club, success states
- **Ivory** `#FFFFF0` / **Light Grey** `#F0F0F0` — section backgrounds

### Typography
- **Playfair Display** — headings, serif elegance
- **Inter** — body text, clean and readable

### UI Patterns
- Glassmorphism cards with backdrop-filter
- Subtle Islamic arch decorations on page banners
- Faint radial Islamic pattern overlays (dark navy sections)
- Gold gradient dividers
- Scroll-reveal animations with directional variants (fade, left, right)

---

## JavaScript Features ([main.js](file:///c:/Users/DELL/Desktop/Precious%20Sprouts%20Schools/js/main.js))
- **Three.js 3D Globe** — animated shader globe with particle field (homepage)
- **Scroll Reveal** — IntersectionObserver, directional + staggered delays
- **Tab System** — academics page 4-way tab with reveal re-trigger
- **Animated Counters** — data-target attribute driven, IntersectionObserver
- **Gallery Lightbox** — keyboard navigable (arrow keys, Escape), accessible
- **Form Handlers** — admission form, contact form, newsletter (client-side feedback)
- **Mobile Nav** — full-screen overlay with smooth open/close
- **Scroll Shadow** — header gains shadow + background on scroll

---

## Screenshots

![Homepage hero with 3D globe](C:\Users\DELL\.gemini\antigravity\brain\1220fa23-12b2-4905-9052-fcbd2a8d4948\index_hero_1773356771133.png)
*Homepage hero — Three.js 3D animated globe with gold Islamic wireframe, Playfair Display heading, "Apply Now" and CTA buttons*

![About page banner and story section](C:\Users\DELL\.gemini\antigravity\brain\1220fa23-12b2-4905-9052-fcbd2a8d4948\about_page_1773356837871.png)
*About page — Islamic arch banner, gold divider, story heading with breadcrumb*

![Admissions page process](C:\Users\DELL\.gemini\antigravity\brain\1220fa23-12b2-4905-9052-fcbd2a8d4948\admissions_page_1773356924132.png)
*Admissions page — "Join the Family" banner, 5-step process section intro*

---

## Key Design Decisions
- **"Quiet luxury, not flashy"** — deep navy/gold palette with generous white space rather than saturated colours
- **Islamic arches** — used subtly in page banners and background gradients only
- **WhatsApp FAB** — sticky bottom-right on every page for immediate parent contact
- **Boarding prominently featured** — appears in academics tabs, student life, and sidebar callouts
- **Arabic tagline** — `إكتساب العلم` (seeking knowledge) in nav branding, motto `إنبات بكل رقي` on about page
