import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Clock,
  Code2,
  FlaskConical,
  Images,
  Leaf,
  Newspaper,
  Palette,
  Scissors,
  Shield,
  Theater,
  Trophy,
  Utensils,
} from "lucide-react";

import { GALLERY_PHOTOS } from "@/data/gallery";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import {
  BOARDING_DAILY_SCHEDULE,
  CAMPUS_MOSAIC_ITEMS,
  SCHOOL_HOUSES,
  SCHOOL_TRADITIONS,
  STUDENT_CLUBS,
} from "@/data/student-life";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import AnimatedSection from "@/components/ui/AnimatedSection";
import CtaBand from "@/components/ui/CtaBand";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Student Life & Boarding",
  description:
    "Discover 20+ clubs, our 4 School Houses (Abu Bakr, Umar, Uthman & Ali), Taekwondo, Catering, Tailoring, Annual RER, and 24/7 supervised boarding life at Precious Sprouts Schools.",
  alternates: {
    canonical: "/student-life",
  },
  openGraph: {
    title: "Student Life & Boarding | Precious Sprouts Schools",
    description:
      "20+ clubs and co-curriculars, 4 School Houses (Abu Bakr, Umar, Uthman & Ali), vocational life skills, Annual RER, and structured Islamic boarding life in Ikotun, Lagos.",
    url: `${SITE_URL}/student-life`,
    images: [{ url: SITE_CONFIG.art.ogBanner, width: 1200, height: 630 }],
  },
};

function renderClubIcon(icon: (typeof STUDENT_CLUBS)[number]["icon"]) {
  switch (icon) {
    case "trophy":
      return <Trophy className="h-5 w-5" aria-hidden="true" />;
    case "shield":
      return <Shield className="h-5 w-5" aria-hidden="true" />;
    case "theater":
      return <Theater className="h-5 w-5" aria-hidden="true" />;
    case "newspaper":
      return <Newspaper className="h-5 w-5" aria-hidden="true" />;
    case "flask":
      return <FlaskConical className="h-5 w-5" aria-hidden="true" />;
    case "code":
      return <Code2 className="h-5 w-5" aria-hidden="true" />;
    case "book-open":
      return <BookOpen className="h-5 w-5" aria-hidden="true" />;
    case "palette":
      return <Palette className="h-5 w-5" aria-hidden="true" />;
    case "leaf":
      return <Leaf className="h-5 w-5" aria-hidden="true" />;
    case "utensils":
      return <Utensils className="h-5 w-5" aria-hidden="true" />;
    case "scissors":
      return <Scissors className="h-5 w-5" aria-hidden="true" />;
  }
}

function getScheduleBadgeClasses(
  category: (typeof BOARDING_DAILY_SCHEDULE)[number]["category"]
) {
  switch (category) {
    case "spiritual":
      return "bg-gold/20 text-gold-light border-gold/40";
    case "academic":
      return "bg-sky/20 text-sky border-sky/40";
    case "wellness":
      return "bg-primary-fixed/15 text-sky border-sky/35";
    case "recreation":
      return "bg-white/15 text-white border-white/30";
  }
}

