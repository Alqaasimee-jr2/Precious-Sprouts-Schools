import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote, Users } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import AnimatedSection from "@/components/ui/AnimatedSection";
import CtaBand from "@/components/ui/CtaBand";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import FacultyDirectory from "@/components/faculty/FacultyDirectory";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import {
  ALL_STAFF,
  HEAD_OF_SCHOOL_MESSAGE,
  LEADERSHIP_TEAM,
  STAFF_GROUP_BANNER,
  TEACHING_STAFF,
} from "@/data/faculty";

export const metadata: Metadata = {
  title: "Faculty & Staff",
  description:
    "Meet Madam Gbadamosi-Falade, Mr. Bello, Mr. Abdul Lateef, Ustaz Habib, Mr. Daud, and the dedicated teaching faculty nurturing every child at Precious Sprouts Schools, Ikotun.",
  alternates: {
    canonical: `${SITE_URL}/faculty`,
  },
  openGraph: {
    title: "Faculty & Leadership | Precious Sprouts Schools",
    description:
      "The passionate educators and pastoral mentors guiding academic excellence and Islamic character at Precious Sprouts Schools.",
    url: `${SITE_URL}/faculty`,
    images: [{ url: `${SITE_URL}${SITE_CONFIG.art.ogBanner}`, width: 1200, height: 630 }],
  },
};

export default function FacultyPage() {
  const breadcrumbSchema = buildBreadcrumbSchema(SITE_URL, [
    { name: "Home", path: "/" },
    { name: "Faculty & Staff", path: "/faculty" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <PageHero
        eyebrow="The People Behind the Excellence"
        title="Meet Our Dedicated"
        titleAccent="Educators."
        subtitle="Every teacher at Precious Sprouts Schools is chosen for subject mastery, gentle mentorship, and deep alignment with our Islamic values — knowing every sprout by name."
        arabicWatermark="المعلمون"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Faculty & Staff" },
        ]}
        image={{
          src: STAFF_GROUP_BANNER.image,
          alt: STAFF_GROUP_BANNER.alt,
          badge: `${ALL_STAFF.length}+ Core Educators`,
          badgeSubtext: "Crèche to Senior Secondary",
          curve: 4,
          priority: true,
        }}
        actions={
          <>
            <Link
              href="/careers"
              className="btn-asymmetric btn-press inline-flex w-full items-center justify-center gap-2 bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-container sm:w-auto"
            >
              <Users className="h-4 w-4 text-gold-light" aria-hidden="true" />
              <span>Join Our Teaching Family</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact?topic=tour"
              className="btn-press inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary/20 bg-surface-lowest px-6 py-3.5 text-sm font-semibold text-primary hover:bg-primary-fixed/40 sm:w-auto"
            >
              <span>Meet Us in Person</span>
            </Link>
          </>
        }
      />

      {/* Featured Head of School Welcome Card */}
      <section className="section-pad bg-surface-lowest">
        <div className="mx-auto max-w-7xl">
          <AnimatedSection className="overflow-hidden rounded-[1.75rem] border border-outline-variant bg-surface shadow-xl shadow-primary/5 sm:rounded-[2.5rem]">
            <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
              <div className="relative aspect-[4/3] w-full overflow-hidden lg:col-span-5 lg:h-full lg:aspect-auto lg:min-h-[380px]">
                <Image
                  src="/images/campus/teacher-and-student.webp"
                  alt="Precious Sprouts educator guiding a young student through phonics on the classroom whiteboard"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top"
                />
                <div className="glass absolute bottom-3 left-3 right-3 rounded-2xl px-4 py-2.5 sm:bottom-4 sm:left-4 sm:right-auto sm:py-3">
                  <p className="font-headline text-sm font-bold text-primary">
                    Personal Mentorship
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    Guiding every learner with warmth &amp; purpose
                  </p>
                </div>
              </div>

              <div className="p-5 sm:p-10 lg:col-span-7 lg:p-12">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#FDF6E3] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-gold-text">
                  <Quote className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Message from the Head of School</span>
                </div>

                <blockquote className="mt-4 font-headline text-lg leading-relaxed text-primary sm:mt-5 sm:text-2xl">
                  &ldquo;{HEAD_OF_SCHOOL_MESSAGE.quoteFull}&rdquo;
                </blockquote>

                <div className="mt-6 flex items-center gap-3.5 border-t border-outline-variant pt-5">
                  <div
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary font-headline text-base font-bold text-gold-light"
                  >
                    GF
                  </div>
                  <div>
                    <p className="font-headline text-base font-bold text-primary sm:text-lg">
                      {HEAD_OF_SCHOOL_MESSAGE.author}
                    </p>
                    <p className="text-xs font-bold uppercase tracking-wider text-gold-text">
                      {HEAD_OF_SCHOOL_MESSAGE.title}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Leadership & Filterable Faculty Directory */}
      <section className="section-pad bg-surface-low">
        <div className="mx-auto max-w-7xl">
          <FacultyDirectory leadership={LEADERSHIP_TEAM} teachingStaff={TEACHING_STAFF} />
        </div>
      </section>

      {/* Full-Width Authentic Faculty Team Portrait */}
      <section className="section-pad bg-surface-lowest">
        <div className="mx-auto max-w-7xl">
          <AnimatedSection className="overflow-hidden rounded-[1.75rem] border border-outline-variant bg-primary-deep shadow-2xl shadow-primary/15 sm:rounded-[2.5rem]">
            <div className="relative aspect-[16/10] w-full sm:aspect-[21/10]">
              <Image
                src={STAFF_GROUP_BANNER.image}
                alt={STAFF_GROUP_BANNER.alt}
                fill
                sizes="(max-width: 1280px) 100vw, 1240px"
                className="object-cover object-top"
              />
            </div>
            <div className="border-t-4 border-gold px-5 py-6 text-center sm:px-10 sm:py-8">
              <h2 className="font-headline text-2xl font-bold text-gold-light sm:text-3xl">
                {STAFF_GROUP_BANNER.title}
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm text-sky-100/85 sm:text-base">
                {STAFF_GROUP_BANNER.subtitle}
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <CtaBand
        eyebrow="Careers at Precious Sprouts"
        title="Join Our Teaching"
        titleAccent="Family."
        description="We welcome passionate, qualified, and faith-grounded educators across Early Years, Primary, Secondary STEM, Arabic/Quran, and Boarding pastoral care."
        primaryAction={{ label: "Explore Open Positions", href: "/careers" }}
        secondaryAction={{ label: "Admissions Enquiries", href: "/admissions" }}
      />
    </>
  );
}
