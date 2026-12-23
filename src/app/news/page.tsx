import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, FileText } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import NewsExplorer from "@/components/news/NewsExplorer";
import { CURRENT_NOTICES, NEWS_ARTICLES } from "@/data/news";
import { ACADEMIC_SESSION, getAcademicStatus } from "@/data/session";
import { SITE_CONFIG, SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "News, Stories & School Notices",
  description:
    "Stay connected with Precious Sprouts Schools in Ikotun, Lagos — read about our 96% WAEC/NECO distinctions, Recognize, Encourage, Reward (RER) celebration, Ramadan Tarbiyah, excursions, Sports Fest, and 2026/2027 notices.",
  alternates: {
    canonical: `${SITE_URL}/news`,
  },
  openGraph: {
    title: "News, Stories & School Notices | Precious Sprouts Schools",
    description:
      "Campus achievements, Recognize, Encourage, Reward (RER) highlights, educational excursions, Islamic reflections, and official 2026/2027 parent notices.",
    url: `${SITE_URL}/news`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/campus/rer-performance.webp`,
        width: 1200,
        height: 900,
        alt: "Precious Sprouts Schools students performing on stage during Recognize, Encourage, Reward (RER)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "News, Stories & School Notices | Precious Sprouts Schools",
    description:
      "Latest stories, Recognize, Encourage, Reward (RER) moments, excursions, and 2026/2027 notices from Precious Sprouts Schools, Ikotun, Lagos.",
    images: [`${SITE_URL}/images/campus/rer-performance.webp`],
  },
};

export default function NewsPage() {
  const status = getAcademicStatus();

  const breadcrumbSchema = buildBreadcrumbSchema(SITE_URL, [
    { name: "Home", path: "/" },
    { name: "News & Stories", path: "/news" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <PageHero
        eyebrow={`Campus Chronicle · ${ACADEMIC_SESSION.label}`}
        title="News, Stories &"
        titleAccent="School Notices"
        subtitle="Celebrate our students' academic milestones, Recognize, Encourage, Reward (RER) showcases, Quranic programmes, Nigerian heritage excursions, Sports Fest highlights, and essential announcements for parents."
        arabicWatermark="أخبار المدرسة"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "News & Stories" },
        ]}
        image={{
          src: "/images/campus/rer-performance.webp",
          alt: "Precious Sprouts Schools students showcasing confidence and values on stage during Recognize, Encourage, Reward (RER)",
          badge: "Recognize, Encourage, Reward",
          badgeSubtext: "Celebrating excellence, faith & community",
          curve: 2,
          priority: true,
        }}
        actions={
          <>
            <Link
              href="/calendar"
              className="btn-asymmetric btn-press inline-flex w-full items-center justify-center gap-2 bg-primary px-6 py-3 text-sm font-bold text-on-primary shadow-md shadow-primary/20 hover:bg-primary-container sm:w-auto"
            >
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              <span>{ACADEMIC_SESSION.label} Calendar</span>
            </Link>
            <Link
              href="/resources/prospectus"
              className="btn-press inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary/25 bg-surface-lowest px-6 py-3 text-sm font-bold text-primary hover:border-primary hover:bg-primary-fixed/40 sm:w-auto"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Read Prospectus</span>
            </Link>
          </>
        }
      />

      <NewsExplorer articles={NEWS_ARTICLES} notices={CURRENT_NOTICES} />

      <CtaBand
        eyebrow={status.admissionsBadge}
        title="Ready to Write Your Child's"
        titleAccent="Next Chapter?"
        description={`${status.admissionsBadge} across Crèche, Nursery, Primary, JSS & SSS (Day and Boarding). ${status.nextMilestone}.`}
        primaryAction={{ label: "Apply for Admission", href: "/admissions" }}
        secondaryAction={{ label: "Explore Photo Gallery", href: "/gallery" }}
      />
    </>
  );
}