export default function StudentLifePage() {
  const breadcrumbLd = buildBreadcrumbSchema(SITE_URL, [
    { name: "Home", path: "/" },
    { name: "Student Life", path: "/student-life" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />

      <PageHero
        eyebrow="Campus Spirit & Boarding"
        title="Where Joy, Discipline &"
        titleAccent="Talent Flourish"
        subtitle="Life at Precious Sprouts extends far beyond the classroom — uniting sports, Taekwondo, coding, vocational mastery, Quran circles, Annual RER, and unforgettable Nigerian heritage excursions."
        arabicWatermark="الأخلاق والهمة"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Student Life" }]}
        image={{
          src: SITE_CONFIG.art.chibiSports,
          alt: "Precious Sprouts student in modest sky-blue and gold sports kit on the campus pitch",
          badge: "4 Houses · 20+ Clubs",
          badgeSubtext: "Sports · STEM · Quran · Vocational Skills",
          curve: 3,
          priority: true,
        }}
        actions={
          <>
            <a
              href="#boarding"
              className="btn-asymmetric btn-press inline-flex items-center gap-2 bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-md hover:bg-primary-deep"
            >
              <span>Explore Boarding Schedule</span>
              <ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
            </a>
            <Link
              href="/gallery"
              className="btn-press inline-flex items-center gap-2 rounded-full border border-primary/25 bg-surface-lowest px-6 py-3.5 text-sm font-bold text-primary hover:border-primary"
            >
              <Images className="h-4 w-4 text-sky-deep" aria-hidden="true" />
              <span>View {GALLERY_PHOTOS.length} Campus Photos</span>
            </Link>
          </>
        }
      />

      {/* Campus Life Authentic Visual Mosaic */}
      <section className="section-pad bg-surface-lowest">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
                Real Moments on Campus
              </p>
              <h2 className="mt-2 font-headline text-2xl font-bold text-primary sm:text-4xl">
                A Vibrant Community in{" "}
                <span className="italic text-sky-deep">Action Every Day</span>
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-sky-deep"
            >
              <span>Open Full Photo Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <AnimatedSection className="mt-8 sm:mt-10">
            <div className="grid auto-rows-[200px] gap-3.5 sm:auto-rows-[220px] sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {CAMPUS_MOSAIC_ITEMS.map((item) => {
                const spanClasses =
                  item.span === "tall"
                    ? "sm:row-span-2"
                    : item.span === "wide"
                      ? "sm:col-span-2 lg:col-span-2"
                      : "";

                return (
                  <Link
                    key={item.id}
                    href="/gallery"
                    className={`group relative overflow-hidden rounded-2xl bg-surface-low shadow-sm sm:rounded-3xl ${spanClasses}`}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 94vw, (max-width: 1024px) 48vw, 33vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/85 via-primary-deep/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white sm:p-5">
                      <span className="inline-block rounded-full bg-gold px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-deep">
                        {item.label}
                      </span>
                      <p className="mt-1.5 font-headline text-base font-bold sm:text-lg">
                        {item.title}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 4 Inter-House Sports Houses (Abu Bakr, Umar, Uthman & Ali) */}
      <section id="houses" className="section-pad scroll-mt-24 bg-surface-low">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
              Brotherhood &amp; Noble Leadership
            </p>
            <h2 className="mt-2.5 font-headline text-2xl font-bold text-primary sm:mt-3 sm:text-4xl">
              Our Four Proud{" "}
              <span className="italic text-sky-deep">School Houses</span>
            </h2>
            <p className="mt-2.5 text-sm text-on-surface-variant sm:mt-3 sm:text-base">
              Named after the four Rightly Guided Caliphs — Abu Bakr (Red), Umar (Blue),
              Uthman (Yellow), and Ali (Green) — our house system builds teamwork,
              leadership, and healthy sportsmanship across every term.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {SCHOOL_HOUSES.map((house, idx) => (
              <AnimatedSection key={house.id} delay={idx * 0.07}>
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-outline-variant bg-surface-lowest shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:rounded-[2rem]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={house.image}
                      alt={house.alt}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
                      className="object-cover object-top"
                    />
                    <span className="absolute right-3 top-3 rounded-full bg-surface-lowest/95 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-primary shadow-xs">
                      {house.colorName} House
                    </span>
                  </div>
                  <div className="bg-primary-deep px-5 py-3.5 text-white">
                    <h3 className="font-headline text-lg font-bold">{house.name}</h3>
                    <p className="mt-0.5 text-xs font-medium text-gold-light">
                      {house.motto}
                    </p>
                  </div>
                  <p className="p-5 text-sm leading-relaxed text-on-surface-variant">
                    {house.description}
                  </p>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* 11 Student Clubs & Vocational Life Skills */}
      <section className="section-pad bg-surface-lowest">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
              Co-Curricular Enrichment
            </p>
            <h2 className="mt-2.5 font-headline text-2xl font-bold text-primary sm:mt-3 sm:text-4xl">
              Clubs, Sports &amp;{" "}
              <span className="italic text-sky-deep">Practical Life Skills</span>
            </h2>
            <p className="mt-2.5 text-sm text-on-surface-variant sm:mt-3 sm:text-base">
              Alongside academics, students discover lifelong passions — from Coding,
              Science, and Quran Halaqah to Taekwondo, Catering, and Tailoring.
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {STUDENT_CLUBS.map((club, idx) => (
              <AnimatedSection key={club.id} delay={(idx % 3) * 0.05}>
                <div className="flex h-full flex-col rounded-2xl border border-outline-variant bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:bg-surface-lowest hover:shadow-md sm:rounded-3xl sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-fixed text-primary sm:h-11 sm:w-11 sm:rounded-2xl">
                      {renderClubIcon(club.icon)}
                    </div>
                    <span className="rounded-full border border-outline-variant bg-surface-lowest px-2.5 py-1 text-[10.5px] font-bold text-gold-text sm:px-3 sm:text-[11px]">
                      {club.category}
                    </span>
                  </div>
                  <h3 className="mt-3.5 font-headline text-lg font-bold text-primary sm:mt-4">
                    {club.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-on-surface-variant sm:mt-2">
                    {club.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Chronological Boarding Daily Schedule (5:00 AM Fajr → 9:00 PM Isha) */}
      <section
        id="boarding"
        className="section-pad relative scroll-mt-24 overflow-hidden bg-primary-deep text-white"
      >
        <Image
          src={SITE_CONFIG.art.arabesque}
          alt=""
          fill
          sizes="100vw"
          className="pointer-events-none object-cover opacity-[0.06]"
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light">
                  Day in the Life of a Boarder
                </p>
                <h2 className="mt-2.5 font-headline text-2xl font-bold leading-tight text-white sm:mt-3 sm:text-4xl">
                  From Fajr to Isha:{" "}
                  <span className="italic text-gold-light">Balanced Rhythm</span>
                </h2>
                <p className="mt-3.5 text-sm leading-relaxed text-sky-100/85 sm:mt-4 sm:text-base">
                  Every hour of our 24/7 supervised JSS &amp; SSS boarding routine balances
                  all five daily prayers, wholesome halal meals, focused academics,
                  co-curricular play, and peaceful rest.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3.5 sm:mt-8 sm:gap-4">
                  <div className="curve-organic-1 relative aspect-square overflow-hidden border-2 border-gold/40 bg-primary shadow-xl">
                    <Image
                      src={SITE_CONFIG.art.chibiBoarding}
                      alt="Secondary boarding student studying at twilight desk"
                      fill
                      sizes="(max-width: 1024px) 45vw, 18vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="curve-organic-2 relative aspect-square overflow-hidden border-2 border-gold/40 bg-primary shadow-xl">
                    <Image
                      src={SITE_CONFIG.art.chibiQuran}
                      alt="Students reciting Quran together in a sunlit mosque courtyard"
                      fill
                      sizes="(max-width: 1024px) 45vw, 18vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="mt-6 sm:mt-7">
                  <Link
                    href="/admissions?level=jss-boarding#inquiry-form"
                    className="btn-asymmetric btn-press inline-flex w-full items-center justify-center gap-2 bg-gold px-6 py-3.5 text-sm font-bold text-primary-deep hover:bg-gold-light sm:w-auto"
                  >
                    <span>Apply for Secondary Boarding</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ol className="relative space-y-3.5 border-l-2 border-gold/35 pl-5 sm:space-y-4 sm:pl-8">
                {BOARDING_DAILY_SCHEDULE.map((slot) => (
                  <li key={`${slot.time}-${slot.title}`} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29px] top-5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-gold bg-primary-deep sm:-left-[41px]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-light" />
                    </span>

                    <div className="glass-navy rounded-2xl p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-headline text-xs font-bold text-gold-light sm:text-sm">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {slot.time}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${getScheduleBadgeClasses(
                            slot.category
                          )}`}
                        >
                          {slot.category}
                        </span>
                      </div>
                      <h3 className="mt-2 font-headline text-base font-bold text-white sm:text-lg">
                        {slot.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-sky-100/80">
                        {slot.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Signature School Traditions */}
      <section className="section-pad bg-surface">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
              Cherished Annual Milestones
            </p>
            <h2 className="mt-2.5 font-headline text-2xl font-bold text-primary sm:mt-3 sm:text-4xl">
              Signature Precious Sprouts{" "}
              <span className="italic text-sky-deep">Traditions</span>
            </h2>
          </div>

          <div className="mt-9 grid gap-5 sm:mt-12 md:grid-cols-2 md:gap-7">
            {SCHOOL_TRADITIONS.map((tradition, idx) => (
              <AnimatedSection key={tradition.id} delay={idx * 0.07}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-outline-variant bg-surface-lowest shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:flex-row sm:rounded-[2rem]">
                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden sm:aspect-auto sm:w-52">
                    <Image
                      src={tradition.image}
                      alt={tradition.alt}
                      fill
                      sizes="(max-width: 640px) 92vw, 220px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-center p-5 sm:p-6">
                    <span className="inline-block w-fit rounded-full bg-primary-fixed px-3 py-1 text-[11px] font-bold text-primary">
                      {tradition.tag}
                    </span>
                    <h3 className="mt-3 font-headline text-lg font-bold text-primary sm:text-xl">
                      {tradition.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                      {tradition.description}
                    </p>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Join Student Life"
        title="Let Your Child Discover Their"
        titleAccent="God-Given Gifts"
        description="Explore our upcoming 2026/2027 academic events or apply for Day or Boarding admission at Precious Sprouts Schools today."
        primaryAction={{ label: "Apply for Admission", href: "/admissions" }}
        secondaryAction={{ label: "View Academic Calendar", href: "/calendar" }}
      />
    </>
  );
}
