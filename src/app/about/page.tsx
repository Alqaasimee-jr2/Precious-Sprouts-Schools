import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  Eye,
  Quote,
  Scale,
  ShieldCheck,
  Sprout,
  Target,
  Users,
} from "lucide-react";

import {
  HEAD_OF_SCHOOL_MESSAGE,
  LEADERSHIP_TEAM,
  STAFF_GROUP_BANNER,
} from "@/data/faculty";
import {
  CORE_VALUES,
  HERITAGE_PILLARS,
  SITE_CONFIG,
  SITE_URL,
  STORY_PARAGRAPHS,
  VISION_MISSION,
} from "@/data/site";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import AnimatedSection from "@/components/ui/AnimatedSection";
import CtaBand from "@/components/ui/CtaBand";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the 15+ year heritage, Vision, Mission, Islamic Core Values (Inzibat, Itqan, Akhlaq, Aman), and visionary leadership of Precious Sprouts Schools in Ikotun, Lagos.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Precious Sprouts Schools | Ikotun, Lagos",
    description:
      "Over 15 years of nurturing confident, God-fearing young leaders from Crèche to Senior Secondary in Ikotun, Lagos.",
    url: `${SITE_URL}/about`,
    images: [{ url: SITE_CONFIG.art.ogBanner, width: 1200, height: 630 }],
  },
};

function renderValueIcon(icon: (typeof CORE_VALUES)[number]["icon"]) {
  switch (icon) {
    case "scale":
      return <Scale className="h-5 w-5" aria-hidden="true" />;
    case "book":
      return <BookOpen className="h-5 w-5" aria-hidden="true" />;
    case "sprout":
      return <Sprout className="h-5 w-5" aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className="h-5 w-5" aria-hidden="true" />;
  }
}

