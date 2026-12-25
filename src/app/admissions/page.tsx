import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  FileText,
  MessageCircle,
  Printer,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import AnimatedSection from "@/components/ui/AnimatedSection";
import FaqAccordion from "@/components/ui/FaqAccordion";
import CtaBand from "@/components/ui/CtaBand";
import JsonLd, { buildBreadcrumbSchema, buildFaqSchema } from "@/components/seo/JsonLd";
import AdmissionsPortal from "@/components/admissions/AdmissionsPortal";
import { SITE_CONFIG, SITE_URL, buildWhatsAppUrl } from "@/data/site";
import { getAcademicStatus } from "@/data/session";
import {
  ADMISSION_REQUIREMENTS,
  ADMISSION_STEPS,
  RESOURCE_PACK,
  TUITION_HIGHLIGHTS,
} from "@/data/resources";
import { FAQ_ITEMS } from "@/data/faq";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Enrol your child at Precious Sprouts Schools in Ikotun, Lagos. Explore our 5-step admission process, Crèche to SSS day and boarding options, tuition overview, and online enquiry form.",
  alternates: {
    canonical: `${SITE_URL}/admissions`,
  },
  openGraph: {
    title: "Admissions | Precious Sprouts Schools, Ikotun Lagos",
    description:
      "Apply online for Crèche, Nursery, Primary, JSS & SSS (Day and Boarding) at Precious Sprouts Schools.",
    url: `${SITE_URL}/admissions`,
    images: [{ url: `${SITE_URL}${SITE_CONFIG.art.ogBanner}`, width: 1200, height: 630 }],
  },
};

function AdmissionsFormFallback() {
  return (
    <div className="rounded-[1.75rem] border border-outline-variant bg-surface-lowest p-6 shadow-sm sm:rounded-[2rem] sm:p-8">
      <div className="h-6 w-48 animate-pulse rounded-full bg-surface-high" />
      <div className="mt-4 h-8 w-72 animate-pulse rounded-xl bg-surface-high" />
      <div className="mt-6 space-y-4">
        <div className="h-12 w-full animate-pulse rounded-2xl bg-surface-low" />
        <div className="h-12 w-full animate-pulse rounded-2xl bg-surface-low" />
        <div className="h-12 w-full animate-pulse rounded-2xl bg-surface-low" />
      </div>
    </div>
  );
}

