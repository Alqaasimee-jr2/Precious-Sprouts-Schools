import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import JsonLd, {
  buildBreadcrumbSchema,
  buildEventListSchema,
} from "@/components/seo/JsonLd";
import CalendarExplorer from "@/components/calendar/CalendarExplorer";
import { ALL_CALENDAR_EVENTS, getNextUpcomingEvent } from "@/data/calendar";
import {
  ACADEMIC_SESSION,
  getAcademicStatus,
  getGregorianDate,
  getHijriDate,
} from "@/data/session";
import { SITE_CONFIG, SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Academic Calendar 2026/2027",
  description:
    "View and download the official Precious Sprouts Schools 2026/2027 Academic Calendar (Theme: ALLAH MADE US ALL) — term dates, 4-House Sports Fest, Ramadan Tarbiyah, Annual Recognize, Encourage, Reward (RER), exams, and one-click .ics downloads.",
  alternates: {
    canonical: `${SITE_URL}/calendar`,
  },
  openGraph: {
    title: "2026/2027 Academic Calendar | Precious Sprouts Schools",
    description:
      "First, Second, and Third Term schedules for 2026/2027 at Precious Sprouts Schools, Ikotun, Lagos. Export events or full terms directly to your calendar.",
    url: `${SITE_URL}/calendar`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/campus/cultural-day.webp`,
        width: 1200,
        height: 900,
        alt: "Precious Sprouts Schools students celebrating Cultural Heritage Day",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "2026/2027 Academic Calendar | Precious Sprouts Schools",
    description:
      "Official 2026/2027 term dates, Islamic observances, 4-House Sports Fest, Annual Recognize, Encourage, Reward (RER), and one-click .ics export.",
    images: [`${SITE_URL}/images/campus/cultural-day.webp`],
  },
};

export default function CalendarPage() {
  const now = new Date();
  const initialStatus = getAcademicStatus(now);
  const initialHijriDate = getHijriDate(now);
  const initialGregorianDate = getGregorianDate(now);
  const initialNextEvent = getNextUpcomingEvent(now);

  const breadcrumbSchema = buildBreadcrumbSchema(SITE_URL, [
    { name: "Home", path: "/" },
    { name: "Academic Calendar", path: "/calendar" },
  ]);

  const eventsSchema = buildEventListSchema(
    SITE_URL,
    ALL_CALENDAR_EVENTS.map((ev) => ({
      name: `${SITE_CONFIG.shortName}: ${ev.title}`,
      startDate: ev.startDate,
      endDate: ev.endDate,
      description: ev.description,
      locationName: `${SITE_CONFIG.name} Campus`,
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.locality,
      addressRegion: SITE_CONFIG.address.region,
    })),
    SITE_CONFIG.name
  );

  return (
    <>
      <JsonLd data={[breadcrumbSchema, eventsSchema]} />

      <PageHero
        className="no-print"
        eyebrow={`${ACADEMIC_SESSION.label} Academic Session`}
        title="School Academic"
        titleAccent="Calendar"
        subtitle="Plan your family year with clarity. Explore all three terms, Ramadan & Eid observances, our 4-House Inter-House Sports Fest, Annual Recognize, Encourage, Reward (RER), and export events straight to your device."
        arabicWatermark="التقويم الدراسي"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Academic Calendar" },
        ]}
        image={{
          src: "/images/campus/cultural-day.webp",
          alt: "Precious Sprouts Schools students celebrating Nigerian cultural heritage in vibrant traditional attire",
          badge: `Theme: ${ACADEMIC_SESSION.theme}`,
          badgeSubtext: "3 structured terms · Islamic & academic balance",
          curve: 3,
          priority: true,
        }}
        actions={
          <>
            <Link
              href="/admissions"
              className="btn-asymmetric btn-press inline-flex w-full items-center justify-center gap-2 bg-primary px-6 py-3 text-sm font-bold text-on-primary shadow-md shadow-primary/20 hover:bg-primary-container sm:w-auto"
            >
              <span>Apply for Next Term</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/resources/uniform-policy"
              className="btn-press inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary/25 bg-surface-lowest px-6 py-3 text-sm font-bold text-primary hover:border-primary hover:bg-primary-fixed/40 sm:w-auto"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Uniform Guide</span>
            </Link>
          </>
        }
      />

      <CalendarExplorer
        initialStatus={initialStatus}
        initialHijriDate={initialHijriDate}
        initialGregorianDate={initialGregorianDate}
        initialNextEvent={initialNextEvent}
      />

      <CtaBand
        className="no-print"
        eyebrow={initialStatus.admissionsBadge}
        title="Ready to Reserve a"
        titleAccent="Place for Your Child?"
        description="Contact our Ikotun Admissions Office to schedule a campus tour and friendly placement evaluation ahead of the next term."
        primaryAction={{ label: "Begin Admission Enquiry", href: "/admissions" }}
        secondaryAction={{ label: "Read Latest News", href: "/news" }}
      />
    </>
  );
}