export default function AboutPage() {
  const breadcrumbLd = buildBreadcrumbSchema(SITE_URL, [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />

      <PageHero
        eyebrow="Our Story & Heritage"
        title="Rooted in Faith,"
        titleAccent="Built for Leadership"
        subtitle="For over 15 years in Ikotun, Lagos, Precious Sprouts Schools has nurtured whole children — combining academic mastery, Islamic Tarbiyah, and proud Nigerian heritage."
        arabicWatermark={SITE_CONFIG.arabicMotto}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        image={{
          src: "/images/campus/upper-primary.webp",
          alt: "Precious Sprouts Schools students smiling in their classroom at Governor Road, Ikotun, Lagos",
          badge: "15+ Years in Ikotun",
          badgeSubtext: SITE_CONFIG.address.short,
          curve: 1,
          priority: true,
        }}
        actions={
          <>
            <Link
              href="/admissions"
              className="btn-asymmetric btn-press inline-flex items-center gap-2 bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-md hover:bg-primary-deep"
            >
              <span>Join Our School Family</span>
              <ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
            </Link>
            <Link
              href="/faculty"
              className="btn-press inline-flex items-center gap-2 rounded-full border border-primary/25 bg-surface-lowest px-6 py-3.5 text-sm font-bold text-primary hover:border-primary"
            >
              <span>Meet All Educators</span>
            </Link>
          </>
        }
      />

      {/* Our Story & Authentic Campus Proof */}
      <section className="section-pad overflow-x-clip bg-surface-lowest">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <AnimatedSection direction="left" className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
                Who We Are
              </p>
              <h2 className="mt-2.5 font-headline text-2xl font-bold leading-tight text-primary sm:mt-3 sm:text-4xl">
                From a Humble Nursery to a{" "}
                <span className="italic text-sky-deep">Thriving Learning Sanctuary</span>
              </h2>

              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-on-surface-variant sm:mt-6 sm:text-base">
                {STORY_PARAGRAPHS.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border-l-4 border-gold bg-surface-low px-5 py-4 sm:mt-7">
                <p className="font-headline text-base italic text-primary">
                  &ldquo;{SITE_CONFIG.philosophyQuote}&rdquo;
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gold-text">
                  {SITE_CONFIG.motto} · {SITE_CONFIG.arabicMotto}
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" className="lg:col-span-6">
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <div className="curve-organic-2 relative aspect-[4/3] overflow-hidden border-4 border-surface-low bg-surface-high shadow-lg sm:aspect-[4/5]">
                  <Image
                    src="/images/campus/lower-primary.webp"
                    alt="Precious Sprouts Schools students actively learning inside a bright sky-blue classroom"
                    fill
                    sizes="(max-width: 640px) 92vw, 24vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex flex-col gap-4 sm:gap-5 sm:pt-8">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-4 border-surface-low bg-surface-high shadow-lg sm:rounded-3xl">
                    <Image
                      src="/images/campus/sanitation-day.webp"
                      alt="Students working together on campus stewardship and sanitation day"
                      fill
                      sizes="(max-width: 640px) 92vw, 24vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="rounded-2xl bg-primary p-5 text-white shadow-md sm:rounded-3xl sm:p-6">
                    <Award className="h-6 w-6 text-gold-light" aria-hidden="true" />
                    <p className="mt-3 font-headline text-lg font-bold sm:text-xl">
                      {SITE_CONFIG.establishedNote}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-sky-100/85">
                      Serving Crèche, Nursery, Primary, Junior Secondary &amp; Senior
                      Secondary families across Ikotun, Alimosho, and Greater Lagos.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission & Vision Organic Sculptural Cards */}
      <section className="section-pad overflow-x-clip bg-surface-low">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
              Guiding Purpose
            </p>
            <h2 className="mt-2.5 font-headline text-2xl font-bold text-primary sm:mt-3 sm:text-4xl">
              Our Vision &amp; <span className="italic text-sky-deep">Sacred Mission</span>
            </h2>
          </div>

          <div className="mt-9 grid gap-6 sm:mt-12 lg:grid-cols-2 lg:gap-8">
            <AnimatedSection direction="left">
              <div className="curve-organic-2 h-full border border-primary-fixed-dim bg-surface-lowest p-6 shadow-sm sm:p-10">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-fixed text-primary sm:h-12 sm:w-12">
                  <Eye className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-headline text-2xl font-bold text-primary sm:mt-5 sm:text-3xl">
                  {VISION_MISSION.vision.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-on-surface-variant sm:mt-4 sm:text-base">
                  {VISION_MISSION.vision.body}
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="curve-organic-3 relative h-full overflow-hidden bg-primary-deep p-6 text-white shadow-xl sm:p-10">
                <Image
                  src={SITE_CONFIG.art.arabesque}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 92vw, 48vw"
                  className="pointer-events-none object-cover opacity-10"
                />
                <div className="relative z-10">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/20 text-gold-light sm:h-12 sm:w-12">
                    <Target className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-headline text-2xl font-bold text-white sm:mt-5 sm:text-3xl">
                    {VISION_MISSION.mission.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-sky-100/90 sm:mt-4 sm:text-base">
                    {VISION_MISSION.mission.body}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Core Values Hover-Invert Cards + Heritage Strip */}
      <section className="section-pad bg-surface-lowest">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
              Islamic Moral Compass
            </p>
            <h2 className="mt-2.5 font-headline text-2xl font-bold text-primary sm:mt-3 sm:text-4xl">
              Four Core Values That{" "}
              <span className="italic text-sky-deep">Shape Every Sprout</span>
            </h2>
          </div>

          <div className="mt-9 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {CORE_VALUES.map((val, idx) => (
              <AnimatedSection key={val.id} delay={idx * 0.07}>
                <div className="group h-full rounded-2xl border border-outline-variant bg-surface p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary hover:bg-primary hover:text-white hover:shadow-xl sm:rounded-3xl sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-fixed text-primary transition-colors group-hover:bg-gold group-hover:text-primary-deep sm:h-11 sm:w-11 sm:rounded-2xl">
                      {renderValueIcon(val.icon)}
                    </div>
                    <span
                      dir="rtl"
                      lang="ar"
                      className="font-arabic text-2xl font-bold text-gold-text transition-colors group-hover:text-gold-light"
                    >
                      {val.arabicScript}
                    </span>
                  </div>
                  <h3 className="mt-4 font-headline text-xl font-bold text-primary transition-colors group-hover:text-white sm:mt-5">
                    {val.title}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-widest text-sky-deep transition-colors group-hover:text-gold-light">
                    {val.arabicTerm}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-on-surface-variant transition-colors group-hover:text-sky-100/90 sm:mt-3">
                    {val.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* 4 Heritage Pillars Strip */}
          <div className="mt-9 rounded-2xl border border-outline-variant bg-surface-low p-5 sm:mt-12 sm:rounded-3xl sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
              {HERITAGE_PILLARS.map((pillar) => (
                <div key={pillar.id} className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-gold-light">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-headline text-base font-bold text-primary">
                      {pillar.title}{" "}
                      <span className="text-xs font-semibold text-gold-text">
                        ({pillar.arabicTerm})
                      </span>
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-on-surface-variant">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Head of School Full Welcome Letter & Team Photo */}
      <section className="section-pad relative overflow-hidden bg-primary-deep text-white">
        <Image
          src={SITE_CONFIG.art.arabesque}
          alt=""
          fill
          sizes="100vw"
          className="pointer-events-none object-cover opacity-[0.06]"
        />
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <AnimatedSection direction="left" className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light">
                From the Desk of the Proprietress
              </p>
              <h2 className="mt-2.5 font-headline text-2xl font-bold text-white sm:mt-3 sm:text-4xl">
                A Personal Welcome to Every Parent
              </h2>

              <blockquote className="glass-navy mt-5 rounded-2xl p-5 sm:mt-6 sm:rounded-3xl sm:p-8">
                <Quote className="h-7 w-7 text-gold-light sm:h-8 sm:w-8" aria-hidden="true" />
                <p className="mt-3 text-[15px] leading-relaxed text-white/95 sm:mt-4 sm:text-lg">
                  &ldquo;{HEAD_OF_SCHOOL_MESSAGE.quoteFull}&rdquo;
                </p>
                <footer className="mt-5 border-t border-white/15 pt-4 sm:mt-6">
                  <p className="font-headline text-base font-bold text-gold-light sm:text-lg">
                    {HEAD_OF_SCHOOL_MESSAGE.author}
                  </p>
                  <p className="text-xs text-sky-100/80 sm:text-sm">
                    {HEAD_OF_SCHOOL_MESSAGE.title} · {SITE_CONFIG.name}
                  </p>
                </footer>
              </blockquote>
            </AnimatedSection>

            <AnimatedSection direction="right" className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border-4 border-gold/35 bg-primary shadow-2xl sm:rounded-[2rem]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={STAFF_GROUP_BANNER.image}
                    alt={STAFF_GROUP_BANNER.alt}
                    fill
                    sizes="(max-width: 1024px) 92vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-5">
                  <p className="font-headline text-base font-bold text-gold-light">
                    {STAFF_GROUP_BANNER.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-sky-100/85">
                    {STAFF_GROUP_BANNER.subtitle}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Leadership Preview */}
      <section className="section-pad bg-surface">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
                School Leadership
              </p>
              <h2 className="mt-2 font-headline text-2xl font-bold text-primary sm:text-4xl">
                Stewards of Academic &amp;{" "}
                <span className="italic text-sky-deep">Spiritual Excellence</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/faculty"
                className="btn-press inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-primary-deep"
              >
                <Users className="h-4 w-4 text-gold-light" aria-hidden="true" />
                <span>All 14 Educators</span>
              </Link>
              <Link
                href="/careers"
                className="btn-press inline-flex items-center gap-2 rounded-full border border-primary/25 bg-surface-lowest px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-primary hover:border-primary"
              >
                <span>Join Our Team</span>
              </Link>
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {LEADERSHIP_TEAM.map((leader, idx) => (
              <AnimatedSection key={leader.id} delay={idx * 0.06}>
                <article className="flex h-full flex-col rounded-2xl border border-outline-variant bg-surface-lowest p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:rounded-3xl sm:p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary font-headline text-base font-bold text-gold-light shadow-xs sm:h-14 sm:w-14 sm:text-lg">
                      {leader.initials}
                    </div>
                    <div>
                      <span className="inline-block rounded-full bg-primary-fixed px-2.5 py-0.5 text-[11px] font-bold text-primary">
                        {leader.department}
                      </span>
                      <h3 className="mt-1 font-headline text-lg font-bold text-primary">
                        {leader.name}
                      </h3>
                      <p className="text-xs font-semibold text-gold-text">
                        {leader.role}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-on-surface-variant">
                    {leader.bio}
                  </p>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Experience Precious Sprouts"
        title="Come See Our Ikotun Campus"
        titleAccent="In Person"
        description="Meet our educators, tour our classrooms, ICT lab, and campus mosque, and explore the right wing for your child."
        primaryAction={{ label: "Apply for Admission", href: "/admissions" }}
        secondaryAction={{ label: "Schedule a Campus Tour", href: "/contact" }}
      />
    </>
  );
}