export default function AdmissionsPage() {
  const academicStatus = getAcademicStatus();

  const breadcrumbSchema = buildBreadcrumbSchema(SITE_URL, [
    { name: "Home", path: "/" },
    { name: "Admissions", path: "/admissions" },
  ]);
  const faqSchema = buildFaqSchema(FAQ_ITEMS);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      <PageHero
        eyebrow={academicStatus.admissionsBadge}
        title="Begin Your Child's Journey at"
        titleAccent="Precious Sprouts."
        subtitle="Strong foundations at accessible fees — LEAMSP-accredited Crèche through Senior Secondary education uniting Islamic Tarbiyah, inclusive dyslexia-aware support, and safe Day & Boarding care."
        arabicWatermark="إنبات بكل رقي"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Admissions" },
        ]}
        image={{
          src: "/images/art/chibi-primary.webp",
          alt: "Precious Sprouts student holding a golden globe beside a wooden abacus",
          badge: `${academicStatus.session} Session Open`,
          badgeSubtext: "LEAMSP Member · Day & Boarding",
          curve: 2,
          priority: true,
        }}
        actions={
          <>
            <a
              href="#inquiry-form"
              className="btn-asymmetric btn-press inline-flex w-full items-center justify-center gap-2 bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-container sm:w-auto"
            >
              <span>Start Online Enquiry</span>
              <ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
            </a>
            <Link
              href="/contact?topic=tour"
              className="btn-press inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary/20 bg-surface-lowest px-6 py-3.5 text-sm font-semibold text-primary hover:border-primary/40 hover:bg-primary-fixed/40 sm:w-auto"
            >
              <CalendarCheck className="h-4 w-4 text-sky-deep" aria-hidden="true" />
              <span>Book a Morning Visit</span>
            </Link>
          </>
        }
      />

      {/* 5-Step Admissions Process */}
      <section className="section-pad bg-surface-lowest">
        <div className="mx-auto max-w-7xl">
          <AnimatedSection className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
              Simple · Clear · Welcoming
            </span>
            <h2 className="mt-2 font-headline text-2xl font-bold text-primary sm:text-4xl">
              Our 5-Step Admission Process
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-on-surface-variant sm:text-base">
              Joining the Precious Sprouts family is clear and supportive at every stage — guided
              personally by Mr. Daud, our Head of Admissions.
            </p>
          </AnimatedSection>

          <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-5">
            {ADMISSION_STEPS.map((item, idx) => (
              <AnimatedSection
                key={item.step}
                delay={idx * 0.06}
                className="group relative rounded-3xl border border-outline-variant bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-surface-lowest hover:shadow-lg hover:shadow-primary/5 sm:p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary font-headline text-base font-bold text-gold-light shadow-sm transition-colors group-hover:bg-gold group-hover:text-primary-deep sm:h-12 sm:w-12 sm:text-lg">
                  0{item.step}
                </div>
                <h3 className="mt-4 font-headline text-lg font-bold text-primary">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-on-surface-variant sm:text-sm">
                  {item.description}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Main Split: Online Admissions Portal + Informative Sidebar */}
      <section id="inquiry-form" className="section-pad scroll-mt-24 bg-surface-low">
        <div className="mx-auto grid max-w-7xl items-start gap-7 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-7">
            <Suspense fallback={<AdmissionsFormFallback />}>
              <AdmissionsPortal />
            </Suspense>
          </div>

          <aside className="min-w-0 space-y-5 lg:col-span-5">
            {/* Required Documents */}
            <AnimatedSection className="rounded-3xl border border-outline-variant bg-surface-lowest p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-fixed text-primary">
                  <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-headline text-lg font-bold text-primary">
                    Required Documents
                  </h3>
                  <p className="text-xs text-on-surface-variant">
                    Have these ready for campus onboarding
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {ADMISSION_REQUIREMENTS.map((req) => (
                  <span
                    key={req}
                    className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface px-3 py-1.5 text-xs font-semibold text-primary"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-sky-deep" aria-hidden="true" />
                    <span>{req}</span>
                  </span>
                ))}
              </div>
            </AnimatedSection>

            {/* Tuition & Sibling Discounts */}
            <AnimatedSection
              id="tuition-overview"
              delay={0.05}
              className="scroll-mt-28 rounded-3xl border border-gold/40 bg-surface-lowest p-5 shadow-sm sm:p-6"
            >
              <div id="tuition" className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FDF6E3] text-gold-text">
                  <Wallet className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-headline text-lg font-bold text-primary">
                    Tuition &amp; Sibling Discounts
                  </h3>
                  <p className="text-xs text-on-surface-variant">
                    Up to 10% sibling discount from 3rd child
                  </p>
                </div>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-on-surface-variant">
                {TUITION_HIGHLIGHTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact?topic=fees"
                className="btn-press mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary/20 bg-primary-fixed/50 px-5 py-3 text-sm font-bold text-primary hover:bg-primary hover:text-white"
              >
                <span>Request Current Fee Structure</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </AnimatedSection>

            {/* Secondary Online Placement Evaluation */}
            <AnimatedSection
              delay={0.1}
              className="rounded-3xl border border-primary/20 bg-primary-deep p-5 text-white shadow-md sm:p-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-light">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gold-light">
                    Already Spoken With Admissions?
                  </span>
                  <h3 className="font-headline text-lg font-bold text-white">
                    Online Placement Evaluation
                  </h3>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-sky-100/85 sm:text-sm">
                Candidates ready to submit their official pre-assessment evaluation record can
                complete our dedicated online evaluation form directly below.
              </p>
              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <a
                  href={SITE_CONFIG.contact.externalEvaluationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-asymmetric btn-press inline-flex items-center justify-center gap-2 bg-gold px-5 py-2.5 text-xs font-bold text-primary-deep hover:bg-gold-light sm:text-sm"
                >
                  <span>Open Evaluation Form</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={buildWhatsAppUrl(
                    "Assalamu Alaikum! I would like to book a campus tour at Precious Sprouts Schools."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/20 sm:text-sm"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
                  <span>WhatsApp Admissions</span>
                </a>
              </div>
            </AnimatedSection>

            {/* Working Printable Resources & Downloads */}
            <AnimatedSection
              delay={0.15}
              className="rounded-3xl border border-outline-variant bg-surface-lowest p-5 shadow-sm sm:p-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-fixed text-sky-deep">
                  <Printer className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-headline text-lg font-bold text-primary">
                    School Guides &amp; Printable Forms
                  </h3>
                  <p className="text-xs text-on-surface-variant">
                    View online or print / save as PDF anytime
                  </p>
                </div>
              </div>
              <div className="mt-4 space-y-2.5">
                {RESOURCE_PACK.map((item) => (
                  <Link
                    key={item.slug}
                    href={item.href}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-outline-variant bg-surface px-4 py-3 transition-all hover:border-primary/40 hover:bg-primary-fixed/40"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <FileText
                        className="h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <span className="block truncate text-sm font-bold text-primary">
                          {item.title}
                        </span>
                        <span className="block truncate text-xs text-on-surface-variant">
                          {item.subtitle}
                        </span>
                      </div>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </AnimatedSection>
          </aside>
        </div>
      </section>

      {/* Parent FAQs */}
      <section id="faq" className="section-pad scroll-mt-24 bg-surface-lowest">
        <div className="mx-auto max-w-4xl">
          <AnimatedSection className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
              Parent Answers
            </span>
            <h2 className="mt-2 font-headline text-2xl font-bold text-primary sm:text-4xl">
              Frequently Asked Admissions Questions
            </h2>
            <p className="mt-3 text-sm text-on-surface-variant sm:text-base">
              Everything Lagos families ask about levels, boarding care, tuition plans, Islamic
              curriculum, and uniforms.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.08} className="mt-8 sm:mt-10">
            <FaqAccordion items={FAQ_ITEMS} defaultOpenIndex={0} />
          </AnimatedSection>
        </div>
      </section>

      <CtaBand
        eyebrow="Come See a Precious Sprouts Morning"
        title="Experience Our Ikotun Campus"
        titleAccent="In Person."
        description="Meet Madam Gbadamosi-Falade, step into a live classroom, tour our mosque and labs, and ask us anything — no obligation."
        primaryAction={{ label: "Book a Morning Visit", href: "/contact?topic=tour" }}
        secondaryAction={{ label: "Explore Academic Wings", href: "/academics" }}
      />
    </>
  );
}
