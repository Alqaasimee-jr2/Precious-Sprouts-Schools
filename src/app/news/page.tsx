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
    "Stay connected with Precious Sprouts Schools in Ikotun, Lagos — read about our inclusive academic excellence, Annual Recognize, Encourage, Reward (RER) celebration, Ramadan Tarbiyah, Lagos Rail / Blue Line & Olumo Rock excursions, 4-House Sports Fest, and 2026/2027 notices.",
  alternates: {
    canonical: `${SITE_URL}/news`,
  },
  openGraph: {
    title: "News, Stories & School Notices | Precious Sprouts Schools",
    description:
      "Campus achievements, Annual Recognize, Encourage, Reward (RER) highlights, Lagos Rail / Blue Line & Olumo Rock excursions, Islamic reflections, and official 2026/2027 parent notices.",
    url: `${SITE_URL}/news`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/campus/rer-performance.webp`,
        width: 1200,
        height: 900,
        alt: "Precious Sprouts Schools students performing on stage during the Annual Recognize, Encourage, Reward (RER) celebration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "News, Stories & School Notices | Precious Sprouts Schools",
    description:
      "Latest stories, Annual Recognize, Encourage, Reward (RER) moments, Lagos Rail / Blue Line excursions, and 2026/2027 notices from Precious Sprouts Schools, Ikotun, Lagos.",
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
        subtitle="Celebrate our students' inclusive learning milestones, Annual Recognize, Encourage, Reward (RER) showcases, Quranic programmes, Olumo Rock & Lagos Rail / Blue Line excursions, 4-House Sports Fest highlights, and essential announcements for parents."
        arabicWatermark="أخبار المدرسة"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "News & Stories" },
        ]}
        image={{
          src: "/images/campus/rer-performance.webp",
          alt: "Precious Sprouts Schools students showcasing confidence and values on stage during Annual Recognize, Encourage, Reward (RER)",
          badge: "Annual RER · Recognize, Encourage, Reward",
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
