import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  FileText,
  Phone,
  ShieldCheck,
  Shirt,
  Sparkles,
} from "lucide-react";
import SchoolCrest from "@/components/brand/SchoolCrest";
import PrintButton from "@/components/resources/PrintButton";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { UNIFORM_POLICY } from "@/data/resources";
import { ACADEMIC_SESSION, getAcademicStatus } from "@/data/session";
import { SITE_CONFIG, SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Official School Uniform & Modesty Policy",
  description:
    "Read and print the official Precious Sprouts Schools Uniform & Modesty Policy — sky-blue & plaid Primary uniforms, royal-blue JSS, sky-blue SSS, hijabs, Sports House wear, and Friday attire.",
  alternates: {
    canonical: `${SITE_URL}/resources/uniform-policy`,
  },
  openGraph: {
    title: "Official Uniform & Modesty Policy | Precious Sprouts Schools",
    description:
      "Complete dress code and Islamic modesty specifications for Crèche, Nursery, Primary, JSS, SSS, Inter-House Sports, and Friday Jumu'ah at Precious Sprouts Schools.",
    url: `${SITE_URL}/resources/uniform-policy`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/campus/olumo-rock-trip-4294.webp`,
        width: 1200,
        height: 900,
        alt: "Precious Sprouts Schools students dressed in official school uniforms and hijabs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Official Uniform & Modesty Policy | Precious Sprouts Schools",
    description:
      "Printable uniform guide for Primary, Junior Secondary, Senior Secondary, Sports Days, and Islamic grooming standards.",
    images: [`${SITE_URL}/images/campus/olumo-rock-trip-4294.webp`],
  },
};

const UNIFORM_SWATCHES: Record<string, { label: string; swatches: string[] }> = {
  "early-years-primary": {
    label: "Sky-Blue & Blue/White Plaid · White Hijab",
    swatches: ["#6EC1F6", "#0B4EA2", "#FFFFFF"],
  },
  "junior-secondary": {
    label: "Royal Blue & Ash Grey · Royal-Blue Hijab",
    swatches: ["#0B4EA2", "#6B7280", "#072A5E"],
  },
  "senior-secondary": {
    label: "Sky Blue & Ash Grey · Sky-Blue Hijab",
    swatches: ["#6EC1F6", "#6B7280", "#072A5E"],
  },
};

export default function UniformPolicyPage() {
  const status = getAcademicStatus();

  const breadcrumbSchema = buildBreadcrumbSchema(SITE_URL, [
    { name: "Home", path: "/" },
    { name: "Admissions", path: "/admissions" },
    { name: "Uniform & Modesty Policy", path: "/resources/uniform-policy" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <div className="bg-surface pb-16 pt-24 sm:pb-20 sm:pt-32 print:bg-white print:p-0">
        <div className="mx-auto max-w-5xl px-4 sm:px-8 print:max-w-none print:px-0">
          {/* Screen-Only Utility Bar */}
          <div className="no-print mb-5 flex flex-col gap-3 rounded-3xl border border-outline-variant bg-surface-lowest p-4 shadow-xs sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:px-5">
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
                href="/resources/application-form"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant transition-colors hover:text-primary"
              >
                <ClipboardList className="h-3.5 w-3.5 text-gold-text" aria-hidden="true" />
                <span>Application Form</span>
              </Link>
            </div>

            <PrintButton label="Print / Save Uniform Policy" className="w-full sm:w-auto" />
          </div>

          {/* Printable Policy Sheet */}
          <article className="overflow-hidden rounded-3xl border border-outline-variant bg-surface-lowest shadow-lg shadow-primary/5 sm:rounded-[2rem] print:rounded-none print:border-0 print:shadow-none">
            {/* Official School Crest Letterhead */}
            <header className="border-b-4 border-gold bg-primary-deep px-5 py-6 text-white sm:px-10 sm:py-10 print:bg-white print:px-0 print:py-4 print:text-black">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3.5 sm:gap-4">
                  <SchoolCrest className="h-14 w-14 shrink-0 sm:h-20 sm:w-20 print:h-14 print:w-14" />
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-gold-light sm:text-[11px] print:text-gold-text">
                      Parent &amp; Student Handbook · {ACADEMIC_SESSION.label}
                    </p>
                    <h1 className="mt-1 font-headline text-2xl font-bold leading-tight text-white sm:text-4xl print:text-2xl print:text-primary">
                      Official Uniform &amp; Modesty Policy
                    </h1>
                    <p className="mt-1 text-xs font-semibold text-sky-100/90 sm:text-sm print:text-on-surface-variant">
                      {SITE_CONFIG.name} · {SITE_CONFIG.address.short}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-gold/35 bg-white/10 px-4 py-3 text-xs text-sky-100/95 print:border-outline-variant print:bg-white print:text-on-surface">
                  <p className="font-bold text-gold-light print:text-primary">
                    Dress Code Standard
                  </p>
                  <p className="mt-0.5">Neatness · Pride · Islamic Modesty (Haya)</p>
                </div>
              </div>
            </header>

            <div className="space-y-8 p-5 sm:space-y-9 sm:p-10 lg:p-12 print:space-y-6 print:px-0 print:py-6">
              {/* Policy Philosophy Intro */}
              <section className="rounded-3xl border border-primary/15 bg-primary-fixed/40 p-5 sm:p-6 print:bg-white">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">
                  <Shirt className="h-4 w-4 text-sky-deep" aria-hidden="true" />
                  <span>Our Modesty &amp; Presentation Ethos</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-on-surface">
                  {UNIFORM_POLICY.intro}
                </p>
              </section>

              {/* Visual Reference Strip (Real PSS Uniform Photos) */}
              <section
                aria-label="Campus uniform visual references"
                className="grid gap-4 sm:grid-cols-3"
              >
                <figure className="overflow-hidden rounded-2xl border border-outline-variant bg-surface">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src="/images/campus/upper-primary.webp"
                      alt="Primary school boys and girls in sky-blue and plaid uniform with white hijabs"
                      fill
                      sizes="(max-width: 640px) 92vw, 290px"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="p-3 text-xs font-semibold text-primary">
                    Primary: Sky-blue &amp; plaid with white hijab
                  </figcaption>
                </figure>

                <figure className="overflow-hidden rounded-2xl border border-outline-variant bg-surface">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src="/images/campus/olumo-rock-trip-4285.webp"
                      alt="Primary and Secondary boys wearing sky-blue, plaid, and royal-blue with grey trousers"
                      fill
                      sizes="(max-width: 640px) 92vw, 290px"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="p-3 text-xs font-semibold text-primary">
                    Boys Wing: Primary plaid &amp; Secondary blue/grey
                  </figcaption>
                </figure>

                <figure className="overflow-hidden rounded-2xl border border-outline-variant bg-surface">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src="/images/campus/olumo-rock-trip-4294.webp"
                      alt="Primary, JSS, and SSS girls wearing white, royal-blue, and sky-blue hijabs"
                      fill
                      sizes="(max-width: 640px) 92vw, 290px"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="p-3 text-xs font-semibold text-primary">
                    Girls Wing: White, royal-blue &amp; sky-blue hijabs
                  </figcaption>
                </figure>
              </section>

              {/* Level-by-Level Specifications */}
              <section className="space-y-5 sm:space-y-6">
                <h2 className="font-headline text-2xl font-bold text-primary">
                  Daily Uniform Specifications by Wing
                </h2>

                {UNIFORM_POLICY.groups.map((group) => {
                  const swatchMeta = UNIFORM_SWATCHES[group.id];
                  return (
                    <div
                      key={group.id}
                      className="overflow-hidden rounded-3xl border border-outline-variant bg-surface-lowest print:break-inside-avoid"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant bg-surface px-4 py-4 sm:px-5 print:bg-white">
                        <div>
                          <h3 className="font-headline text-lg font-bold text-primary sm:text-xl">
                            {group.level}
                          </h3>
                          <p className="text-xs font-semibold text-sky-deep">
                            {group.ageRange}
                            {swatchMeta ? ` · ${swatchMeta.label}` : ""}
                          </p>
                        </div>

                        {swatchMeta ? (
                          <div className="flex items-center gap-1.5" aria-hidden="true">
                            {swatchMeta.swatches.map((hex, i) => (
                              <span
                                key={`${group.id}-${i}`}
                                style={{ backgroundColor: hex }}
                                className="h-5 w-5 rounded-full border border-primary/25 shadow-2xs"
                              />
                            ))}
                          </div>
                        ) : null}
                      </div>

                      <div className="grid gap-5 p-4 sm:p-5 md:grid-cols-2 md:gap-6">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-primary">
                            Boys&apos; Standard Uniform
                          </p>
                          <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-on-surface">
                            {group.boys.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <CheckCircle2
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-deep"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-primary">
                            Girls&apos; Standard Uniform
                          </p>
                          <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-on-surface">
                            {group.girls.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <CheckCircle2
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-text"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {group.footwearAndNotes.length > 0 ? (
                        <div className="border-t border-outline-variant/70 bg-surface-low/60 px-4 py-3.5 sm:px-5 print:bg-white">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-gold-text">
                            Important Wing Notes
                          </p>
                          <ul className="mt-1.5 space-y-1 text-xs text-on-surface-variant">
                            {group.footwearAndNotes.map((note) => (
                              <li key={note}>• {note}</li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </section>

              {/* Sports, Friday & Club Attire */}
              <section className="grid gap-5 md:grid-cols-2 md:gap-6">
                <div className="rounded-3xl border border-gold/45 bg-[#FDF6E3]/55 p-5 sm:p-6 print:bg-white">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gold-text">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>Special Days &amp; Co-Curricular Attire</span>
                  </div>
                  <div className="mt-4 space-y-4">
                    {UNIFORM_POLICY.specialDays.map((entry) => (
                      <div key={entry.day}>
                        <h3 className="text-sm font-bold text-primary">{entry.day}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-on-surface-variant">
                          {entry.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl border border-sky-deep/25 bg-primary-fixed/40 p-5 sm:p-6 print:bg-white">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-sky-deep">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Grooming &amp; Labelling Standards</span>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-on-surface">
                    {UNIFORM_POLICY.groomingStandards.map((rule) => (
                      <li key={rule} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-deep"
                          aria-hidden="true"
                        />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 rounded-2xl border border-outline-variant bg-surface-lowest p-4 text-xs text-on-surface-variant">
                    <p className="font-bold text-primary">Official Badges &amp; Uniform Collection</p>
                    <p className="mt-1">
                      Uniform sets, official &lsquo;PS&rsquo; school crests, and sports house wear
                      are coordinated through the School Resource Office at{" "}
                      {SITE_CONFIG.address.short}.
                    </p>
                    <p className="mt-2 flex items-center gap-1.5 font-semibold text-primary">
                      <Phone className="h-3.5 w-3.5 text-sky-deep" aria-hidden="true" />
                      <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                    </p>
                  </div>
                </div>
              </section>

              {/* Screen-Only Quick Next Steps (Dynamic Academic Status) */}
              <div className="no-print flex flex-col gap-4 rounded-3xl border border-primary/15 bg-primary-fixed/40 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-headline text-lg font-bold text-primary">
                    Preparing for the Next School Milestone?
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    {status.statusLabel} · {status.nextMilestone}. Resource &amp; Account offices
                    open one week ahead of resumption.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5 sm:gap-3">
                  <Link
                    href="/calendar"
                    className="btn-press inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-surface-lowest px-4 py-2 text-xs font-bold text-primary hover:border-primary"
                  >
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Check Term Dates</span>
                  </Link>
                  <Link
                    href="/admissions"
                    className="btn-asymmetric btn-press inline-flex items-center bg-primary px-5 py-2 text-xs font-bold text-white hover:bg-primary-container"
                  >
                    Go to Admissions
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
