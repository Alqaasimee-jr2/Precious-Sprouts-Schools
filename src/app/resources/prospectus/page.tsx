import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  Globe,
  GraduationCap,
  Home,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Shirt,
  Sparkles,
  Trophy,
} from "lucide-react";
import SchoolCrest from "@/components/brand/SchoolCrest";
import PrintButton from "@/components/resources/PrintButton";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { ACADEMIC_WINGS, BOARDING_FEATURES } from "@/data/academics";
import {
  ADMISSION_REQUIREMENTS,
  ADMISSION_STEPS,
  PROSPECTUS_SECTIONS,
  TUITION_HIGHLIGHTS,
} from "@/data/resources";
import { ACADEMIC_SESSION } from "@/data/session";
import {
  CORE_VALUES,
  HONOURS_AND_CREDENTIALS,
  KEY_STATS,
  SAFEGUARDING_PILLARS,
  SITE_CONFIG,
  SITE_URL,
  SOCIAL_LINKS,
  STORY_PARAGRAPHS,
  VISION_MISSION,
} from "@/data/site";
import { SCHOOL_HOUSES } from "@/data/student-life";

export const metadata: Metadata = {
  title: "School Prospectus (2026/2027)",
  description:
    "Read or print the official Precious Sprouts Schools 2026/2027 Family Prospectus — LEAMSP membership, inclusive dyslexia-aware learning, 5-pillar safeguarding, Crèche to Senior Secondary wings, 4 School Houses, safe boarding, and admissions steps in Ikotun, Lagos.",
  alternates: {
    canonical: `${SITE_URL}/resources/prospectus`,
  },
  openGraph: {
    title: "2026/2027 School Prospectus | Precious Sprouts Schools",
    description:
      "Complete printable family prospectus for Precious Sprouts Schools, Ikotun, Lagos — LEAMSP accredited, inclusive support, Crèche to SSS (Day & Boarding), and 5-pillar safeguarding.",
    url: `${SITE_URL}/resources/prospectus`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [
      {
        url: `${SITE_URL}${SITE_CONFIG.art.ogBanner}`,
        width: 1200,
        height: 630,
        alt: "Precious Sprouts Schools 2026/2027 Official Family Prospectus",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "2026/2027 School Prospectus | Precious Sprouts Schools",
    description:
      "Official printable school prospectus covering LEAMSP accreditation, inclusive teaching, Crèche–SSS academics, safeguarding, boarding, and admissions.",
    images: [`${SITE_URL}${SITE_CONFIG.art.ogBanner}`],
  },
};

export default function ProspectusPage() {
  const breadcrumbSchema = buildBreadcrumbSchema(SITE_URL, [
    { name: "Home", path: "/" },
    { name: "Admissions", path: "/admissions" },
    { name: "School Prospectus", path: "/resources/prospectus" },
  ]);

  const publicSocials = SOCIAL_LINKS.filter(
    (link) => link.id === "instagram" || link.id === "facebook"
  );

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <div className="bg-surface pb-16 pt-24 sm:pb-20 sm:pt-32 print:bg-white print:p-0">
        <div className="mx-auto max-w-5xl px-4 sm:px-8 print:max-w-none print:px-0">
          {/* Screen-Only Utility & Resource Switcher Bar */}
          <div className="no-print mb-5 flex flex-col gap-3 rounded-3xl border border-outline-variant bg-surface-lowest p-4 shadow-xs sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <Link
                href="/admissions"
                className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface px-3.5 py-1.5 text-xs font-bold text-primary transition-colors hover:border-primary hover:bg-primary-fixed/40"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Admissions</span>
              </Link>
              <Link
                href="/resources/uniform-policy"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant transition-colors hover:text-primary"
              >
                <Shirt className="h-3.5 w-3.5 text-sky-deep" aria-hidden="true" />
                <span>Uniform Policy</span>
              </Link>
              <Link
                href="/resources/application-form"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant transition-colors hover:text-primary"
              >
                <ClipboardList className="h-3.5 w-3.5 text-gold-text" aria-hidden="true" />
                <span>Application Form</span>
              </Link>
            </div>

            <PrintButton label="Print / Save Prospectus PDF" className="w-full sm:w-auto" />
          </div>

          {/* Printable Branded Document Sheet */}
          <article className="overflow-hidden rounded-3xl border border-outline-variant bg-surface-lowest shadow-lg shadow-primary/5 sm:rounded-[2rem] print:rounded-none print:border-0 print:shadow-none">
            {/* Official School Crest Letterhead */}
            <header className="border-b-4 border-gold bg-primary-deep px-5 py-6 text-white sm:px-10 sm:py-10 print:bg-white print:px-0 print:py-4 print:text-black">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3.5 sm:gap-4">
                  <SchoolCrest className="h-14 w-14 shrink-0 sm:h-20 sm:w-20 print:h-14 print:w-14" />
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-gold-light sm:text-[11px] print:text-gold-text">
                      {PROSPECTUS_SECTIONS.tagline} · LEAMSP Accredited Member
                    </p>
                    <h1 className="mt-1 font-headline text-2xl font-bold leading-tight text-white sm:text-4xl print:text-2xl print:text-primary">
                      {SITE_CONFIG.name}
                    </h1>
                    <p className="mt-1 text-xs font-semibold text-sky-100/90 sm:text-sm print:text-on-surface-variant">
                      {SITE_CONFIG.mottoExpanded} ·{" "}
                      <span
                        dir="rtl"
                        lang="ar"
                        className="font-arabic text-gold-light print:text-primary"
                      >
                        {SITE_CONFIG.arabicMotto}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-gold/35 bg-white/10 px-4 py-3 text-xs text-sky-100/95 print:border-outline-variant print:bg-white print:text-on-surface">
                  <p className="font-bold text-gold-light print:text-primary">
                    Session: {ACADEMIC_SESSION.label}
                  </p>
                  <p className="mt-0.5">Theme: {ACADEMIC_SESSION.theme}</p>
                  <p className="mt-0.5">Tel: {SITE_CONFIG.contact.phoneDisplay}</p>
                </div>
              </div>
            </header>

            <div className="space-y-8 p-5 sm:space-y-10 sm:p-10 lg:p-12 print:space-y-6 print:px-0 print:py-6">
              {/* Executive Overview + Crisp Landscape Campus Classroom Photo */}
              <section className="grid gap-6 md:grid-cols-12 md:items-center md:gap-8">
                <div className="md:col-span-7">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-text">
                    Welcome Families
                  </p>
                  <h2 className="mt-1 font-headline text-2xl font-bold text-primary">
                    {SITE_CONFIG.tagline}
                  </h2>
                  <div className="mt-3.5 space-y-3 text-sm leading-relaxed text-on-surface">
                    {STORY_PARAGRAPHS.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-5">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border-2 border-primary-fixed bg-surface-low shadow-sm print:aspect-[16/10] print:rounded-xl">
                    <Image
                      src="/images/campus/upper-primary.webp"
                      alt="Precious Sprouts Schools students learning attentively inside a bright sky-blue classroom"
                      fill
                      priority
                      sizes="(max-width: 768px) 92vw, 380px"
                      className="object-cover object-top"
                    />
                  </div>
                  <p className="mt-2 text-center text-xs text-on-surface-variant">
                    Focused classroom learning at our Ikotun campus in Lagos State
                  </p>
                </div>
              </section>

              {/* Key Statistics Strip */}
              <section
                aria-label="School highlights at a glance"
                className="grid grid-cols-2 gap-4 rounded-3xl border border-primary/15 bg-primary-fixed/45 p-4 sm:grid-cols-4 sm:p-5 print:bg-white"
              >
                {KEY_STATS.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="font-headline text-2xl font-bold text-primary sm:text-3xl">
                      {stat.value}
                      {stat.suffix}
                    </p>
                    <p className="mt-1 text-xs font-bold text-on-surface">{stat.label}</p>
                    <p className="mt-0.5 text-[11px] text-on-surface-variant">{stat.sublabel}</p>
                  </div>
                ))}
              </section>

              {/* Verified Credentials, LEAMSP & Inclusive Support */}
              <section>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-text">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>Accreditation, Care &amp; Distinctions</span>
                </div>
                <h2 className="mt-1 font-headline text-2xl font-bold text-primary">
                  LEAMSP Standards &amp; Inclusive Learning Support
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {HONOURS_AND_CREDENTIALS.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-outline-variant bg-surface p-4 print:break-inside-avoid print:bg-white"
                    >
                      <span className="inline-block rounded-full bg-primary-fixed px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-deep">
                        {item.badge}
                      </span>
                      <h3 className="mt-2 font-headline text-base font-bold text-primary">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-on-surface-variant">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Vision, Mission & Prospectus Highlights */}
              <section className="grid gap-5 md:grid-cols-2 md:gap-6">
                <div className="rounded-3xl border border-outline-variant bg-surface p-5 sm:p-6 print:bg-white">
                  <h2 className="font-headline text-xl font-bold text-primary">
                    {VISION_MISSION.vision.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                    {VISION_MISSION.vision.body}
                  </p>

                  <h3 className="mt-5 font-headline text-xl font-bold text-primary">
                    {VISION_MISSION.mission.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                    {VISION_MISSION.mission.body}
                  </p>
                </div>

                <div className="rounded-3xl border border-gold/45 bg-[#FDF6E3]/55 p-5 sm:p-6 print:bg-white">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gold-text">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>Why Families Choose Us</span>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm text-on-surface">
                    {PROSPECTUS_SECTIONS.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-sky-deep"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* 5-Pillar Safeguarding & Child Protection Promise */}
              <section className="rounded-3xl border-2 border-primary/20 bg-primary-fixed/35 p-5 sm:p-7 print:break-inside-avoid print:bg-white">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
                  <ShieldCheck className="h-4 w-4 text-sky-deep" aria-hidden="true" />
                  <span>Child Protection &amp; Campus Safety</span>
                </div>
                <h2 className="mt-1 font-headline text-2xl font-bold text-primary">
                  Our 5-Pillar Safeguarding Commitment
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-on-surface-variant">
                  Every child&apos;s physical, emotional, and spiritual safety is a sacred trust
                  (Amanah) upheld daily by our leadership, educators, and residential care team.
                </p>

                <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {SAFEGUARDING_PILLARS.map((pillar, idx) => (
                    <div
                      key={pillar.id}
                      className="rounded-2xl border border-outline-variant bg-surface-lowest p-4"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-wider text-gold-text">
                        Commitment 0{idx + 1}
                      </p>
                      <h3 className="mt-1 font-headline text-sm font-bold text-primary">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-on-surface-variant">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Core Values */}
              <section>
                <h2 className="font-headline text-2xl font-bold text-primary">
                  Our Four Guiding Values
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {CORE_VALUES.map((val) => (
                    <div
                      key={val.id}
                      className="rounded-2xl border border-outline-variant bg-surface-lowest p-4"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-headline text-base font-bold text-primary">
                          {val.title}
                        </h3>
                        <span
                          dir="rtl"
                          lang="ar"
                          className="font-arabic text-base text-gold-text"
                        >
                          {val.arabicScript}
                        </span>
                      </div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-sky-deep">
                        {val.arabicTerm}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-on-surface-variant">
                        {val.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Academic Wings Overview */}
              <section>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-text">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>Continuous Educational Pathway</span>
                </div>
                <h2 className="mt-1 font-headline text-2xl font-bold text-primary">
                  Academic Wings (Crèche to Senior Secondary)
                </h2>

                <div className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-5">
                  {ACADEMIC_WINGS.map((wing) => (
                    <div
                      key={wing.id}
                      className="rounded-3xl border border-outline-variant bg-surface-lowest p-4 sm:p-5 print:break-inside-avoid"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-headline text-lg font-bold text-primary">
                          {wing.name}
                        </h3>
                        <span className="rounded-full bg-primary-fixed px-3 py-0.5 text-xs font-bold text-primary">
                          {wing.ageRange}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-sky-deep">{wing.tagline}</p>
                      <p className="mt-2.5 text-xs leading-relaxed text-on-surface-variant">
                        {wing.summary}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {wing.subjects.slice(0, 6).map((subject) => (
                          <span
                            key={subject}
                            className="rounded-full border border-outline-variant bg-surface px-2.5 py-0.5 text-[11px] font-medium text-on-surface"
                          >
                            {subject}
                          </span>
                        ))}
                      </div>
                      <p className="mt-3 text-[11px] font-bold text-gold-text">
                        {wing.boardingAvailable
                          ? "Day & Safe 24/7 Supervised Boarding Available"
                          : "Full Day Programme (Mon–Fri, 7:30 AM – 3:30 PM)"}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 4 School Houses & Co-Curricular Spirit */}
              <section className="print:break-inside-avoid">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-text">
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                  <span>Sportsmanship, Leadership &amp; Annual RER</span>
                </div>
                <h2 className="mt-1 font-headline text-2xl font-bold text-primary">
                  Our 4 School Houses
                </h2>
                <p className="mt-1 text-xs text-on-surface-variant">
                  Every student joins one of four historic houses fostering teamwork, inter-house
                  sportsmanship, and character mentorship across the session.
                </p>

                <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                  {SCHOOL_HOUSES.map((house) => (
                    <div
                      key={house.id}
                      className="rounded-2xl border border-outline-variant bg-surface p-4 print:bg-white"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-headline text-base font-bold text-primary">
                          {house.name}
                        </h3>
                        <span className="rounded-full border border-primary/20 bg-surface-lowest px-2.5 py-0.5 text-[10px] font-bold text-sky-deep">
                          {house.colorName}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[11px] font-semibold text-gold-text">
                        {house.motto}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Boarding Life & Essentials */}
              <section className="rounded-3xl border border-sky-deep/25 bg-primary-fixed/40 p-5 sm:p-8 print:bg-white">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-sky-deep">
                  <Home className="h-4 w-4" aria-hidden="true" />
                  <span>Secondary Residential Life (JSS &amp; SSS)</span>
                </div>
                <h2 className="mt-1 font-headline text-2xl font-bold text-primary">
                  Safe, Structured Islamic Boarding House
                </h2>

                <div className="mt-5 grid gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="text-sm font-bold text-primary">Boarding Care Highlights</h3>
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-on-surface">
                      {BOARDING_FEATURES.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-deep"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-primary">
                      Starter Packing Checklist
                    </h3>
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-on-surface">
                      {PROSPECTUS_SECTIONS.boardingChecklist.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <BookOpen
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-text"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              {/* Admissions Pathway, Documents & Tuition */}
              <section className="grid gap-6 md:grid-cols-12">
                <div className="md:col-span-7">
                  <h2 className="font-headline text-2xl font-bold text-primary">
                    5-Step Admissions Process
                  </h2>
                  <ol className="mt-4 space-y-3">
                    {ADMISSION_STEPS.map((item) => (
                      <li
                        key={item.step}
                        className="flex items-start gap-3 rounded-2xl border border-outline-variant bg-surface p-3.5 print:bg-white"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                          {item.step}
                        </span>
                        <div>
                          <p className="text-sm font-bold text-primary">{item.title}</p>
                          <p className="mt-0.5 text-xs leading-relaxed text-on-surface-variant">
                            {item.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="space-y-5 md:col-span-5">
                  <div className="rounded-3xl border border-outline-variant bg-surface p-5 print:bg-white">
                    <h3 className="font-headline text-lg font-bold text-primary">
                      Required Documents
                    </h3>
                    <ul className="mt-3 space-y-2 text-xs text-on-surface">
                      {ADMISSION_REQUIREMENTS.map((req) => (
                        <li key={req} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-deep"
                            aria-hidden="true"
                          />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-3xl border border-gold/45 bg-[#FDF6E3]/55 p-5 print:bg-white">
                    <h3 className="font-headline text-lg font-bold text-primary">
                      Accessible Tuition &amp; Sibling Discounts
                    </h3>
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-on-surface-variant">
                      {TUITION_HIGHLIGHTS.map((note) => (
                        <li key={note} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                            aria-hidden="true"
                          />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              {/* Official Contact & Social Channels Footer */}
              <footer className="rounded-3xl border-2 border-primary/20 bg-primary-fixed/35 p-5 sm:p-6 print:bg-white">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <h2 className="font-headline text-xl font-bold text-primary">
                      Admissions, Campus Contact &amp; Official Socials
                    </h2>
                    <div className="mt-2.5 space-y-1.5 text-xs text-on-surface">
                      <p className="flex items-start gap-2">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                        <span>{SITE_CONFIG.address.full}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 shrink-0 text-sky-deep" aria-hidden="true" />
                        <span>
                          {SITE_CONFIG.contact.phoneDisplay} (Calls &amp; WhatsApp ·{" "}
                          {SITE_CONFIG.contact.hours})
                        </span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Mail className="h-3.5 w-3.5 shrink-0 text-gold-text" aria-hidden="true" />
                        <span className="break-all">{SITE_CONFIG.contact.email}</span>
                      </p>
                      {publicSocials.length > 0 ? (
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs font-semibold text-primary">
                          {publicSocials.map((social) => (
                            <a
                              key={social.id}
                              href={social.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 transition-colors hover:text-sky-deep"
                            >
                              <Globe className="h-3.5 w-3.5 shrink-0 text-sky-deep" aria-hidden="true" />
                              <span>
                                {social.label}: {social.handle}
                              </span>
                              <ExternalLink className="no-print h-3 w-3 opacity-70" aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <div className="no-print flex flex-wrap gap-2.5 sm:gap-3">
                    <Link
                      href="/admissions#inquiry-form"
                      className="btn-asymmetric btn-press inline-flex items-center justify-center bg-primary px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-primary-container"
                    >
                      Apply Online Now
                    </Link>
                    <Link
                      href="/resources/application-form"
                      className="btn-press inline-flex items-center justify-center rounded-full border border-primary/30 bg-surface-lowest px-5 py-2.5 text-xs font-bold text-primary hover:border-primary"
                    >
                      Printable Form
                    </Link>
                  </div>
                </div>
              </footer>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
