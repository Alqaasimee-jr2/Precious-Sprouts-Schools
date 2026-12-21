import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  Globe,
  Home,
  Laptop,
  Leaf,
  Sparkles,
  Trophy,
} from "lucide-react";

import {
  ACADEMIC_WINGS,
  BOARDING_FEATURES,
  SPECIAL_FOCUS_AREAS,
} from "@/data/academics";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import PathwayFinder from "@/components/academics/PathwayFinder";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import AnimatedSection from "@/components/ui/AnimatedSection";
import CtaBand from "@/components/ui/CtaBand";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Academics & Curriculum",
  description:
    "Explore Crèche, Nursery, Primary, Junior Secondary (JSS), and Senior Secondary (SSS) programmes at Precious Sprouts Schools in Ikotun, Lagos — blending WAEC/NECO mastery, STEM, and Islamic Studies.",
  alternates: {
    canonical: "/academics",
  },
  openGraph: {
    title: "Academics & Curriculum | Precious Sprouts Schools",
    description:
      "Crèche to SSS 3 integrated modern & Islamic curriculum with STEM labs, multilingual education, and structured JSS/SSS boarding.",
    url: `${SITE_URL}/academics`,
    images: [{ url: SITE_CONFIG.art.ogBanner, width: 1200, height: 630 }],
  },
};

const WING_CURVES = [
  "curve-organic-1",
  "curve-organic-2",
  "curve-organic-3",
  "curve-organic-4",
] as const;

function renderFocusIcon(icon: (typeof SPECIAL_FOCUS_AREAS)[number]["icon"]) {
  switch (icon) {
    case "laptop":
      return <Laptop className="h-5 w-5" aria-hidden="true" />;
    case "mosque":
      return <Sparkles className="h-5 w-5" aria-hidden="true" />;
    case "globe":
      return <Globe className="h-5 w-5" aria-hidden="true" />;
    case "flask":
      return <FlaskConical className="h-5 w-5" aria-hidden="true" />;
    case "trophy":
      return <Trophy className="h-5 w-5" aria-hidden="true" />;
    case "leaf":
      return <Leaf className="h-5 w-5" aria-hidden="true" />;
  }
}

