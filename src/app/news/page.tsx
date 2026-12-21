import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, FileText } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import NewsExplorer from "@/components/news/NewsExplorer";
import { CURRENT_NOTICES, NEWS_ARTICLES } from "@/data/news";
import { SITE_CONFIG, SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "News, Stories & School Notices",
  description:
    "Stay connected with Precious Sprouts Schools in Ikotun, Lagos — read about our 96% WAEC/NECO distinctions, RER Symposium, Ramadan Tarbiyah, excursions, Sports Fest, and 2026/2027 notices.",
  alternates: {
    canonical: `${SITE_URL}/news`,
  },
  openGraph: {
    title: "News, Stories & School Notices | Precious Sprouts Schools",
    description:
      "Campus achievements, Reading & Excellence Revelation highlights, educational excursions, Islamic reflections, and official 2026/2027 parent notices.",
    url: `${SITE_URL}/news`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/campus/rer-2025.webp`,
        width: 1200,
        height: 900,
        alt: "Precious Sprouts Schools Reading and Excellence Revelation Symposium",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "News, Stories & School Notices | Precious Sprouts Schools",
    description:
      "Latest stories, achievements, excursions, and 2026/2027 notices from Precious Sprouts Schools, Ikotun, Lagos.",
    images: [`${SITE_URL}/images/campus/rer-2025.webp`],
  },
};

export default function NewsPage() {
  const breadcrumbSchema = buildBreadcrumbSchema(SITE_URL, [
    { name: "Home", path: "/" },
    { name: "News & Stories", path: "/news" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <PageHero
        eyebrow="Campus Chronicle · 2026/2027"
        title="News, Stories &"
        titleAccent="School Notices"
        subtitle="Celebrate our students' academic milestones, Quranic programmes, Nigerian heritage excursions, Inter-House Sports highlights, and essential announcements for parents."
        arabicWatermark="أخبار المدرسة"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "News & Stories" },
        ]}
        image={{
          src: "/images/campus/rer-2025.webp",
          alt: "Parents and students gathered in the auditorium for the Precious Sprouts Reading and Excellence Revelation symposium",
          badge: "RER Symposium & Milestones",
          badgeSubtext: "Celebrating excellence, faith & community",
          curve: 2,
          priority: true,
        }}
        actions={
          <>
            <Link
              href="/calendar"
              className="btn-asymmetric btn-press inline-flex items-center gap-2 bg-primary px-6 py-3 text-sm font-bold text-on-primary shadow-md shadow-primary/20 hover:bg-primary-container"
            >
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              <span>2026/2027 Calendar</span>
            </Link>
            <Link
              href="/resources/prospectus"
              className="btn-press inline-flex items-center gap-2 rounded-full border border-primary/25 bg-surface-lowest px-6 py-3 text-sm font-bold text-primary hover:border-primary hover:bg-primary-fixed/40"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Read Prospectus</span>
            </Link>
          </>
        }
      />

      <NewsExplorer articles={NEWS_ARTICLES} notices={CURRENT_NOTICES} />

      <CtaBand
        eyebrow="Join Our Thriving Community"
        title="Ready to Write Your Child's"
        titleAccent="Next Chapter?"
        description="Admissions are open for the 2026/2027 Second Term and the 2027/2028 Academic Session across Crèche, Nursery, Primary, JSS & SSS (Day and Boarding)."
        primaryAction={{ label: "Apply for Admission", href: "/admissions" }}
        secondaryAction={{ label: "Explore Photo Gallery", href: "/gallery" }}
      />
    </>
  );
}
