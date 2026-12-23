import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  FileText,
  Globe,
  Mail,
  MapPin,
  Phone,
  Shirt,
} from "lucide-react";
import SchoolCrest from "@/components/brand/SchoolCrest";
import PrintButton from "@/components/resources/PrintButton";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import {
  ADMISSION_REQUIREMENTS,
  PRINTABLE_APPLICATION_SECTIONS,
} from "@/data/resources";
import { ACADEMIC_SESSION } from "@/data/session";
import { SITE_CONFIG, SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Printable Admission Application Form",
  description:
    "Download or print the official Precious Sprouts Schools Admission Application Form for Crèche, Nursery, Primary, Junior Secondary, and Senior Secondary (Day & Boarding) in Ikotun, Lagos.",
  alternates: {
    canonical: `${SITE_URL}/resources/application-form`,
  },
  openGraph: {
    title: "Printable Admission Application Form | Precious Sprouts Schools",
    description:
      "Clean offline paper admission form ready to print and submit at our Ikotun campus, or submit faster online via our Admissions Portal.",
    url: `${SITE_URL}/resources/application-form`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [
      {
        url: `${SITE_URL}${SITE_CONFIG.art.ogBanner}`,
        width: 1200,
        height: 630,
        alt: "Precious Sprouts Schools Official Admission Application Form",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Printable Admission Application Form | Precious Sprouts Schools",
    description:
      "Print and complete the official Precious Sprouts Schools Admission Application Form for 2026/2027 & 2027/2028.",
    images: [`${SITE_URL}${SITE_CONFIG.art.ogBanner}`],
  },
};

export default function ApplicationFormPage() {
  const breadcrumbSchema = buildBreadcrumbSchema(SITE_URL, [
    { name: "Home", path: "/" },
    { name: "Admissions", path: "/admissions" },
    { name: "Printable Application Form", path: "/resources/application-form" },
  ]);

  const [sectionA, sectionB, sectionC] = PRINTABLE_APPLICATION_SECTIONS;

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <div className="bg-surface pb-16 pt-24 sm:pb-20 sm:pt-32 print:bg-white print:p-0">
        <div className="mx-auto max-w-4xl px-4 sm:px-8 print:max-w-none print:px-0">
          {/* Screen-Only Action Bar */}
          <div className="no-print mb-5 flex flex-col gap-3 rounded-3xl border border-outline-variant bg-surface-lowest p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <Link
                href="/admissions"
                className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface px-3.5 py-1.5 text-xs font-bold text-primary transition-colors hover:border-primary hover:bg-primary-fixed/40"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Admissions</span>
              </Link>
              <Link
                href="/resources/prospectus"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant transition-colors hover:text-primary"
              >
                <FileText className="h-3.5 w-3.5 text-sky-deep" aria-hidden="true" />
                <span>Prospectus</span>
              </Link>
              <Link
                href="/resources/uniform-policy"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant transition-colors hover:text-primary"
              >
                <Shirt className="h-3.5 w-3.5 text-gold-text" aria-hidden="true" />
                <span>Uniform Policy</span>
              </Link>
            </div>

            <PrintButton label="Print Application Form" className="w-full sm:w-auto" />
          </div>

          {/* Online Submission Alternative Callout (Screen-Only — Strict 2-Blue + 1-Gold) */}
          <div className="no-print mb-6 flex flex-col gap-3.5 rounded-3xl border border-sky-deep/25 bg-primary-fixed/55 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-gold-light">
                <Globe className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-primary">
                  Prefer submitting online without printing?
                </p>
                <p className="mt-0.5 text-xs text-on-surface-variant">
                  Submit our digital Admission Enquiry directly on the Admissions page for a
                  response from Mr. Daud within 24 hours on school days.
                </p>
              </div>
            </div>
            <Link
              href="/admissions#inquiry-form"
              className="btn-asymmetric btn-press inline-flex w-full shrink-0 items-center justify-center gap-1.5 bg-primary px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-primary-container sm:w-auto"
            >
              <span>Apply Online</span>
              <ArrowRight className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
            </Link>
          </div>

          {/* Printable Structured A4 Form */}
          <article className="overflow-hidden rounded-3xl border border-outline-variant bg-surface-lowest p-5 shadow-lg shadow-primary/5 sm:rounded-[2rem] sm:p-10 print:rounded-none print:border-0 print:p-0 print:shadow-none">
            {/* Official School Crest Letterhead + Passport Photo Box */}
            <header className="flex flex-col gap-5 border-b-2 border-primary pb-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3.5 sm:gap-4">
                <SchoolCrest className="h-14 w-14 shrink-0 sm:h-16 sm:w-16 print:h-14 print:w-14" />
                <div className="min-w-0">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-gold-text sm:text-[11px]">
                    Official Admissions Office Form · {ACADEMIC_SESSION.label} /{" "}
                    {ACADEMIC_SESSION.nextLabel}
                  </p>
                  <h1 className="mt-1 font-headline text-2xl font-bold leading-tight text-primary sm:text-3xl print:text-2xl">
                    Admission Application Form
                  </h1>
                  <p className="mt-1 text-xs font-semibold text-on-surface-variant">
                    {SITE_CONFIG.name} · {SITE_CONFIG.address.short}
                  </p>
                  <p className="mt-0.5 break-all text-xs text-on-surface-variant sm:break-normal">
                    Tel: {SITE_CONFIG.contact.phoneDisplay} · Email: {SITE_CONFIG.contact.email}
                  </p>
                </div>
              </div>

              {/* Passport Photo Box */}
              <div className="flex h-28 w-24 shrink-0 flex-col items-center justify-center rounded-xl border-2 border-dashed border-primary/40 bg-surface p-2 text-center print:bg-white">
                <span className="text-[10px] font-bold uppercase leading-tight text-on-surface-variant">
                  Affix Recent Passport Photo
                </span>
                <span className="mt-1 text-[9px] text-on-surface-variant/80">
                  (+1 extra copy)
                </span>
              </div>
            </header>

            <p className="mt-4 text-xs leading-relaxed text-on-surface-variant">
              <strong>Instructions:</strong> Please complete this form neatly in{" "}
              <strong>BLOCK LETTERS</strong> using blue or black ink and return it with the
              required supporting documents to the Admissions Office at{" "}
              {SITE_CONFIG.address.full}, or complete the online version at{" "}
              <Link href="/admissions" className="font-semibold text-primary underline">
                {SITE_CONFIG.domain}/admissions
              </Link>
              .
            </p>

            {/* Section A — Prospective Student Information */}
            <section className="mt-6 sm:mt-7 print:mt-5">
              <div className="rounded-xl bg-primary px-4 py-2 text-xs font-bold uppercase tracking-wider text-white print:border print:border-primary print:bg-primary-fixed print:text-primary">
                {sectionA.sectionTitle}
              </div>

              {/* Quick Tick Checkboxes for Level & Enrolment Type */}
              <div className="mt-4 grid gap-3 rounded-2xl border border-outline-variant bg-surface/60 p-4 text-xs sm:grid-cols-2 print:bg-white">
                <div>
                  <p className="font-bold text-primary">Wing / Level Applying For (Tick one):</p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-on-surface">
                    {["Crèche", "Nursery", "Primary", "JSS (1–3)", "SSS (1–3)"].map((opt) => (
                      <span key={opt} className="inline-flex items-center gap-1.5">
                        <span
                          aria-hidden="true"
                          className="inline-block h-3.5 w-3.5 rounded-[3px] border border-primary/60 bg-white"
                        />
                        <span>{opt}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-bold text-primary">Enrolment Mode (Tick one):</p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-on-surface">
                    {["Day Student", "JSS Boarding", "SSS Boarding"].map((opt) => (
                      <span key={opt} className="inline-flex items-center gap-1.5">
                        <span
                          aria-hidden="true"
                          className="inline-block h-3.5 w-3.5 rounded-[3px] border border-primary/60 bg-white"
                        />
                        <span>{opt}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Lined Form Fields for Section A */}
              <div className="mt-4 grid gap-x-6 gap-y-5 sm:grid-cols-2">
                {sectionA.fields.map((field) => (
                  <div
                    key={field}
                    className={
                      field.includes("Surname") || field.includes("Medical")
                        ? "sm:col-span-2"
                        : ""
                    }
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wide text-primary">
                      {field}
                    </p>
                    <div
                      aria-hidden="true"
                      className="mt-5 border-b border-dashed border-primary/45"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Section B — Parent / Guardian Details */}
            <section className="mt-7 sm:mt-8 print:mt-6">
              <div className="rounded-xl bg-primary px-4 py-2 text-xs font-bold uppercase tracking-wider text-white print:border print:border-primary print:bg-primary-fixed print:text-primary">
                {sectionB.sectionTitle}
              </div>

              <div className="mt-4 grid gap-x-6 gap-y-5 sm:grid-cols-2">
                {sectionB.fields.map((field) => (
                  <div
                    key={field}
                    className={field.includes("Address") ? "sm:col-span-2" : ""}
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wide text-primary">
                      {field}
                    </p>
                    <div
                      aria-hidden="true"
                      className="mt-5 border-b border-dashed border-primary/45"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Section C — Document Checklist & Parent Declaration */}
            <section className="mt-7 sm:mt-8 print:mt-6">
              <div className="rounded-xl bg-primary px-4 py-2 text-xs font-bold uppercase tracking-wider text-white print:border print:border-primary print:bg-primary-fixed print:text-primary">
                {sectionC.sectionTitle}
              </div>

              <div className="mt-4 rounded-2xl border border-outline-variant p-4">
                <p className="text-xs font-bold text-primary">
                  Please tick each document enclosed with this application:
                </p>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {ADMISSION_REQUIREMENTS.map((doc) => (
                    <div
                      key={doc}
                      className="flex items-start gap-2.5 text-xs text-on-surface"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-block h-4 w-4 shrink-0 rounded-[3px] border border-primary/65 bg-white"
                      />
                      <span>{doc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Parent Declaration & Signature Lines */}
              <div className="mt-5 rounded-2xl border border-gold/45 bg-[#FDF6E3]/55 p-4 text-xs leading-relaxed text-on-surface print:bg-white">
                <p className="font-bold text-primary">Parent / Guardian Declaration</p>
                <p className="mt-1.5 text-on-surface-variant">
                  I hereby certify that all information supplied in this application is accurate
                  and complete. I agree to abide by the academic, Islamic modesty, uniform, and
                  pastoral policies of {SITE_CONFIG.name} upon admission of my child.
                </p>

                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <div
                      aria-hidden="true"
                      className="mt-4 border-b border-primary/60"
                    />
                    <p className="mt-1 text-[11px] font-bold text-primary">
                      Parent / Guardian Full Name &amp; Signature
                    </p>
                  </div>
                  <div>
                    <div
                      aria-hidden="true"
                      className="mt-4 border-b border-primary/60"
                    />
                    <p className="mt-1 text-[11px] font-bold text-primary">
                      Date (DD / MM / YYYY)
                    </p>
                  </div>
                </div>
              </div>

              {/* For Official Admissions Office Use Only */}
              <div className="mt-5 rounded-2xl border border-dashed border-primary/40 p-4 text-xs">
                <p className="text-[11px] font-bold uppercase tracking-wider text-gold-text">
                  For Official School Office Use Only
                </p>
                <div className="mt-3 grid gap-4 sm:grid-cols-3">
                  <div>
                    <p className="text-[11px] text-on-surface-variant">Assessment Date:</p>
                    <div className="mt-4 border-b border-primary/35" />
                  </div>
                  <div>
                    <p className="text-[11px] text-on-surface-variant">Class Placed:</p>
                    <div className="mt-4 border-b border-primary/35" />
                  </div>
                  <div>
                    <p className="text-[11px] text-on-surface-variant">
                      Head of Admissions Sign:
                    </p>
                    <div className="mt-4 border-b border-primary/35" />
                  </div>
                </div>
              </div>
            </section>

            {/* Submission Contact Strip */}
            <footer className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant pt-4 text-[11px] text-on-surface-variant">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                {SITE_CONFIG.address.full}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 shrink-0 text-sky-deep" aria-hidden="true" />
                {SITE_CONFIG.contact.phoneDisplay}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 shrink-0 text-gold-text" aria-hidden="true" />
                {SITE_CONFIG.contact.email}
              </span>
            </footer>
          </article>
        </div>
      </div>
    </>
  );
}