export default function AcademicsPage() {
  const breadcrumbLd = buildBreadcrumbSchema(SITE_URL, [
    { name: "Home", path: "/" },
    { name: "Academics", path: "/academics" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />

      <PageHero
        eyebrow="Curriculum & Academic Wings"
        title="Integrated Excellence from"
        titleAccent="Crèche to SSS 3"
        subtitle="We unite the rigorous Nigerian national curriculum, hands-on STEM and ICT literacy, multilingual fluency, and deep Quranic & Islamic education across four tailored developmental wings."
        arabicWatermark={SITE_CONFIG.arabicTagline}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Academics" }]}
        image={{
          src: "/images/art/chibi-sss-robotics.webp",
          alt: "Precious Sprouts Senior Secondary student building a robotics prototype in the ICT lab",
          badge: "96% Exam Distinction",
          badgeSubtext: "WAEC · NECO · BECE · Quran Mastery",
          curve: 2,
          priority: true,
        }}
        actions={
          <>
            <a
              href="#pathway-finder"
              className="btn-asymmetric btn-press inline-flex items-center gap-2 bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-md hover:bg-primary-deep"
            >
              <span>Find Your Child&apos;s Wing</span>
              <ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
            </a>
            <Link
              href="/resources/prospectus"
              className="btn-press inline-flex items-center gap-2 rounded-full border border-primary/25 bg-surface-lowest px-6 py-3.5 text-sm font-bold text-primary hover:border-primary"
            >
              <span>Read School Prospectus</span>
            </Link>
          </>
        }
      />

      {/* Interactive Age / Level Pathway Finder */}
      <section id="pathway-finder" className="section-pad scroll-mt-24 bg-surface-low">
        <div className="mx-auto max-w-7xl">
          <AnimatedSection>
            <PathwayFinder />
          </AnimatedSection>
        </div>
      </section>

      {/* 4 Alternating Organic Pastel Academic Wing Sections */}
      <section className="section-pad bg-surface-lowest">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
              Explore Each Stage
            </p>
            <h2 className="mt-3 font-headline text-3xl font-bold text-primary sm:text-4xl">
              Tailored Pedagogy for{" "}
              <span className="italic text-sky-deep">Every Growing Mind</span>
            </h2>
          </div>

          <div className="mt-14 space-y-16">
            {ACADEMIC_WINGS.map((wing, idx) => {
              const reversed = idx % 2 === 1;
              const curveClass = WING_CURVES[idx % WING_CURVES.length];

              return (
                <AnimatedSection key={wing.id} id={wing.id} className="scroll-mt-28">
                  <article
                    className={`rounded-[2.5rem] border p-6 shadow-sm sm:p-10 lg:p-12 ${wing.themeBg} ${wing.themeBorder}`}
                  >
                    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                      {/* Visual Column: Bespoke Chibi + Real Campus Proof Thumbnail */}
                      <div
                        className={`relative lg:col-span-5 ${
                          reversed ? "lg:order-2" : "lg:order-1"
                        }`}
                      >
                        <div
                          className={`relative aspect-square w-full overflow-hidden ${curveClass} border-4 border-surface-lowest bg-surface-lowest shadow-xl`}
                        >
                          <Image
                            src={wing.chibiImage}
                            alt={wing.chibiAlt}
                            fill
                            sizes="(max-width: 1024px) 92vw, 38vw"
                            className="object-cover"
                          />
                        </div>

                        <div className="relative -mt-16 ml-auto mr-2 aspect-[4/3] w-44 overflow-hidden rounded-2xl border-4 border-surface-lowest bg-surface-lowest shadow-xl sm:mr-4 sm:w-52">
                          <Image
                            src={wing.campusPhoto}
                            alt={wing.campusPhotoAlt}
                            fill
                            sizes="210px"
                            className="object-cover"
                          />
                          <span className="absolute bottom-2 left-2 rounded-full bg-primary/85 px-2.5 py-0.5 text-[10px] font-bold text-gold-light backdrop-blur-xs">
                            Real Campus Photo
                          </span>
                        </div>
                      </div>

                      {/* Details Column */}
                      <div
                        className={`lg:col-span-7 ${
                          reversed ? "lg:order-1" : "lg:order-2"
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-primary px-3.5 py-1 text-xs font-bold text-gold-light">
                            {wing.ageRange}
                          </span>
                          {wing.boardingAvailable ? (
                            <span className="rounded-full bg-secondary px-3.5 py-1 text-xs font-bold text-white">
                              Day &amp; Boarding Available
                            </span>
                          ) : (
                            <span className="rounded-full border border-primary/20 bg-surface-lowest px-3.5 py-1 text-xs font-bold text-primary">
                              Day Programme
                            </span>
                          )}
                        </div>

                        <h3 className="mt-4 font-headline text-3xl font-bold text-primary sm:text-4xl">
                          {wing.name}
                        </h3>
                        <p className="mt-2 text-sm font-bold text-gold-text">
                          {wing.tagline}
                        </p>
                        <p className="mt-3 text-base leading-relaxed text-on-surface-variant">
                          {wing.summary}
                        </p>

                        {/* Subject Chips */}
                        <div className="mt-6">
                          <p className="text-xs font-bold uppercase tracking-wider text-primary">
                            Core Subjects &amp; Focus Areas
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {wing.subjects.map((subject) => (
                              <span
                                key={subject}
                                className="rounded-full border border-outline-variant bg-surface-lowest px-3.5 py-1.5 text-xs font-semibold text-on-surface"
                              >
                                {subject}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Highlights Grid */}
                        <div className="mt-6 grid gap-3 sm:grid-cols-2">
                          {wing.highlights.map((item) => (
                            <div
                              key={item.title}
                              className="flex items-start gap-2.5 rounded-2xl bg-surface-lowest/90 p-3.5"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-secondary"
                                aria-hidden="true"
                              />
                              <div>
                                <p className="text-sm font-bold text-primary">
                                  {item.title}
                                </p>
                                <p className="mt-0.5 text-xs leading-relaxed text-on-surface-variant">
                                  {item.detail}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="mt-7 flex flex-wrap items-center gap-3">
                          <Link
                            href={`/admissions?level=${wing.admissionOptionValue}#inquiry-form`}
                            className="btn-asymmetric btn-press inline-flex items-center gap-2 bg-primary px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-primary-deep"
                          >
                            <span>Apply for {wing.shortName}</span>
                            <ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
                          </Link>
                          {wing.boardingAvailable ? (
                            <Link
                              href={`/admissions?level=${wing.id}-boarding#inquiry-form`}
                              className="btn-press inline-flex items-center gap-2 rounded-full border border-primary/25 bg-surface-lowest px-5 py-3 text-xs font-bold text-primary hover:border-primary"
                            >
                              <Home className="h-3.5 w-3.5 text-secondary" aria-hidden="true" />
                              <span>Apply for {wing.shortName} Boarding</span>
                            </Link>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </article>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Boarding Excellence Deep-Dive */}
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
                  src={SITE_CONFIG.art.chibiBoarding}
                  alt="Precious Sprouts secondary boarding student studying in a calm twilight room"
                  fill
                  sizes="(max-width: 1024px) 92vw, 40vw"
                  className="object-cover"
                />
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light">
                Residential Excellence (JSS 1 – SSS 3)
              </p>
              <h2 className="mt-3 font-headline text-3xl font-bold text-white sm:text-4xl">
                Boarding Built for{" "}
                <span className="italic text-gold-light">Focus, Safety &amp; Iman</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-sky-100/85">
                Our secondary boarding community pairs caring pastoral mentorship with
                structured academic discipline so parents enjoy complete peace of mind.
              </p>

              <ul className="mt-7 space-y-3">
                {BOARDING_FEATURES.map((feature) => (
                  <li
                    key={feature}
                    className="glass-navy flex items-start gap-3 rounded-2xl px-4 py-3 text-sm text-sky-50"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-light"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href="/student-life#boarding"
                  className="btn-asymmetric btn-press inline-flex items-center gap-2 bg-gold px-6 py-3.5 text-sm font-bold text-primary-deep hover:bg-gold-light"
                >
                  <span>View Daily Boarding Schedule</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/admissions?level=jss-boarding#inquiry-form"
                  className="btn-press inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20"
                >
                  <span>Reserve a Boarding Place</span>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* 6 Special Focus Areas */}
      <section className="section-pad bg-surface">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
              Beyond Textbooks
            </p>
            <h2 className="mt-3 font-headline text-3xl font-bold text-primary sm:text-4xl">
              Six Signature Pillars of{" "}
              <span className="italic text-sky-deep">Holistic Learning</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SPECIAL_FOCUS_AREAS.map((area, idx) => (
              <AnimatedSection key={area.id} delay={idx * 0.06}>
                <div className="h-full rounded-3xl border border-outline-variant bg-surface-lowest p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-md">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-fixed text-primary">
                    {renderFocusIcon(area.icon)}
                  </div>
                  <h3 className="mt-4 font-headline text-xl font-bold text-primary">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                    {area.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Admissions Open"
        title="Ready to Enrol Your Child at"
        titleAccent="Precious Sprouts?"
        description="Start your online inquiry or explore our printable Prospectus and Uniform Policy to prepare for the new term."
        primaryAction={{ label: "Apply Online Now", href: "/admissions" }}
        secondaryAction={{ label: "View School Calendar", href: "/calendar" }}
      />
    </>
  );
}
