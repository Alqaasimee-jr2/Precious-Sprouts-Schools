import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Compass,
  Globe,
  GraduationCap,
  HeartHandshake,
  Home,
  Laptop,
  Leaf,
  MapPin,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

import { ACADEMIC_WINGS } from "@/data/academics";
import { HEAD_OF_SCHOOL_MESSAGE } from "@/data/faculty";
import { NEWS_ARTICLES } from "@/data/news";
import { getAcademicStatus } from "@/data/session";
import {
  FEATURE_PILLARS,
  HERITAGE_PILLARS,
  KEY_STATS,
  MARQUEE_ITEMS,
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
    "Precious Sprouts Schools in Ikotun, Lagos blends rigorous 21st-century Western education with authentic Islamic values from Crèche to Senior Secondary, with safe JSS & SSS boarding.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Precious Sprouts Schools | Sprouting Graciously into Global Leaders",
    description:
      "Premier Islamic and modern 21st-century school in Ikotun, Lagos. Crèche, Nursery, Primary, JSS & SSS — Day & Boarding.",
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
      return "bg-[#FDF6DE] text-gold-text";
    case "navy":
      return "bg-primary text-gold-light";
    case "green":
      return "bg-secondary-soft text-secondary";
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

export default function HomePage() {
  const status = getAcademicStatus();
  const featuredNews = NEWS_ARTICLES.slice(0, 3);

  return (
    <>
      {/* 1. Editorial Hero Section */}
      <section className="relative overflow-hidden bg-surface pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36">
        {/* Oversized Curved Soft Sky-Navy Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-[86%] w-[64%] rounded-bl-[14rem] bg-primary-fixed/55 sm:w-[50%] lg:rounded-bl-[24rem]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-8 h-72 w-72 rounded-full bg-secondary-soft/60 blur-3xl"
        />

        {/* Giant Subtle Arabic Calligraphy Watermark */}
        <div
          aria-hidden="true"
          dir="rtl"
          lang="ar"
          className="arabic-watermark pointer-events-none absolute -right-4 top-14 select-none text-[8rem] font-bold sm:text-[13rem] lg:right-8 lg:text-[18rem]"
        >
          {SITE_CONFIG.arabicMotto}
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Hero Left Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-gold/45 bg-surface-lowest/95 px-4 py-2 shadow-xs">
                <span className="relative flex h-2.5 w-2.5 text-secondary">
                  <span className="pulse-ring absolute inset-0 rounded-full bg-secondary" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-secondary" />
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                  {status.admissionsBadge}
                </span>
              </div>

              <p className="mt-4 text-xs font-bold uppercase tracking-[0.22em] text-gold-text">
                {SITE_CONFIG.eyebrow}
              </p>

              <h1 className="mt-3 font-headline text-4xl font-bold leading-[1.08] tracking-tight text-primary sm:text-5xl lg:text-[3.75rem]">
                Nurturing Sprouts into{" "}
                <span className="relative inline-block italic text-sky-deep">
                  Global Leaders.
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-gold/75"
                  />
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-on-surface-variant sm:text-lg">
                {SITE_CONFIG.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/admissions"
                  className="btn-asymmetric btn-press inline-flex items-center gap-2.5 bg-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-primary/25 hover:bg-primary-deep"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
                </Link>
                <Link
                  href="/academics"
                  className="btn-press inline-flex items-center gap-2 rounded-full border border-primary/25 bg-surface-lowest px-7 py-4 text-sm font-bold text-primary shadow-xs hover:border-primary hover:bg-primary-fixed/40"
                >
                  <span>Explore Academics</span>
                </Link>
              </div>

              {/* Compact Trust & Session Strip */}
              <div className="mt-9 grid max-w-xl grid-cols-3 gap-3 border-t border-outline-variant pt-6 sm:gap-6">
                <div>
                  <p className="font-headline text-lg font-bold text-primary sm:text-xl">
                    15+ Years
                  </p>
                  <p className="text-xs text-on-surface-variant">Trusted in Ikotun</p>
                </div>
                <div>
                  <p className="font-headline text-lg font-bold text-primary sm:text-xl">
                    Crèche – SSS
                  </p>
                  <p className="text-xs text-on-surface-variant">Complete Journey</p>
                </div>
                <div>
                  <p className="font-headline text-lg font-bold text-primary sm:text-xl">
                    Day &amp; Boarding
                  </p>
                  <p className="text-xs text-on-surface-variant">Safe JSS &amp; SSS</p>
                </div>
              </div>

              <p className="mt-4 flex items-center gap-2 text-xs font-medium text-on-surface-variant">
                <Calendar className="h-3.5 w-3.5 text-gold-text" aria-hidden="true" />
                <span>
                  {status.statusLabel} · Theme:{" "}
                  <strong className="font-semibold text-primary">{status.theme}</strong>
                </span>
              </p>
            </div>

            {/* Hero Right Bespoke Chibi Art Composition */}
            <div className="relative lg:col-span-5">
              <div
                aria-hidden="true"
                className="curve-organic-1 absolute -inset-3 border-2 border-gold/40 bg-primary-fixed/45"
              />

              <div className="curve-organic-1 relative aspect-square w-full overflow-hidden border-4 border-surface-lowest bg-surface-low shadow-2xl shadow-primary/15">
                <Image
                  src={SITE_CONFIG.art.heroStudent}
                  alt="Precious Sprouts Schools student in navy and gold embroidered attire holding books beneath an Islamic archway"
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 42vw"
                  className="object-cover"
                />
              </div>

              {/* Circular Embossed Navy & Gold Arabesque Corner Medallion */}
              <div
                aria-hidden="true"
                className="absolute -right-2 top-4 h-20 w-20 overflow-hidden rounded-full border-4 border-surface-lowest bg-primary-deep shadow-lg sm:-right-4 sm:h-24 sm:w-24"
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
              <div className="glass absolute -bottom-5 -left-2 max-w-[17rem] rounded-2xl px-5 py-3.5 shadow-xl sm:-left-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-text">
                  {SITE_CONFIG.motto}
                </p>
                <div className="mt-1 flex items-baseline justify-between gap-3">
                  <span className="font-headline text-sm font-bold text-primary">
                    {SITE_CONFIG.arabicTaglineMeaning}
                  </span>
                  <span
                    dir="rtl"
                    lang="ar"
                    className="font-arabic text-base font-bold text-primary"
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

      {/* 3. Animated Stats Strip & 4 Feature Pillars */}
      <section className="section-pad bg-surface-lowest">
        <div className="mx-auto max-w-7xl">
          <AnimatedSection>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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

          <AnimatedSection delay={0.12} className="mt-14">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {FEATURE_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="rounded-3xl border border-outline-variant/80 bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-md"
                >
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${getFeatureAccentClasses(
                      pillar.accent
                    )}`}
                  >
                    {renderFeatureIcon(pillar.icon)}
                  </div>
                  <h2 className="mt-4 font-headline text-xl font-bold text-primary">
                    {pillar.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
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
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <AnimatedSection direction="left" className="relative lg:col-span-6">
              <div className="curve-organic-2 relative aspect-[4/3] w-full overflow-hidden border-4 border-surface-lowest bg-surface-high shadow-xl">
                <Image
                  src={SITE_CONFIG.photos.campus}
                  alt="Precious Sprouts Schools two-story campus building and courtyard in Ikotun, Lagos"
                  fill
                  sizes="(max-width: 1024px) 92vw, 48vw"
                  className="object-cover"
                />
              </div>

              <div className="relative -mt-14 ml-auto mr-3 aspect-[4/3] w-48 overflow-hidden rounded-3xl border-4 border-surface-lowest bg-surface-lowest shadow-xl sm:mr-6 sm:w-60">
                <Image
                  src="/images/campus/teacher-and-student.webp"
                  alt="Precious Sprouts educator guiding a young learner one-on-one at the whiteboard"
                  fill
                  sizes="240px"
                  className="object-cover"
                />
              </div>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface-lowest px-4 py-2 text-xs font-semibold text-primary shadow-xs">
                <MapPin className="h-3.5 w-3.5 text-secondary" aria-hidden="true" />
                <span>{SITE_CONFIG.address.short}</span>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
                Head of School&apos;s Welcome
              </p>
              <h2 className="mt-3 font-headline text-3xl font-bold leading-tight text-primary sm:text-4xl">
                The Best of Both Worlds:{" "}
                <span className="italic text-sky-deep">Faith &amp; Modern Mastery</span>
              </h2>

              <blockquote className="mt-6 rounded-3xl border border-gold/30 bg-surface-lowest p-6 shadow-xs sm:p-7">
                <Quote className="h-7 w-7 text-gold" aria-hidden="true" />
                <p className="mt-3 text-base leading-relaxed text-on-surface">
                  &ldquo;{HEAD_OF_SCHOOL_MESSAGE.quoteShort}&rdquo;
                </p>
                <footer className="mt-5 flex items-center gap-3 border-t border-outline-variant/70 pt-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary font-headline text-sm font-bold text-gold-light">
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

              <p className="mt-5 text-sm italic text-on-surface-variant">
                &ldquo;{SITE_CONFIG.philosophyQuote}&rdquo;
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="btn-asymmetric btn-press inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-sm font-bold text-white hover:bg-primary-deep"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
                </Link>
                <Link
                  href="/faculty"
                  className="btn-press inline-flex items-center gap-2 rounded-full border border-primary/20 bg-surface-lowest px-6 py-3.5 text-sm font-bold text-primary hover:border-primary"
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
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
                Complete Educational Journey
              </p>
              <h2 className="mt-3 font-headline text-3xl font-bold leading-tight text-primary sm:text-4xl">
                Four Dedicated Wings,{" "}
                <span className="italic text-sky-deep">One Unbroken Foundation</span>
              </h2>
              <p className="mt-3 text-base text-on-surface-variant">
                From gentle Montessori beginnings at age 1 to WAEC, NECO, and university
                readiness at 16 — every wing integrates Islamic Tarbiyah with modern
                scholarship.
              </p>
            </div>
            <Link
              href="/academics#pathway-finder"
              className="btn-press inline-flex shrink-0 items-center gap-2 rounded-full border border-primary/25 bg-primary-fixed/50 px-5 py-3 text-sm font-bold text-primary hover:bg-primary-fixed"
            >
              <Compass className="h-4 w-4 text-sky-deep" aria-hidden="true" />
              <span>Try Interactive Pathway Finder</span>
            </Link>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-4">
            {ACADEMIC_WINGS.map((wing, idx) => (
              <AnimatedSection key={wing.id} delay={idx * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-outline-variant bg-surface shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/35 hover:shadow-xl">
                  <div className="relative aspect-square w-full overflow-hidden bg-surface-low">
                    <Image
                      src={wing.chibiImage}
                      alt={wing.chibiAlt}
                      fill
                      sizes="(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 23vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-surface-lowest/95 px-3 py-1 text-[11px] font-bold text-primary shadow-xs">
                        {wing.ageRange}
                      </span>
                      {wing.boardingAvailable ? (
                        <span className="rounded-full bg-secondary px-3 py-1 text-[11px] font-bold text-white shadow-xs">
                          Boarding
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-headline text-xl font-bold text-primary">
                      {wing.name}
                    </h3>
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
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Islamic Heritage Pillars & Secondary Boarding Spotlight */}
      <section className="section-pad relative overflow-hidden bg-primary-deep text-white">
        <Image
          src={SITE_CONFIG.art.arabesque}
          alt=""
          fill
          sizes="100vw"
          className="pointer-events-none object-cover opacity-[0.07]"
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <AnimatedSection direction="left" className="lg:col-span-5">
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
              <h2 className="mt-3 font-headline text-3xl font-bold leading-tight text-white sm:text-4xl">
                Anchored in Faith,{" "}
                <span className="italic text-gold-light">Equipped for Tomorrow</span>
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-sky-100/85">
                Islamic character is not an afterthought at Precious Sprouts Schools — it is
                the living heartbeat behind our academic discipline, campus hospitality, and
                community service.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {HERITAGE_PILLARS.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="glass-navy rounded-3xl p-5 transition-transform duration-300 hover:-translate-y-1"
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
                    <h3 className="mt-4 font-headline text-lg font-bold text-white">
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
          <AnimatedSection delay={0.1} className="mt-14">
            <div className="glass-navy grid items-center gap-8 rounded-[2.25rem] p-6 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-gold-light">
                  <Home className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Safe JSS &amp; SSS Boarding</span>
                </div>
                <h3 className="mt-4 font-headline text-2xl font-bold text-white sm:text-3xl">
                  A Structured Home Away from Home
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-sky-100/85 sm:text-base">
                  With 24/7 pastoral supervision, three nutritious halal meals daily, five
                  congregational prayers, Quran circles, and distraction-free evening prep
                  study halls, our secondary boarders thrive spiritually and academically —
                  achieving top marks including 9 A&apos;s in BECE.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/student-life#boarding"
                    className="btn-asymmetric btn-press inline-flex items-center gap-2 bg-gold px-6 py-3 text-sm font-bold text-primary-deep hover:bg-gold-light"
                  >
                    <span>Explore Boarding Routine</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/admissions?level=jss-boarding#inquiry-form"
                    className="btn-press inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
                  >
                    <span>Inquire About Boarding</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="curve-organic-4 relative aspect-[4/3] w-full overflow-hidden border-2 border-gold/40 bg-primary shadow-xl">
                  <Image
                    src={SITE_CONFIG.art.chibiBoarding}
                    alt="Precious Sprouts secondary boarding student studying peacefully under a warm desk lamp at twilight"
                    fill
                    sizes="(max-width: 1024px) 92vw, 38vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 7. Featured News & Campus Highlights */}
      <section className="section-pad bg-surface">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
                School Journal &amp; Achievements
              </p>
              <h2 className="mt-2 font-headline text-3xl font-bold text-primary sm:text-4xl">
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

          <div className="mt-10 grid gap-7 md:grid-cols-3">
            {featuredNews.map((article, idx) => (
              <AnimatedSection key={article.slug} delay={idx * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-outline-variant bg-surface-lowest shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-low">
                    <Image
                      src={article.coverImage}
                      alt={article.coverAlt}
                      fill
                      sizes="(max-width: 768px) 92vw, 31vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-primary/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-light backdrop-blur-xs">
                      {article.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold text-on-surface-variant">
                      {article.dateLabel} · {article.readTime}
                    </p>
                    <h3 className="mt-2 font-headline text-xl font-bold leading-snug text-primary group-hover:text-sky-deep">
                      <Link href={`/news/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-on-surface-variant">
                      {article.excerpt}
                    </p>
                    <div className="mt-auto pt-5">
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
            ))}
          </div>
        </div>
      </section>

      {/* 8. Parent Testimonials */}
      <section className="section-pad bg-surface-low">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
              Voices of Our Families
            </p>
            <h2 className="mt-3 font-headline text-3xl font-bold text-primary sm:text-4xl">
              Trusted by Ikotun &amp;{" "}
              <span className="italic text-sky-deep">Lagos Parents</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <AnimatedSection key={item.id} delay={idx * 0.08}>
                <figure className="glass flex h-full flex-col justify-between rounded-3xl p-7 shadow-sm">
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
                        <span className="rounded-full bg-secondary-soft px-3 py-1 text-[11px] font-bold text-secondary">
                          {item.highlight}
                        </span>
                      ) : null}
                    </div>

                    <blockquote className="mt-5 text-sm leading-relaxed text-on-surface sm:text-[15px]">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <figcaption className="mt-6 flex items-center gap-3 border-t border-outline-variant/70 pt-4">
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

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-on-surface-variant">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-secondary" aria-hidden="true" />
              Safe Campus &amp; Supervised Boarding
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-4 w-4 text-primary" aria-hidden="true" />
              Sibling Discounts up to 10%
            </span>
          </div>
        </div>
      </section>

      {/* 9. Dark Arabesque Call-to-Action Band */}
      <CtaBand
        eyebrow={status.admissionsBadge}
        title="Give Your Child a Foundation of"
        titleAccent="Faith & Excellence"
        description="Schedule a campus visit at Governor Road, Ikotun or submit an online admissions inquiry today — our team responds within 24 hours, in shaa Allah."
        primaryAction={{ label: "Begin Admissions", href: "/admissions" }}
        secondaryAction={{ label: "Book a Campus Visit", href: "/contact" }}
      />
    </>
  );
}
