#!/usr/bin/env node
/**
 * Auto-generates public/llms.txt and public/llms-full.txt from src/data/*.ts
 * so AI search & LLM discovery files stay 100% synchronized with school data.
 */

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "src", "data");
const PUBLIC_DIR = path.join(ROOT, "public");

async function loadModule(fileName) {
  const fullPath = path.join(DATA_DIR, fileName);
  if (!fs.existsSync(fullPath)) return null;
  return import(pathToFileURL(fullPath).href);
}

function firstDefined(mod, keys, fallback) {
  if (!mod) return fallback;
  for (const key of keys) {
    if (mod[key] !== undefined) return mod[key];
  }
  return fallback;
}

async function main() {
  if (!fs.existsSync(path.join(DATA_DIR, "site.ts"))) {
    console.log("[generate-llms] src/data/site.ts not present yet — skipping generation.");
    return;
  }

  const [
    siteMod,
    sessionMod,
    academicsMod,
    studentLifeMod,
    facultyMod,
    newsMod,
    calendarMod,
    faqMod,
    resourcesMod,
  ] = await Promise.all([
    loadModule("site.ts"),
    loadModule("session.ts"),
    loadModule("academics.ts"),
    loadModule("student-life.ts"),
    loadModule("faculty.ts"),
    loadModule("news.ts"),
    loadModule("calendar.ts"),
    loadModule("faq.ts"),
    loadModule("resources.ts"),
  ]);

  const site = firstDefined(siteMod, ["SITE_CONFIG", "SITE", "siteConfig", "default"], {});
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    site.siteUrl ||
    site.url ||
    siteMod?.SITE_URL ||
    "https://precious-sprouts-schools.vercel.app"
  ).replace(/\/$/, "");

  const schoolName = site.name || "Precious Sprouts Schools";
  const motto = site.motto || "Sprouting Graciously";
  const arabicMotto = site.arabicMotto || "إنبات بكل رقي";
  const arabicTagline = site.arabicTagline || "اكتساب العلم";
  const address =
    typeof site.address === "string"
      ? site.address
      : site.address?.full || "53, Oduduwa Street, Governor Road, Ikotun, Lagos State, Nigeria";
  const nearestBusStop =
    typeof site.address === "object" && site.address?.nearestBusStop
      ? site.address.nearestBusStop
      : "Governor Road, Ikotun";
  const phone = site.contact?.phoneDisplay || site.phoneDisplay || "0806 008 9905";
  const whatsappUrl = site.contact?.whatsappUrl || "https://wa.me/2348060089905";
  const email = site.contact?.email || site.email || "preciousproutedu@gmail.com";
  const hours = site.contact?.hours || site.hours || "Mon – Fri: 7:30 AM – 3:30 PM";

  const currentSession = firstDefined(sessionMod, ["ACADEMIC_SESSION", "CURRENT_SESSION"], {
    label: "2026/2027",
    theme: "ALLAH MADE US ALL",
  });
  const sessionLabel =
    typeof currentSession === "string" ? currentSession : currentSession.label || "2026/2027";
  const theme =
    (typeof currentSession === "object" && currentSession.theme) ||
    firstDefined(sessionMod, ["ACADEMIC_THEME", "SCHOOL_THEME"], "ALLAH MADE US ALL");

  const socialLinks = firstDefined(siteMod, ["SOCIAL_LINKS"], []);
  const visionMission = firstDefined(siteMod, ["VISION_MISSION"], null);
  const coreValues = firstDefined(siteMod, ["CORE_VALUES"], []);
  const keyStats = firstDefined(siteMod, ["KEY_STATS"], []);
  const honours = firstDefined(siteMod, ["HONOURS_AND_CREDENTIALS"], []);
  const safeguarding = firstDefined(siteMod, ["SAFEGUARDING_PILLARS"], []);
  const communityProgrammes = firstDefined(siteMod, ["COMMUNITY_PROGRAMMES"], []);

  const wings = firstDefined(academicsMod, ["ACADEMIC_WINGS", "WINGS", "academicWings"], []);
  const boardingFeatures = firstDefined(academicsMod, ["BOARDING_FEATURES"], []);
  const specialFocus = firstDefined(academicsMod, ["SPECIAL_FOCUS_AREAS"], []);

  const clubs = firstDefined(studentLifeMod, ["STUDENT_CLUBS", "CLUBS", "SCHOOL_CLUBS"], []);
  const houses = firstDefined(studentLifeMod, ["SCHOOL_HOUSES"], []);
  const boardingSchedule = firstDefined(studentLifeMod, ["BOARDING_DAILY_SCHEDULE"], []);

  const leadership = firstDefined(facultyMod, ["LEADERSHIP_TEAM", "LEADERSHIP", "leadership"], []);
  const teachingStaff = firstDefined(facultyMod, ["TEACHING_STAFF", "FACULTY", "staff"], []);

  const articles = firstDefined(newsMod, ["NEWS_ARTICLES", "ARTICLES", "newsArticles"], []);
  const notices = firstDefined(newsMod, ["CURRENT_NOTICES"], []);

  const terms = firstDefined(calendarMod, ["CALENDAR_TERMS", "TERMS", "calendarTerms"], []);
  const faqs = firstDefined(faqMod, ["FAQ_ITEMS", "FAQS", "faqs"], []);

  const admissionSteps = firstDefined(resourcesMod, ["ADMISSION_STEPS"], []);
  const admissionReqs = firstDefined(resourcesMod, ["ADMISSION_REQUIREMENTS"], []);
  const tuitionHighlights = firstDefined(resourcesMod, ["TUITION_HIGHLIGHTS"], []);

  const instagramLink = socialLinks.find((s) => s.id === "instagram");
  const facebookLink = socialLinks.find((s) => s.id === "facebook");

  const llmsSummary = [
    `# ${schoolName}`,
    "",
    `> ${motto} (${arabicMotto} · ${arabicTagline}) — LEAMSP-accredited Islamic & modern 21st-century school in Ikotun, Lagos, Nigeria, serving Crèche, Nursery, Primary, Junior Secondary (JSS), and Senior Secondary (SSS) students with Day and Boarding options, inclusive dyslexia-aware learning support, and accessible fees.`,
    "",
    "## Key Facts",
    `- **Location:** ${address}`,
    `- **Nearest Bus Stop:** ${nearestBusStop}`,
    `- **Accreditation:** LEAMSP Accredited Member (League of Muslim School Proprietors)`,
    `- **Academic Session:** ${sessionLabel} (Theme: ${theme})`,
    `- **School Hours:** ${hours}`,
    `- **Phone / WhatsApp:** ${phone} (${whatsappUrl})`,
    `- **Email:** ${email}`,
    ...(instagramLink ? [`- **Instagram:** ${instagramLink.handle} (${instagramLink.href})`] : []),
    ...(facebookLink ? [`- **Facebook:** ${facebookLink.handle} (${facebookLink.href})`] : []),
    `- **Official Website:** ${siteUrl}`,
    "",
    "## Primary Pages",
    `- [Home](${siteUrl}/): Overview, LEAMSP accreditation, inclusive support, safeguarding promise, academic wings, stats, testimonials`,
    `- [About Us](${siteUrl}/about): Our 15+ year story, LEAMSP membership, Vision, Mission, Core Values (Inzibat, Itqan, Akhlaq, Aman), Safeguarding & Leadership`,
    `- [Academics](${siteUrl}/academics): Crèche & Nursery, Primary, JSS & SSS curriculum, Inclusive & Dyslexia-Aware Support, Pathway Finder, Boarding, STEM & Islamic Studies`,
    `- [Admissions](${siteUrl}/admissions): 5-step process, on-site enquiry form, document checklist, accessible fees, sibling discounts & morning campus visits`,
    `- [Student Life](${siteUrl}/student-life): 11 clubs, 4 School Houses (Abu Bakr, Umar, Uthman & Ali), chronological daily boarding schedule & Annual RER traditions`,
    `- [Faculty & Leadership](${siteUrl}/faculty): Head of School welcome message & full leadership and PGDE-trained teaching directory`,
    `- [Photo Gallery](${siteUrl}/gallery): Authentic campus, classroom, mosque, sports, vocational & Lagos excursion photos`,
    `- [News & Notices](${siteUrl}/news): Inclusive academic excellence, Annual Recognize, Encourage, Reward (RER), Sports Fest, Lagos Rail / Blue Line & Olumo Rock excursions & live ${sessionLabel} notices`,
    `- [Academic Calendar](${siteUrl}/calendar): ${sessionLabel} 3-term schedule, Islamic observances & .ics calendar downloads`,
    `- [Contact Us](${siteUrl}/contact): Morning campus visit booking, fee enquiry, WhatsApp, Instagram, Facebook & directions in Ikotun, Lagos`,
    `- [Careers](${siteUrl}/careers): Open teaching & pastoral roles at Precious Sprouts Schools`,
    "",
    "## Printable Resources & Policies",
    `- [School Prospectus](${siteUrl}/resources/prospectus)`,
    `- [Uniform & Modesty Policy](${siteUrl}/resources/uniform-policy)`,
    `- [Printable Application Form](${siteUrl}/resources/application-form)`,
    `- [Privacy Policy](${siteUrl}/privacy-policy)`,
    `- [Terms of Use](${siteUrl}/terms-of-use)`,
    `- [HTML Sitemap](${siteUrl}/sitemap)`,
    `- [Full AI Knowledge File](${siteUrl}/llms-full.txt)`,
    "",
  ].join("\n");

  const fullSections = [
    llmsSummary,
    "---",
    "",
    "## Honours, Accreditation & Verified Credentials",
    ...(Array.isArray(honours)
      ? honours.map((h) => `- **${h.title}** (${h.badge}): ${h.description}`)
      : []),
    "",
    "## Safeguarding & Child Protection Promise",
    ...(Array.isArray(safeguarding)
      ? safeguarding.map((s) => `- **${s.title}:** ${s.description}`)
      : []),
    "",
    "## Open Days & Community Programmes",
    ...(Array.isArray(communityProgrammes)
      ? communityProgrammes.map((c) => `- **${c.title}** (${c.badge}): ${c.description}`)
      : []),
    "",
    "## Vision, Mission & Core Values",
    ...(visionMission
      ? [
          `- **Vision:** ${visionMission.vision.body}`,
          `- **Mission:** ${visionMission.mission.body}`,
        ]
      : []),
    ...(Array.isArray(coreValues) && coreValues.length > 0
      ? [
          `- **Core Values:** ${coreValues
            .map((v) => `${v.title} (${v.arabicTerm}) — ${v.description}`)
            .join(" | ")}`,
        ]
      : []),
    ...(Array.isArray(keyStats) && keyStats.length > 0
      ? [
          `- **Key Metrics:** ${keyStats
            .map((s) => `${s.value}${s.suffix} ${s.label}`)
            .join(" · ")}`,
        ]
      : []),
    "",
    "## Detailed Academic Wings",
    ...(Array.isArray(wings)
      ? wings.map((w) => {
          const subjects = Array.isArray(w.subjects) ? w.subjects.join(", ") : "";
          return [
            `### ${w.name || w.title} (${w.ageRange || ""})`,
            w.summary || w.description || "",
            subjects ? `- **Core Subjects:** ${subjects}` : "",
            `- **Boarding:** ${w.boardingAvailable ? "Available (24/7 supervised JSS/SSS hostels)" : "Day Programme"}`,
            "",
          ]
            .filter(Boolean)
            .join("\n");
        })
      : []),
    ...(Array.isArray(specialFocus) && specialFocus.length > 0
      ? [
          "### Special Academic Focus Areas",
          ...specialFocus.map((f) => `- **${f.title}:** ${f.description}`),
          "",
        ]
      : []),
    ...(Array.isArray(boardingFeatures) && boardingFeatures.length > 0
      ? [
          "## Secondary Boarding Programme (JSS & SSS)",
          ...boardingFeatures.map((b) => `- ${b}`),
          "",
          "### Typical Boarding Daily Schedule",
          ...(Array.isArray(boardingSchedule)
            ? boardingSchedule.map((s) => `- **${s.time} — ${s.title}:** ${s.description}`)
            : []),
          "",
        ]
      : []),
    "## Admissions & Tuition Overview",
    ...(Array.isArray(admissionSteps)
      ? admissionSteps.map((s) => `${s.step}. **${s.title}:** ${s.description}`)
      : []),
    ...(Array.isArray(admissionReqs) && admissionReqs.length > 0
      ? ["", `- **Required Documents:** ${admissionReqs.join(", ")}`]
      : []),
    ...(Array.isArray(tuitionHighlights) && tuitionHighlights.length > 0
      ? ["", ...tuitionHighlights.map((t) => `- ${t}`)]
      : []),
    "",
    "## Leadership & Teaching Faculty",
    ...(Array.isArray(leadership)
      ? leadership.map((p) => `- **${p.name}** — ${p.role}: ${p.bio}`)
      : []),
    ...(Array.isArray(teachingStaff)
      ? teachingStaff.map((p) => `- **${p.name}** — ${p.role} (${p.levelScope})`)
      : []),
    "",
    "## Student Clubs, 4 School Houses & Extracurriculars",
    ...(Array.isArray(clubs)
      ? clubs.map((c) => `- **${c.name}** (${c.category}): ${c.description}`)
      : []),
    ...(Array.isArray(houses) && houses.length > 0
      ? [
          "",
          `- **4 School Sports Houses:** ${houses
            .map((h) => `${h.name} (${h.colorName} · ${h.motto})`)
            .join(" · ")}`,
        ]
      : []),
    "",
    `## Academic Calendar (${sessionLabel} · Theme: ${theme})`,
    ...(Array.isArray(terms)
      ? terms.flatMap((t) => [
          `### ${t.name} (${t.dateRange})`,
          ...(Array.isArray(t.events)
            ? t.events.map(
                (e) =>
                  `- **${e.dateLabel} (${e.startDate}):** ${e.title} [${e.category}] — ${e.description}`
              )
            : []),
          "",
        ])
      : []),
    "## Recent News, Stories & Notices",
    ...(Array.isArray(articles)
      ? articles.map(
          (a) =>
            `- **${a.title}** (${a.dateLabel}, ${a.category}) — ${siteUrl}/news/${a.slug}\n  ${a.excerpt}`
        )
      : []),
    ...(Array.isArray(notices) && notices.length > 0
      ? ["", "### Current School Notices", ...notices.map((n) => `- **${n.title}:** ${n.body}`)]
      : []),
    "",
    "## Frequently Asked Questions",
    ...(Array.isArray(faqs)
      ? faqs.flatMap((f) => [`### ${f.question}`, f.answer, ""])
      : []),
  ];

  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  fs.writeFileSync(path.join(PUBLIC_DIR, "llms.txt"), llmsSummary, "utf-8");
  fs.writeFileSync(
    path.join(PUBLIC_DIR, "llms-full.txt"),
    fullSections.join("\n").trim() + "\n",
    "utf-8"
  );
  console.log("[generate-llms] Generated public/llms.txt and public/llms-full.txt cleanly.");
}

main().catch((err) => {
  console.error("[generate-llms] Error:", err);
  process.exit(1);
});
