import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, BookOpen, Heart, Users } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import AnimatedSection from "@/components/ui/AnimatedSection";
import CtaBand from "@/components/ui/CtaBand";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import CareersForm from "@/components/careers/CareersForm";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { CAREER_OPENINGS, CAREER_PERKS, type CareerPerk } from "@/data/faculty";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join the teaching and pastoral family at Precious Sprouts Schools in Ikotun, Lagos. Explore open roles in STEM, Early Years, Quran & Arabic, ICT/Coding, English, and Boarding.",
  alternates: {
    canonical: `${SITE_URL}/careers`,
  },
  openGraph: {
    title: "Careers at Precious Sprouts Schools | Teach With Purpose",
    description:
      "Shape confident, God-fearing young leaders in Ikotun, Lagos. Browse open educator roles and apply online.",
    url: `${SITE_URL}/careers`,
    images: [{ url: `${SITE_URL}${SITE_CONFIG.art.ogBanner}`, width: 1200, height: 630 }],
  },
};

function PerkIcon({ icon }: { icon: CareerPerk["icon"] }) {
  switch (icon) {
    case "heart":
      return <Heart className="h-5 w-5" aria-hidden="true" />;
    case "book-open":
      return <BookOpen className="h-5 w-5" aria-hidden="true" />;
    case "award":
      return <Award className="h-5 w-5" aria-hidden="true" />;
    case "users":
      return <Users className="h-5 w-5" aria-hidden="true" />;
  }
}

export default function CareersPage() {
  const breadcrumbSchema = buildBreadcrumbSchema(SITE_URL, [
    { name: "Home", path: "/" },
    { name: "Faculty & Staff", path: "/faculty" },
    { name: "Careers", path: "/careers" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <PageHero
        eyebrow="Teach With Purpose"
        title="Join the Precious Sprouts"
        titleAccent="Educator Family."
        subtitle="We seek compassionate, qualified, and faith-grounded teachers and boarding mentors who see every child as a sacred trust and a future leader."
        arabicWatermark="الرسالة"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Faculty", href: "/faculty" },
          { label: "Careers" },
        ]}
        image={{
          src: "/images/campus/teacher-and-student.webp",
          alt: "Precious Sprouts educator mentoring a student during an interactive phonics session",
          badge: "Ikotun, Lagos",
          badgeSubtext: "Full-time & Boarding roles",
          curve: 1,
          priority: true,
        }}
        actions={
          <>
            <a
              href="#open-positions"
              className="btn-asymmetric btn-press inline-flex items-center gap-2 bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-container"
            >
              <span>View Open Roles</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/faculty"
              className="btn-press inline-flex items-center gap-2 rounded-full border border-primary/20 bg-surface-lowest px-6 py-3.5 text-sm font-semibold text-primary hover:bg-primary-fixed/40"
            >
              <span>Meet Current Faculty</span>
            </Link>
          </>
        }
      />

      {/* Why Teach With Us */}
      <section className="section-pad bg-surface-lowest">
        <div className="mx-auto max-w-7xl">
          <AnimatedSection className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
              Why Precious Sprouts
            </span>
            <h2 className="mt-2 font-headline text-3xl font-bold text-primary sm:text-4xl">
              A Meaningful Place to Grow as an Educator
            </h2>
          </AnimatedSection>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CAREER_PERKS.map((perk, idx) => (
              <AnimatedSection
                key={perk.id}
                delay={idx * 0.06}
                className="rounded-3xl border border-outline-variant bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-surface-lowest hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-fixed text-primary">
                  <PerkIcon icon={perk.icon} />
                </div>
                <h3 className="mt-4 font-headline text-lg font-bold text-primary">
                  {perk.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                  {perk.description}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Open Roles + Application Form */}
      <section id="open-positions" className="section-pad scroll-mt-24 bg-surface-low">
        <div className="mx-auto max-w-7xl">
          <CareersForm openings={CAREER_OPENINGS} />
        </div>
      </section>

      <CtaBand
        eyebrow="Looking to Enroll a Child?"
        title="Explore Our"
        titleAccent="Admissions Portal."
        description="Parents seeking Crèche, Nursery, Primary, JSS, or SSS places for the 2026/2027 academic session can apply online in minutes."
        primaryAction={{ label: "Go to Admissions", href: "/admissions" }}
        secondaryAction={{ label: "Contact School Office", href: "/contact" }}
      />
    </>
  );
}
