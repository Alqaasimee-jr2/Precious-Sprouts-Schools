import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import { GALLERY_PHOTOS } from "@/data/gallery";
import { SITE_CONFIG, SITE_URL } from "@/data/site";

const PHOTO_COUNT = GALLERY_PHOTOS.length;

export const metadata: Metadata = {
  title: "Campus Photo Gallery",
  description: `Explore ${PHOTO_COUNT} authentic photographs of life at Precious Sprouts Schools in Ikotun, Lagos — classrooms, campus mosque prayers, 4-House Inter-House Sports Fest (Abu Bakr, Umar, Uthman & Ali), Taekwondo, Olumo Rock & Lagos Rail / Blue Line excursions, and Annual Recognize, Encourage, Reward (RER) & Graduation.`,
  alternates: {
    canonical: `${SITE_URL}/gallery`,
  },
  openGraph: {
    title: "Campus Photo Gallery | Precious Sprouts Schools",
    description:
      "A visual tour of Precious Sprouts Schools: classrooms, Islamic spiritual life, 4-House Sports Fest, vocational clubs, Annual RER, and Lagos Rail / Blue Line & Olumo Rock excursions.",
    url: `${SITE_URL}/gallery`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/campus/olumo-rock-trip-4285.webp`,
        width: 1200,
        height: 900,
        alt: "Precious Sprouts Schools students in Primary and Secondary uniforms at Olumo Rock",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Campus Photo Gallery | Precious Sprouts Schools",
    description: `${PHOTO_COUNT} authentic snapshots of campus learning, mosque prayers, 4-House sports, Annual RER, vocational craft, and Lagos Rail / Blue Line excursions.`,
    images: [`${SITE_URL}/images/campus/olumo-rock-trip-4285.webp`],
  },
};

export default function GalleryPage() {
  const breadcrumbSchema = buildBreadcrumbSchema(SITE_URL, [
    { name: "Home", path: "/" },
    { name: "Photo Gallery", path: "/gallery" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <PageHero
        eyebrow={`Campus Life · ${PHOTO_COUNT} Real Photographs`}
        title="Moments That Shape"
        titleAccent="Future Leaders"
        subtitle="Step inside Precious Sprouts Schools through real moments from our Ikotun classrooms, campus mosque, vocational workshops, 4-House Inter-House Sports arena, Annual RER, and Olumo Rock & Lagos Rail / Blue Line excursions."
        arabicWatermark="حياة المدرسة"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Photo Gallery" },
        ]}
        image={{
          src: "/images/campus/olumo-rock-trip-4285.webp",
          alt: "Precious Sprouts Primary and Secondary boys dressed neatly in uniform during the Olumo Rock excursion",
          badge: "Authentic Campus Memories",
          badgeSubtext: "Tap any photograph to open full-screen view",
          curve: 4,
          priority: true,
        }}
        actions={
          <>
            <Link
              href="/admissions"
              className="btn-asymmetric btn-press inline-flex w-full items-center justify-center gap-2 bg-primary px-6 py-3 text-sm font-bold text-on-primary shadow-md shadow-primary/20 hover:bg-primary-container sm:w-auto"
            >
              <span>Book a Campus Tour</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/calendar"
              className="btn-press inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary/25 bg-surface-lowest px-6 py-3 text-sm font-bold text-primary hover:border-primary hover:bg-primary-fixed/40 sm:w-auto"
            >
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              <span>Upcoming Events</span>
            </Link>
          </>
        }
      />

      <GalleryGrid photos={GALLERY_PHOTOS} />

      <CtaBand
        eyebrow="See It For Yourself"
        title="Visit Our Ikotun Campus"
        titleAccent="In Person"
        description="Photos tell part of our story — come walk through our classrooms, ICT labs, mosque, and boarding quarters with our Admissions Head."
        primaryAction={{ label: "Schedule a Campus Visit", href: "/contact" }}
        secondaryAction={{ label: "Apply for Admission", href: "/admissions" }}
      />
    </>
  );
}
