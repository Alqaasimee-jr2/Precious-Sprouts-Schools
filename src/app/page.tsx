import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Compass,
  FileText,
  Globe,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Home,
  Images,
  Laptop,
  Leaf,
  Lock,
  MapPin,
  MessageCircle,
  PhoneCall,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  UserCheck,
} from "lucide-react";

import { ACADEMIC_WINGS, type AcademicWing } from "@/data/academics";
import { HEAD_OF_SCHOOL_MESSAGE } from "@/data/faculty";
import { NEWS_ARTICLES } from "@/data/news";
import { getAcademicStatus } from "@/data/session";
import {
  buildWhatsAppUrl,
  COMMUNITY_PROGRAMMES,
  FEATURE_PILLARS,
  HERITAGE_PILLARS,
  HONOURS_AND_CREDENTIALS,
  KEY_STATS,
  MARQUEE_ITEMS,
  SAFEGUARDING_PILLARS,
  SITE_CONFIG,
  SITE_URL,
  TESTIMONIALS,
} from "@/data/site";
import AnimatedSection from "@/components/ui/AnimatedSection";
import BilingualMarquee from "@/components/ui/BilingualMarquee";
import CtaBand from "@/components/ui/CtaBand";
import StatCounter from "@/components/ui/StatCounter";

export const metadata: Metadata = {
  title: {
    absolute:
      "Precious Sprouts Schools | Premier Islamic & Modern Education in Ikotun, Lagos",
  },
  description:
    "LEAMSP-accredited Islamic & modern school in Ikotun, Lagos. Crèche to Senior Secondary with inclusive dyslexia-aware support, accessible fees, and safe 24/7 supervised JSS & SSS boarding.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Precious Sprouts Schools | Sprouting Graciously into Global Leaders",
    description:
      "Never choose between faith and academic excellence. LEAMSP-accredited Islamic & modern school in Ikotun, Lagos — Crèche to SSS, Day & Boarding.",
    url: SITE_URL,
    images: [
      {
        url: SITE_CONFIG.art.ogBanner,
        width: 1200,
        height: 630,
        alt: "Precious Sprouts Schools — Sprouting Graciously in Ikotun, Lagos",
      },
    ],
  },
};

function renderFeatureIcon(icon: (typeof FEATURE_PILLARS)[number]["icon"]) {
  switch (icon) {
    case "mosque":
      return <Sparkles className="h-5 w-5" aria-hidden="true" />;
    case "globe":
      return <Globe className="h-5 w-5" aria-hidden="true" />;
    case "laptop":
      return <Laptop className="h-5 w-5" aria-hidden="true" />;
    case "leaf":
      return <Leaf className="h-5 w-5" aria-hidden="true" />;
  }
}

function getFeatureAccentClasses(accent: (typeof FEATURE_PILLARS)[number]["accent"]) {
  switch (accent) {
    case "sky":
      return "bg-primary-fixed text-sky-deep";
    case "gold":
      return "bg-gold-soft text-gold-text";
    case "navy":
      return "bg-primary text-gold-light";
    case "green":
      return "bg-primary-fixed text-primary";
  }
}

function renderCredentialIcon(icon: (typeof HONOURS_AND_CREDENTIALS)[number]["icon"]) {
  switch (icon) {
    case "award":
      return <Award className="h-5 w-5 text-gold-text" aria-hidden="true" />;
    case "heart-handshake":
      return <HeartHandshake className="h-5 w-5 text-sky-deep" aria-hidden="true" />;
    case "shield-check":
      return <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />;
    case "trophy":
      return <Trophy className="h-5 w-5 text-gold-text" aria-hidden="true" />;
  }
}

function renderSafeguardingIcon(icon: (typeof SAFEGUARDING_PILLARS)[number]["icon"]) {
  switch (icon) {
    case "lock":
      return <Lock className="h-5 w-5 text-primary" aria-hidden="true" />;
    case "home":
      return <Home className="h-5 w-5 text-sky-deep" aria-hidden="true" />;
    case "user-check":
      return <UserCheck className="h-5 w-5 text-primary" aria-hidden="true" />;
    case "heart-pulse":
      return <HeartPulse className="h-5 w-5 text-sky-deep" aria-hidden="true" />;
    case "phone-call":
      return <PhoneCall className="h-5 w-5 text-gold-text" aria-hidden="true" />;
  }
}

function renderHeritageIcon(icon: (typeof HERITAGE_PILLARS)[number]["icon"]) {
  switch (icon) {
    case "mosque":
      return <Sparkles className="h-5 w-5 text-gold-light" aria-hidden="true" />;
    case "book-open":
      return <BookOpen className="h-5 w-5 text-gold-light" aria-hidden="true" />;
    case "heart-handshake":
      return <HeartHandshake className="h-5 w-5 text-gold-light" aria-hidden="true" />;
    case "globe":
      return <Globe className="h-5 w-5 text-gold-light" aria-hidden="true" />;
  }
}

