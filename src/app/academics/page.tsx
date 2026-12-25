import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  Globe,
  HeartHandshake,
  Home,
  Laptop,
  Leaf,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";

import {
  ACADEMIC_WINGS,
  BOARDING_FEATURES,
  SPECIAL_FOCUS_AREAS,
  type WingId,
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
    "Explore LEAMSP-accredited Crèche, Nursery, Primary, Junior Secondary (JSS), and Senior Secondary (SSS) programmes at Precious Sprouts Schools in Ikotun, Lagos — featuring STEM, Islamic Studies, and inclusive dyslexia-aware support.",
  alternates: {
    canonical: "/academics",
  },
  openGraph: {
    title: "Academics & Curriculum | Precious Sprouts Schools",
    description:
      "Crèche to SSS 3 integrated modern & Islamic curriculum with STEM labs, inclusive dyslexia-aware learning support, multilingual education, and 24/7 supervised JSS/SSS boarding.",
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

const WING_SURFACE_CLASSES: Record<WingId, string> = {
  "creche-nursery": "bg-[#EEF7FF] border-[#C7E4FC]",
  primary: "bg-surface-lowest border-outline-variant",
  jss: "bg-[#E6F2FE] border-[#B6D8FA]",
  sss: "bg-[#FDF8EB] border-[#EBD59A]",
};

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
        subtitle="We unite the rigorous Nigerian national curriculum, hands-on STEM and ICT literacy, inclusive dyslexia-aware support, multilingual fluency, and deep Quranic & Islamic education across four tailored wings."
        arabicWatermark={SITE_CONFIG.arabicTagline}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Academics" }]}
        image={{
          src: "/images/art/chibi-sss-robotics.webp",
          alt: "Precious Sprouts Senior Secondary student building a robotics prototype in the ICT lab",
          badge: "LEAMSP Accredited Member",
          badgeSubtext: "Crèche to SSS · Inclusive Support",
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

      {/* Inclusive & Dyslexia-Aware Learning Support Spotlight */}
      <section className="bg-surface-lowest px-4 pt-12 sm:px-8 sm:pt-16 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <AnimatedSection>
            <div className="grid items-center gap-6 rounded-3xl border border-gold/40 bg-gradient-to-r from-primary-fixed/60 via-surface-lowest to-gold-soft/60 p-6 shadow-xs sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-surface-lowest px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-text shadow-xs">
                  <HeartHandshake className="h-3.5 w-3.5 text-sky-deep" aria-hidden="true" />
                  <span>Inclusive &amp; Dyslexia-Aware Learning Support</span>
                </div>
                <h2 className="mt-3 font-headline text-2xl font-bold text-primary sm:text-3xl">
                  Every Learner Seen, Supported &amp; Guided to Thrive
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-on-surface-variant sm:text-base">
                  No two children learn at the exact same pace. Led by PGDE-trained
                  educators and our school counsellor, we recognise diverse learning styles
                  early — offering structured phonics scaffolding, dyslexia-aware classroom
                  accommodations, and compassionate individual mentoring so every child builds
                  genuine confidence.
                </p>
              </div>
              <div className="flex flex-col gap-2.5 lg:col-span-4 lg:items-end">
                <Link
                  href="/admissions#inquiry-form"
                  className="btn-asymmetric btn-press inline-flex w-full items-center justify-center gap-2 bg-primary px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-primary-deep lg:w-auto"
                >
                  <span>Share Learning Needs Confidentially</span>
                  <ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
                </Link>
                <p className="text-xs text-on-surface-variant lg:text-right">
                  Optional learning-support field included on our admissions form.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 4 Alternating Disciplined 2-Blue + 1-Gold Academic Wing Sections */}
      <section className="section-pad bg-surface-lowest">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
              Explore Each Stage
            </p>
            <h2 className="mt-2.5 font-headline text-2xl font-bold text-primary sm:mt-3 sm:text-4xl">
              Tailored Pedagogy for{" "}
              <span className="italic text-sky-deep">Every Growing Mind</span>
            </h2>
          </div>

          <div className="mt-10 space-y-10 sm:mt-14 sm:space-y-16">
            {ACADEMIC_WINGS.map((wing, idx) => {
              const reversed = idx % 2 === 1;
              const curveClass = WING_CURVES[idx % WING_CURVES.length];
              const surfaceClasses = WING_SURFACE_CLASSES[wing.id];

              return (
                <AnimatedSection key={wing.id} id={wing.id} className="scroll-mt-28">
                  <article
                    className={`rounded-3xl border p-5 shadow-sm sm:rounded-[2.5rem] sm:p-10 lg:p-12 ${surfaceClasses}`}
                  >
                    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                      {/* Visual Column: Bespoke Chibi + Real Campus Proof Thumbnail */}
                      <div
                        className={`relative mx-auto w-full max-w-[320px] sm:max-w-[420px] lg:col-span-5 lg:max-w-none ${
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

                        <div className="relative -mt-12 ml-auto mr-1 aspect-[4/3] w-40 overflow-hidden rounded-2xl border-4 border-surface-lowest bg-surface-lowest shadow-xl sm:-mt-16 sm:mr-4 sm:w-52">
                          <Image
                            src={wing.campusPhoto}
                            alt={wing.campusPhotoAlt}
                            fill
                            sizes="210px"
                            className="object-cover object-top"
                          />
                          <span className="absolute bottom-2 left-2 rounded-full bg-primary/90 px-2.5 py-0.5 text-[10px] font-bold text-gold-light backdrop-blur-xs">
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
                          <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-gold-light sm:px-3.5">
                            {wing.ageRange}
                          </span>
                          {wing.boardingAvailable ? (
                            <span className="rounded-full bg-sky-deep px-3 py-1 text-xs font-bold text-white sm:px-3.5">
                              Day &amp; Boarding Available
                            </span>
                          ) : (
                            <span className="rounded-full border border-primary/20 bg-surface-lowest px-3 py-1 text-xs font-bold text-primary sm:px-3.5">
                              Day Programme
                            </span>
                          )}
                        </div>

                        <h3 className="mt-3.5 font-headline text-2xl font-bold text-primary sm:mt-4 sm:text-4xl">
                          {wing.name}
                        </h3>
                        <p className="mt-1.5 text-sm font-bold text-gold-text sm:mt-2">
                          {wing.tagline}
                        </p>
                        <p className="mt-3 text-[15px] leading-relaxed text-on-surface-variant sm:text-base">
                          {wing.summary}
                        </p>

                        {/* Subject Chips */}
                        <div className="mt-5 sm:mt-6">
                          <p className="text-xs font-bold uppercase tracking-wider text-primary">
                            Core Subjects &amp; Focus Areas
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-1.5 sm:gap-2">
                            {wing.subjects.map((subject) => (
                              <span
                                key={subject}
                                className="rounded-full border border-outline-variant bg-surface-lowest px-3 py-1 text-xs font-semibold text-on-surface sm:px-3.5 sm:py-1.5"
                              >
                                {subject}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Highlights Grid */}
                        <div className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-2">
                          {wing.highlights.map((item) => (
                            <div
                              key={item.title}
                              className="flex items-start gap-2.5 rounded-2xl bg-surface-lowest/95 p-3.5"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-sky-deep"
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

                        <div className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                          <Link
                            href={`/admissions?level=${wing.admissionOptionValue}#inquiry-form`}
                            className="btn-asymmetric btn-press inline-flex items-center justify-center gap-2 bg-primary px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-primary-deep"
                          >
                            <span>Apply for {wing.shortName}</span>
                            <ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
                          </Link>
                          {wing.boardingAvailable ? (
                            <Link
                              href={`/admissions?level=${wing.id}-boarding#inquiry-form`}
                              className="btn-press inline-flex items-center justify-center gap-2 rounded-full border border-primary/25 bg-surface-lowest px-5 py-3 text-xs font-bold text-primary hover:border-primary"
                            >
                              <Home className="h-3.5 w-3.5 text-sky-deep" aria-hidden="true" />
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
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <AnimatedSection
              direction="left"
              className="mx-auto w-full max-w-[300px] sm:max-w-[400px] lg:col-span-5 lg:max-w-none"
            >
              <div className="curve-organic-3 relative aspect-square w-full overflow-hidden border-4 border-gold/40 bg-primary shadow-2xl">
                <Image
                  src={SITE_CONFIG.art.chibiBoarding}
                  alt="Precious Sprouts secondary boarding student studying in a calm twilight room"
                  fill
                  sizes="(max-width: 1024px) 92vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-gold-light">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>24/7 Supervised Hostels &amp; Weekly Parent Updates</span>
              </div>
              <h2 className="mt-3 font-headline text-2xl font-bold text-white sm:text-4xl">
                Boarding Built for{" "}
                <span className="italic text-gold-light">Focus, Safety &amp; Imaan</span>
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-sky-100/85 sm:mt-4 sm:text-base">
                Our secondary boarding community (JSS 1 – SSS 3) pairs 24/7 house-parent
                supervision, structured academic prep, and weekly parent communication
                updates so families enjoy complete peace of mind.
              </p>

              <ul className="mt-6 space-y-2.5 sm:mt-7 sm:space-y-3">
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

              <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-4">
                <Link
                  href="/student-life#boarding"
                  className="btn-asymmetric btn-press inline-flex items-center justify-center gap-2 bg-gold px-6 py-3.5 text-sm font-bold text-primary-deep hover:bg-gold-light"
                >
                  <span>View Daily Boarding Schedule</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/admissions?level=jss-boarding#inquiry-form"
                  className="btn-press inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20"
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
            <h2 className="mt-2.5 font-headline text-2xl font-bold text-primary sm:mt-3 sm:text-4xl">
              Six Signature Pillars of{" "}
              <span className="italic text-sky-deep">Holistic Learning</span>
            </h2>
          </div>

          <div className="mt-9 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {SPECIAL_FOCUS_AREAS.map((area, idx) => (
              <AnimatedSection key={area.id} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-outline-variant bg-surface-lowest p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-md sm:rounded-3xl sm:p-7">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary-fixed text-primary sm:h-11 sm:w-11 sm:rounded-2xl">
                    {renderFocusIcon(area.icon)}
                  </div>
                  <h3 className="mt-3.5 font-headline text-lg font-bold text-primary sm:mt-4 sm:text-xl">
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
        description="Start your online enquiry or book a morning visit to experience our inclusive classrooms, ICT lab, and warm educators firsthand."
        primaryAction={{ label: "Apply Online Now", href: "/admissions" }}
        secondaryAction={{ label: "Book a Morning Visit", href: "/contact?topic=tour" }}
      />
    </>
  );
}