function getWingDisplayHeading(wing: AcademicWing): { main: string; code?: string } {
  if (wing.id === "jss") return { main: "Junior Secondary", code: "JSS 1–3" };
  if (wing.id === "sss") return { main: "Senior Secondary", code: "SSS 1–3" };
  return { main: wing.name };
}

export default function HomePage() {
  const status = getAcademicStatus();
  const featuredNews = NEWS_ARTICLES.slice(0, 3);
  const rerArticle = NEWS_ARTICLES.find((article) => article.slug.includes("rer"));
  const rerHref = rerArticle ? `/news/${rerArticle.slug}` : "/news";
  const communityWhatsAppUrl = buildWhatsAppUrl(
    "Assalamu Alaikum Precious Sprouts Schools! I would like to enquire about upcoming Open Days and seasonal Holiday Coaching / Quran / STEAM programmes."
  );

  return (
    <>
      {/* 1. Editorial Hero Section */}
      <section className="relative overflow-hidden bg-surface pb-12 pt-28 sm:pb-16 sm:pt-36 lg:pb-24 lg:pt-40">
        {/* Seamless Sky-Blue Organic Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-[52%] w-full rounded-b-[3.25rem] bg-primary-fixed/55 lg:h-[86%] lg:w-[50%] lg:rounded-b-none lg:rounded-bl-[24rem]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-8 h-64 w-64 rounded-full bg-gold-soft/75 blur-3xl"
        />

        {/* Giant Subtle Arabic Calligraphy Watermark (hidden on mobile for crisp hero & optimal Mobile LCP) */}
        <div
          aria-hidden="true"
          dir="rtl"
          lang="ar"
          className="arabic-watermark pointer-events-none absolute -right-4 top-20 hidden select-none text-[12rem] font-bold sm:block lg:right-8 lg:text-[18rem]"
        >
          {SITE_CONFIG.arabicMotto}
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-16">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Hero Left Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-gold/45 bg-surface-lowest/95 px-3.5 py-1.5 shadow-xs sm:gap-2.5 sm:px-4 sm:py-2">
                <span className="relative flex h-2 w-2 shrink-0 text-sky-deep sm:h-2.5 sm:w-2.5">
                  <span className="pulse-ring absolute inset-0 rounded-full bg-sky-deep" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-deep sm:h-2.5 sm:w-2.5" />
                </span>
                <span className="truncate text-[10.5px] font-bold uppercase tracking-[0.12em] text-primary sm:hidden">
                  Admissions Open · {status.session}
                </span>
                <span className="hidden text-xs font-bold uppercase tracking-[0.16em] text-primary sm:inline">
                  {status.admissionsBadge}
                </span>
              </div>

              <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-text sm:text-xs sm:tracking-[0.22em]">
                {SITE_CONFIG.eyebrow} · LEAMSP Member
              </p>

              <h1 className="mt-2.5 font-headline text-[2.1rem] font-bold leading-[1.08] tracking-tight text-primary sm:mt-3 sm:text-5xl lg:text-[3.75rem]">
                Nurturing Sprouts into{" "}
                <span className="relative inline-block italic text-sky-deep">
                  Global Leaders.
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-gold/80"
                  />
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-on-surface-variant sm:mt-6 sm:text-lg">
                {SITE_CONFIG.heroSubtitle}
              </p>

              {/* Warm 3-Tier Conversion Ladder: Primary Apply Now + Secondary Morning Visit + Subtle Prospectus Link */}
              <div className="mt-6 sm:mt-8">
                <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
                  <Link
                    href="/admissions"
                    className="btn-asymmetric btn-press inline-flex items-center justify-center gap-2 bg-primary px-4 py-3.5 text-xs font-bold text-white shadow-lg shadow-primary/25 hover:bg-primary-deep sm:px-8 sm:py-4 sm:text-sm"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact?topic=tour"
                    className="btn-press inline-flex items-center justify-center gap-1.5 rounded-full border border-primary/25 bg-surface-lowest px-3.5 py-3.5 text-xs font-bold text-primary shadow-xs hover:border-primary hover:bg-primary-fixed/50 sm:px-7 sm:py-4 sm:text-sm"
                  >
                    <span className="sm:hidden">Morning Visit</span>
                    <span className="hidden sm:inline">Book a Morning Visit</span>
                  </Link>
                </div>

                <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold text-on-surface-variant">
                  <Link
                    href="/resources/prospectus"
                    className="inline-flex items-center gap-1.5 text-primary underline decoration-gold/70 underline-offset-4 transition-colors hover:text-sky-deep"
                  >
                    <FileText className="h-3.5 w-3.5 text-gold-text" aria-hidden="true" />
                    <span>Read School Prospectus</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <span aria-hidden="true" className="hidden text-outline-variant sm:inline">
                    ·
                  </span>
                  <span className="hidden sm:inline">
                    Strong foundations at accessible fees
                  </span>
                </div>
              </div>

              {/* Neat Single-Line Mobile Trust Bar */}
              <div className="mt-7 grid max-w-xl grid-cols-3 divide-x divide-outline-variant rounded-2xl border border-outline-variant/85 bg-surface-lowest/90 px-1 py-3 shadow-xs sm:mt-8 sm:gap-6 sm:divide-x-0 sm:rounded-none sm:border-0 sm:border-t sm:bg-transparent sm:px-0 sm:pb-0 sm:pt-6 sm:shadow-none">
                <div className="px-2 text-center sm:px-0 sm:text-left">
                  <p className="whitespace-nowrap font-headline text-sm font-bold text-primary sm:text-xl">
                    15+ Years
                  </p>
                  <p className="mt-0.5 text-[10.5px] leading-tight text-on-surface-variant sm:text-xs">
                    Trusted in Ikotun
                  </p>
                </div>
                <div className="px-2 text-center sm:px-0 sm:text-left">
                  <p className="whitespace-nowrap font-headline text-sm font-bold text-primary sm:text-xl">
                    Crèche–SSS
                  </p>
                  <p className="mt-0.5 text-[10.5px] leading-tight text-on-surface-variant sm:text-xs">
                    Inclusive Journey
                  </p>
                </div>
                <div className="px-2 text-center sm:px-0 sm:text-left">
                  <p className="whitespace-nowrap font-headline text-sm font-bold text-primary sm:text-xl">
                    <span className="sm:hidden">Day &amp; Board</span>
                    <span className="hidden sm:inline">Day &amp; Boarding</span>
                  </p>
                  <p className="mt-0.5 text-[10.5px] leading-tight text-on-surface-variant sm:text-xs">
                    Safe JSS &amp; SSS
                  </p>
                </div>
              </div>

              <p className="mt-4 flex items-start gap-2 text-xs font-medium leading-relaxed text-on-surface-variant sm:items-center">
                <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-text sm:mt-0" aria-hidden="true" />
                <span>
                  {status.statusLabel} · Theme:{" "}
                  <strong className="font-semibold text-primary">{status.theme}</strong>
                </span>
              </p>
            </div>

            {/* Hero Right Bespoke Chibi Art Composition */}
            <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[420px] lg:col-span-5 lg:max-w-none">
              <div
                aria-hidden="true"
                className="curve-organic-1 absolute -inset-2.5 border-2 border-gold/45 bg-primary-fixed/55 sm:-inset-3"
              />

              <div className="curve-organic-1 relative aspect-square w-full overflow-hidden border-4 border-surface-lowest bg-surface-low shadow-2xl shadow-primary/15">
                <Image
                  src={SITE_CONFIG.art.heroStudent}
                  alt="Precious Sprouts Schools student in navy and gold embroidered attire holding books beneath an Islamic archway"
                  fill
                  priority
                  sizes="(max-width: 640px) 300px, (max-width: 1024px) 420px, 42vw"
                  className="object-cover"
                />
              </div>

              {/* Circular Embossed Navy & Gold Arabesque Corner Medallion */}
              <div
                aria-hidden="true"
                className="absolute -right-2 top-3 h-14 w-14 overflow-hidden rounded-full border-[3px] border-surface-lowest bg-primary-deep shadow-lg sm:-right-4 sm:top-4 sm:h-24 sm:w-24 sm:border-4"
              >
                <Image
                  src={SITE_CONFIG.art.arabesque}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>

              {/* Floating Frosted Glass Motto Badge */}
              <div className="glass absolute bottom-3 left-3 max-w-[14.5rem] rounded-2xl px-3.5 py-2.5 shadow-xl sm:-bottom-5 sm:-left-6 sm:max-w-[17rem] sm:px-5 sm:py-3.5">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-text sm:text-[11px] sm:tracking-[0.18em]">
                  {SITE_CONFIG.motto}
                </p>
                <div className="mt-0.5 flex items-baseline justify-between gap-2.5 sm:mt-1 sm:gap-3">
                  <span className="font-headline text-xs font-bold text-primary sm:text-sm">
                    {SITE_CONFIG.arabicTaglineMeaning}
                  </span>
                  <span
                    dir="rtl"
                    lang="ar"
                    className="font-arabic text-sm font-bold text-primary sm:text-base"
                  >
                    {SITE_CONFIG.arabicTagline}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Bilingual Arabic / English Marquee */}
      <BilingualMarquee items={MARQUEE_ITEMS} />

      {/* 3. Animated Stats Strip & Honours / Trusted Credentials */}
      <section className="section-pad bg-surface-lowest">
        <div className="mx-auto max-w-7xl">
          <AnimatedSection>
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {KEY_STATS.map((stat) => (
                <StatCounter
                  key={stat.label}
                  target={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  sublabel={stat.sublabel}
                />
              ))}
            </div>
          </AnimatedSection>

          {/* Verified Honours & Trusted Credentials Strip */}
          <AnimatedSection delay={0.1} className="mt-10 sm:mt-14">
            <div className="rounded-3xl border border-gold/35 bg-gradient-to-br from-surface via-surface-lowest to-primary-fixed/40 p-5 shadow-xs sm:rounded-[2rem] sm:p-8 lg:p-10">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div className="max-w-2xl">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
                    Accreditation &amp; Verified Credentials
                  </p>
                  <h2 className="mt-2 font-headline text-2xl font-bold text-primary sm:text-3xl">
                    Honours Built on{" "}
                    <span className="italic text-sky-deep">Trust &amp; Inclusive Care</span>
                  </h2>
                </div>
                <Link
                  href="/about#safeguarding"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary hover:text-sky-deep"
                >
                  <span>Our Standards &amp; Ethos</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {HONOURS_AND_CREDENTIALS.map((cred) => (
                  <div
                    key={cred.id}
                    className="flex h-full flex-col rounded-2xl border border-outline-variant bg-surface-lowest p-4 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-md sm:p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-fixed">
                        {renderCredentialIcon(cred.icon)}
                      </div>
                      <span className="rounded-full bg-gold-soft px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-text">
                        {cred.badge}
                      </span>
                    </div>
                    <h3 className="mt-3.5 font-headline text-base font-bold leading-snug text-primary sm:text-lg">
                      {cred.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-on-surface-variant sm:text-sm">
                      {cred.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.14} className="mt-8 sm:mt-10">
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
              {FEATURE_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="rounded-2xl border border-outline-variant/85 bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-md sm:rounded-3xl sm:p-6"
                >
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl sm:h-11 sm:w-11 sm:rounded-2xl ${getFeatureAccentClasses(
                      pillar.accent
                    )}`}
                  >
                    {renderFeatureIcon(pillar.icon)}
                  </div>
                  <h3 className="mt-3.5 font-headline text-lg font-bold text-primary sm:mt-4 sm:text-xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-on-surface-variant sm:mt-2">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 4. Welcome & Authentic Campus Proof Split */}
      <section className="section-pad overflow-x-clip bg-surface-low">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <AnimatedSection direction="left" className="relative lg:col-span-6">
              <div className="curve-organic-2 relative aspect-[4/3] w-full overflow-hidden border-4 border-surface-lowest bg-surface-high shadow-xl">
                <Image
                  src="/images/campus/lower-primary.webp"
                  alt="Precious Sprouts Schools bright blue classroom with engaged primary learners in Ikotun, Lagos"
                  fill
                  sizes="(max-width: 1024px) 94vw, 48vw"
                  className="object-cover object-top"
                />
              </div>

              <div className="relative -mt-12 ml-auto mr-2 aspect-[4/3] w-40 overflow-hidden rounded-2xl border-4 border-surface-lowest bg-surface-lowest shadow-xl sm:-mt-14 sm:mr-6 sm:w-60 sm:rounded-3xl">
                <Image
                  src="/images/campus/teacher-and-student.webp"
                  alt="Precious Sprouts educator guiding a young learner one-on-one at the whiteboard"
                  fill
                  sizes="240px"
                  className="object-cover object-top"
                />
              </div>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface-lowest px-3.5 py-2 text-xs font-semibold text-primary shadow-xs sm:px-4">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-sky-deep" aria-hidden="true" />
                <span>{SITE_CONFIG.address.short}</span>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
                Head of School&apos;s Welcome
              </p>
              <h2 className="mt-2.5 font-headline text-2xl font-bold leading-tight text-primary sm:mt-3 sm:text-4xl">
                Never Choose Between{" "}
                <span className="italic text-sky-deep">Faith &amp; Modern Mastery</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-on-surface-variant sm:text-base">
                Come see a Precious Sprouts morning — meet Madam Gbadamosi-Falade, step
                into a live class, and experience strong foundations delivered with genuine
                care at accessible fees.
              </p>

              <blockquote className="mt-5 rounded-2xl border border-gold/35 bg-surface-lowest p-5 shadow-xs sm:mt-6 sm:rounded-3xl sm:p-7">
                <Quote className="h-6 w-6 text-gold sm:h-7 sm:w-7" aria-hidden="true" />
                <p className="mt-3 text-[15px] leading-relaxed text-on-surface sm:text-base">
                  &ldquo;{HEAD_OF_SCHOOL_MESSAGE.quoteShort}&rdquo;
                </p>
                <footer className="mt-5 flex items-center gap-3 border-t border-outline-variant/70 pt-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-headline text-sm font-bold text-gold-light sm:h-11 sm:w-11">
                    GF
                  </div>
                  <div>
                    <p className="font-headline text-sm font-bold text-primary">
                      {HEAD_OF_SCHOOL_MESSAGE.author}
                    </p>
                    <p className="text-xs text-on-surface-variant">
                      {HEAD_OF_SCHOOL_MESSAGE.title}
                    </p>
                  </div>
                </footer>
              </blockquote>

              <p className="mt-4 text-sm italic text-on-surface-variant sm:mt-5">
                &ldquo;{SITE_CONFIG.philosophyQuote}&rdquo;
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
                <Link
                  href="/about"
                  className="btn-asymmetric btn-press inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-sm font-bold text-white hover:bg-primary-deep"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
                </Link>
                <Link
                  href="/faculty"
                  className="btn-press inline-flex items-center gap-2 rounded-full border border-primary/25 bg-surface-lowest px-6 py-3.5 text-sm font-bold text-primary hover:border-primary"
                >
                  <span>Meet Our Faculty</span>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* 5. 4-Card Bento Curriculum Grid */}
      <section className="section-pad bg-surface-lowest">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
                Complete Educational Journey
              </p>
              <h2 className="mt-2.5 font-headline text-2xl font-bold leading-tight text-primary sm:mt-3 sm:text-4xl">
                Four Dedicated Wings,{" "}
                <span className="italic text-sky-deep">One Unbroken Foundation</span>
              </h2>
              <p className="mt-2.5 text-sm text-on-surface-variant sm:mt-3 sm:text-base">
                From gentle Montessori beginnings at age 1 to Senior Secondary graduation
                and university readiness at 16 — every wing integrates Islamic Tarbiyah,
                inclusive support, and modern scholarship.
              </p>
            </div>
            <Link
              href="/academics#pathway-finder"
              className="btn-press inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-primary/25 bg-primary-fixed px-5 py-3 text-xs font-bold text-primary hover:bg-primary-fixed-dim sm:text-sm"
            >
              <Compass className="h-4 w-4 text-sky-deep" aria-hidden="true" />
              <span>Try Interactive Pathway Finder</span>
            </Link>
          </div>

          <div className="mt-9 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-7 lg:grid-cols-4">
            {ACADEMIC_WINGS.map((wing, idx) => {
              const heading = getWingDisplayHeading(wing);
              return (
                <AnimatedSection key={wing.id} delay={idx * 0.08}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-outline-variant bg-surface shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/35 hover:shadow-xl sm:rounded-[2rem]">
                    <div className="relative aspect-square w-full overflow-hidden bg-surface-low">
                      <Image
                        src={wing.chibiImage}
                        alt={wing.chibiAlt}
                        fill
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 23vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute left-3 top-3 flex flex-wrap gap-1.5 sm:left-3.5 sm:top-3.5">
                        <span className="rounded-full bg-surface-lowest/95 px-2.5 py-1 text-[11px] font-bold text-primary shadow-xs sm:px-3">
                          {wing.ageRange}
                        </span>
                        {wing.boardingAvailable ? (
                          <span className="rounded-full bg-primary px-2.5 py-1 text-[11px] font-bold text-gold-light shadow-xs sm:px-3">
                            Boarding
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-headline text-xl font-bold leading-snug text-primary">
                          {heading.main}
                        </h3>
                        {heading.code ? (
                          <span className="rounded-full bg-primary-fixed px-2.5 py-0.5 text-[11px] font-bold text-sky-deep">
                            {heading.code}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                        {wing.tagline}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {wing.subjects.slice(0, 3).map((subject) => (
                          <span
                            key={subject}
                            className="rounded-full border border-outline-variant bg-surface-lowest px-2.5 py-1 text-[11px] font-semibold text-on-surface-variant"
                          >
                            {subject}
                          </span>
                        ))}
                      </div>

                      <div className="mt-auto pt-5">
                        <Link
                          href={`/academics#${wing.id}`}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-primary transition-colors hover:text-sky-deep"
                        >
                          <span>Explore Wing</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Sports & Campus Life Highlights */}
      <section className="section-pad bg-surface-low">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
                Sports &amp; Vibrant Campus Life
              </p>
              <h2 className="mt-2 font-headline text-2xl font-bold leading-tight text-primary sm:text-4xl">
                Champions on the Field,{" "}
                <span className="italic text-sky-deep">Confident on Every Stage</span>
              </h2>
              <p className="mt-2.5 text-sm text-on-surface-variant sm:text-base">
                Real moments from our 4-House Inter-House Sports Fest (Abu Bakr, Umar,
                Uthman &amp; Ali), Taekwondo Club, Cultural Day, Lagos Rail excursions, and
                Annual Recognize, Encourage, Reward (RER) showcases.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/student-life"
                className="btn-press inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-primary-deep"
              >
                <Trophy className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
                <span>Student Life</span>
              </Link>
              <Link
                href="/gallery"
                className="btn-press inline-flex items-center gap-2 rounded-full border border-primary/25 bg-surface-lowest px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-primary hover:border-primary"
              >
                <Images className="h-3.5 w-3.5 text-sky-deep" aria-hidden="true" />
                <span>Full Gallery</span>
              </Link>
            </div>
          </div>

          <AnimatedSection className="mt-8 sm:mt-10">
            <div className="grid gap-4 lg:grid-cols-12">
              {/* Prominent Sports Highlight Feature Card */}
              <Link
                href="/student-life"
                className="group relative flex min-h-[280px] overflow-hidden rounded-3xl bg-primary-deep shadow-lg sm:min-h-[340px] lg:col-span-6 lg:min-h-[420px]"
              >
                <Image
                  src="/images/campus/taekwondo-action.webp"
                  alt="Precious Sprouts Schools Taekwondo student delivering an athletic sports demonstration"
                  fill
                  sizes="(max-width: 1024px) 94vw, 48vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/90 via-primary-deep/25 to-transparent" />
                <div className="relative z-10 mt-auto p-5 text-white sm:p-7">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary-deep">
                    <Trophy className="h-3 w-3" aria-hidden="true" />
                    Sports Highlight
                  </span>
                  <h3 className="mt-3 font-headline text-2xl font-bold leading-snug sm:text-3xl">
                    Inter-House Sports Fest &amp; Taekwondo Excellence
                  </h3>
                  <p className="mt-2 max-w-md text-xs leading-relaxed text-sky-100/90 sm:text-sm">
                    Building agility, discipline, and joyful brotherhood across athletics,
                    football, martial arts, and spirited 4-house competitions.
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-light">
                    <span>Explore Sports &amp; Clubs</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>

              {/* 4 Crisp Campus Highlight Bento Tiles */}
              <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:col-span-6">
                <Link
                  href="/student-life#houses"
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface-high shadow-sm sm:rounded-3xl"
                >
                  <Image
                    src="/images/campus/blue-house.webp"
                    alt="Umar House (Blue) students marching proudly during Inter-House Sports Fest"
                    fill
                    sizes="(max-width: 1024px) 46vw, 24vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/85 via-primary-deep/15 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3.5 text-white sm:p-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold-light">
                      4 School Houses
                    </span>
                    <p className="mt-0.5 font-headline text-sm font-bold leading-snug sm:text-base">
                      Abu Bakr · Umar · Uthman · Ali
                    </p>
                  </div>
                </Link>

                <Link
                  href={rerHref}
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface-high shadow-sm sm:rounded-3xl"
                >
                  <Image
                    src="/images/campus/rer-talk.webp"
                    alt="Precious Sprouts students presenting confidently on stage during Annual Recognize, Encourage, Reward (RER)"
                    fill
                    sizes="(max-width: 1024px) 46vw, 24vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/85 via-primary-deep/15 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3.5 text-white sm:p-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold-light">
                      Annual RER
                    </span>
                    <p className="mt-0.5 font-headline text-sm font-bold leading-snug sm:text-base">
                      Recognize, Encourage, Reward
                    </p>
                  </div>
                </Link>

                <Link
                  href="/gallery"
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface-high shadow-sm sm:rounded-3xl"
                >
                  <Image
                    src="/images/campus/train-trip-20240524.webp"
                    alt="Precious Sprouts primary students seated inside the Lagos Rail Blue Line train on an educational excursion"
                    fill
                    sizes="(max-width: 1024px) 46vw, 24vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/85 via-primary-deep/15 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3.5 text-white sm:p-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold-light">
                      Excursions
                    </span>
                    <p className="mt-0.5 font-headline text-sm font-bold leading-snug sm:text-base">
                      Lagos Rail Excursion
                    </p>
                  </div>
                </Link>

                <Link
                  href="/gallery"
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface-high shadow-sm sm:rounded-3xl"
                >
                  <Image
                    src="/images/campus/cultural-day.webp"
                    alt="Precious Sprouts students celebrating Nigerian heritage on Cultural Day"
                    fill
                    sizes="(max-width: 1024px) 46vw, 24vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/85 via-primary-deep/15 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3.5 text-white sm:p-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold-light">
                      Heritage
                    </span>
                    <p className="mt-0.5 font-headline text-sm font-bold leading-snug sm:text-base">
                      Cultural Heritage Day
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 7. NEW: Safeguarding & Child Protection Promise Band */}
      <section className="section-pad bg-surface-lowest">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
                Peace of Mind for Every Parent
              </p>
              <h2 className="mt-2 font-headline text-2xl font-bold leading-tight text-primary sm:text-4xl">
                Our Safeguarding &amp;{" "}
                <span className="italic text-sky-deep">Child Protection Promise</span>
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-on-surface-variant sm:text-base">
                Your child&apos;s physical, emotional, and spiritual safety comes before
                everything else — backed by verified campus protocols from morning arrival
                through boarding lights-out.
              </p>
            </div>
            <Link
              href="/about#safeguarding"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-primary hover:text-sky-deep"
            >
              <span>Read Full Safeguarding Commitment</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-5">
            {SAFEGUARDING_PILLARS.map((pillar, idx) => (
              <AnimatedSection key={pillar.id} delay={idx * 0.05}>
                <div className="flex h-full flex-col rounded-2xl border border-outline-variant bg-surface p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:bg-surface-lowest hover:shadow-md">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-fixed">
                    {renderSafeguardingIcon(pillar.icon)}
                  </div>
                  <h3 className="mt-3.5 font-headline text-base font-bold leading-snug text-primary">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-on-surface-variant">
                    {pillar.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Islamic Heritage Pillars & Secondary Boarding Spotlight */}
      <section className="section-pad relative overflow-hidden bg-primary-deep text-white">
        <Image
          src={SITE_CONFIG.art.arabesque}
          alt=""
          fill
          sizes="100vw"
          className="pointer-events-none object-cover opacity-[0.07]"
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <AnimatedSection
              direction="left"
              className="mx-auto w-full max-w-[300px] sm:max-w-[400px] lg:col-span-5 lg:max-w-none"
            >
              <div className="curve-organic-3 relative aspect-square w-full overflow-hidden border-4 border-gold/40 bg-primary shadow-2xl">
                <Image
                  src={SITE_CONFIG.art.chibiQuran}
                  alt="Precious Sprouts students reading the Quran on wooden rahal stands in a sunlit mosque courtyard"
                  fill
                  sizes="(max-width: 1024px) 92vw, 40vw"
                  className="object-cover"
                />
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-light">
                Our Four Heritage Pillars
              </p>
              <h2 className="mt-2.5 font-headline text-2xl font-bold leading-tight text-white sm:mt-3 sm:text-4xl">
                Anchored in Faith,{" "}
                <span className="italic text-gold-light">Equipped for Tomorrow</span>
              </h2>
              <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-sky-100/85 sm:mt-4 sm:text-base">
                Islamic character is not an afterthought at Precious Sprouts Schools — it is
                the living heartbeat behind our academic discipline, campus hospitality, and
                community service.
              </p>

              <div className="mt-7 grid gap-3.5 sm:mt-8 sm:grid-cols-2 sm:gap-4">
                {HERITAGE_PILLARS.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="glass-navy rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-1 sm:rounded-3xl sm:p-5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                        {renderHeritageIcon(pillar.icon)}
                      </div>
                      <span
                        dir="rtl"
                        lang="ar"
                        className="font-arabic text-2xl font-bold text-gold-light"
                      >
                        {pillar.arabicScript}
                      </span>
                    </div>
                    <h3 className="mt-3.5 font-headline text-lg font-bold text-white sm:mt-4">
                      {pillar.title}{" "}
                      <span className="text-sm font-normal text-sky/90">
                        ({pillar.arabicTerm})
                      </span>
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-sky-100/80">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Secondary Boarding Callout Card */}
          <AnimatedSection delay={0.1} className="mt-10 sm:mt-14">
            <div className="glass-navy grid items-center gap-7 rounded-3xl p-5 sm:rounded-[2.25rem] sm:p-10 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-gold-light">
                  <Home className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Safe JSS &amp; SSS Boarding</span>
                </div>
                <h3 className="mt-3.5 font-headline text-2xl font-bold text-white sm:mt-4 sm:text-3xl">
                  A Structured Home Away from Home
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-sky-100/85 sm:text-base">
                  With 24/7 pastoral supervision, three nutritious halal meals daily, five
                  congregational prayers, Quran circles, weekly parent updates, and
                  distraction-free evening prep study halls, our secondary boarders thrive
                  spiritually and academically — achieving top marks including 9 A&apos;s in
                  BECE.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link
                    href="/student-life#boarding"
                    className="btn-asymmetric btn-press inline-flex items-center justify-center gap-2 bg-gold px-6 py-3 text-sm font-bold text-primary-deep hover:bg-gold-light"
                  >
                    <span>Explore Boarding Routine</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/admissions?level=jss-boarding#inquiry-form"
                    className="btn-press inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
                  >
                    <span>Enquire About Boarding</span>
                  </Link>
                </div>
              </div>

              <div className="mx-auto w-full max-w-[300px] sm:max-w-[380px] lg:col-span-5 lg:max-w-none">
                <div className="curve-organic-4 relative aspect-square w-full overflow-hidden border-2 border-gold/40 bg-primary shadow-xl">
                  <Image
                    src={SITE_CONFIG.art.chibiBoarding}
                    alt="Precious Sprouts secondary boarding student studying peacefully under a warm desk lamp at twilight"
                    fill
                    sizes="(max-width: 1024px) 380px, 38vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 9. Featured News & Campus Highlights */}
      <section className="section-pad bg-surface">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
                School Journal &amp; Achievements
              </p>
              <h2 className="mt-2 font-headline text-2xl font-bold text-primary sm:text-4xl">
                Latest News &amp;{" "}
                <span className="italic text-sky-deep">Campus Highlights</span>
              </h2>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-sky-deep"
            >
              <span>View All News &amp; Notices</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:mt-10 md:grid-cols-3 md:gap-7">
            {featuredNews.map((article, idx) => {
              const cardImage =
                article.coverImage === "/images/campus/taekwondo-action.webp"
                  ? "/images/campus/taekwondo-group.webp"
                  : article.coverImage;

              return (
                <AnimatedSection key={article.slug} delay={idx * 0.08}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-outline-variant bg-surface-lowest shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-low">
                      <Image
                        src={cardImage}
                        alt={article.coverAlt}
                        fill
                        sizes="(max-width: 768px) 92vw, 31vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-3.5 top-3.5 rounded-full bg-primary/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-light backdrop-blur-xs">
                        {article.category}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <p className="text-xs font-semibold text-on-surface-variant">
                        {article.dateLabel} · {article.readTime}
                      </p>
                      <h3 className="mt-2 font-headline text-lg font-bold leading-snug text-primary group-hover:text-sky-deep sm:text-xl">
                        <Link href={`/news/${article.slug}`}>{article.title}</Link>
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-on-surface-variant sm:mt-2.5">
                        {article.excerpt}
                      </p>
                      <div className="mt-auto pt-4 sm:pt-5">
                        <Link
                          href={`/news/${article.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-sky-deep"
                        >
                          <span>Read Full Story</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. NEW: Open Days & Community Holiday Programmes */}
      <section className="section-pad bg-surface-lowest">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-3xl border border-primary-fixed-dim bg-primary-fixed/45 p-5 sm:rounded-[2.25rem] sm:p-8 lg:p-11">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
                  Welcoming Ikotun Families
                </p>
                <h2 className="mt-2 font-headline text-2xl font-bold leading-tight text-primary sm:text-4xl">
                  Open Days &amp;{" "}
                  <span className="italic text-sky-deep">Community Holiday Programmes</span>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-on-surface-variant sm:text-base">
                  Whether your child is already enrolled or you are exploring schools in
                  Ikotun, our doors are warmly open for morning visits and seasonal holiday
                  learning circles.
                </p>
              </div>
              <a
                href={communityWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-3 text-xs font-bold text-white shadow-sm hover:bg-primary-deep sm:text-sm"
              >
                <MessageCircle className="h-4 w-4 text-gold-light" aria-hidden="true" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>

            <div className="mt-7 grid gap-4 md:grid-cols-3 md:gap-5">
              {COMMUNITY_PROGRAMMES.map((prog, idx) => (
                <AnimatedSection key={prog.id} delay={idx * 0.06}>
                  <div className="flex h-full flex-col rounded-2xl border border-outline-variant bg-surface-lowest p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6">
                    <span className="inline-block w-fit rounded-full bg-gold-soft px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-gold-text">
                      {prog.badge}
                    </span>
                    <h3 className="mt-3.5 font-headline text-lg font-bold leading-snug text-primary">
                      {prog.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                      {prog.description}
                    </p>
                    <div className="mt-auto pt-4">
                      <Link
                        href={prog.href}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary hover:text-sky-deep"
                      >
                        <span>{prog.ctaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. Parent Testimonials */}
      <section className="section-pad bg-surface-low">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
              Voices of Our Families
            </p>
            <h2 className="mt-2.5 font-headline text-2xl font-bold text-primary sm:mt-3 sm:text-4xl">
              Trusted by Ikotun &amp;{" "}
              <span className="italic text-sky-deep">Lagos Parents</span>
            </h2>
          </div>

          <div className="mt-9 grid gap-5 sm:mt-12 md:grid-cols-3 md:gap-6">
            {TESTIMONIALS.map((item, idx) => (
              <AnimatedSection key={item.id} delay={idx * 0.08}>
                <figure className="glass flex h-full flex-col justify-between rounded-3xl p-5 shadow-sm sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        role="img"
                        className="flex items-center gap-1"
                        aria-label={`${item.rating} out of 5 stars`}
                      >
                        {Array.from({ length: item.rating }).map((_, sIdx) => (
                          <Star
                            key={sIdx}
                            className="h-4 w-4 fill-gold text-gold"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      {item.highlight ? (
                        <span className="rounded-full bg-gold-soft px-3 py-1 text-[11px] font-bold text-gold-text">
                          {item.highlight}
                        </span>
                      ) : null}
                    </div>

                    <blockquote className="mt-4 text-sm leading-relaxed text-on-surface sm:mt-5 sm:text-[15px]">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <figcaption className="mt-5 flex items-center gap-3 border-t border-outline-variant/70 pt-4 sm:mt-6">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-headline text-xs font-bold text-gold-light">
                      {item.initials}
                    </div>
                    <div>
                      <p className="font-headline text-sm font-bold text-primary">
                        {item.author}
                      </p>
                      <p className="text-xs text-on-surface-variant">{item.role}</p>
                    </div>
                  </figcaption>
                </figure>
              </AnimatedSection>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-on-surface-variant sm:mt-10 sm:gap-4">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-sky-deep" aria-hidden="true" />
              LEAMSP Member &amp; Safeguarded Campus
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-4 w-4 text-primary" aria-hidden="true" />
              Accessible Fees &amp; Sibling Discounts up to 10%
            </span>
          </div>
        </div>
      </section>

      {/* 12. Dark Arabesque Call-to-Action Band */}
      <CtaBand
        eyebrow={status.admissionsBadge}
        title="Come See a Precious Sprouts"
        titleAccent="Morning in Person"
        description="Meet Madam Gbadamosi-Falade, step into a live classroom at Governor Road, Ikotun, and ask us anything — strong foundations at accessible fees, in shaa Allah."
        primaryAction={{ label: "Apply Now", href: "/admissions" }}
        secondaryAction={{ label: "Book a Morning Visit", href: "/contact?topic=tour" }}
      />
    </>
  );
}
