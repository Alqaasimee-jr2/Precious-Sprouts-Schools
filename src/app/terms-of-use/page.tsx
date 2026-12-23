import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, Scale, ShieldAlert } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { SITE_CONFIG, SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Review the Terms of Use for the official website of Precious Sprouts Schools, Ikotun, Lagos — covering information accuracy, admissions policies, photography & intellectual property, and external links.",
  alternates: {
    canonical: `${SITE_URL}/terms-of-use`,
  },
  openGraph: {
    title: "Terms of Use | Precious Sprouts Schools",
    description:
      "Official Terms of Use governing access to the Precious Sprouts Schools website, downloadable parent guides, and campus media.",
    url: `${SITE_URL}/terms-of-use`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [
      {
        url: `${SITE_URL}${SITE_CONFIG.art.ogBanner}`,
        width: 1200,
        height: 630,
        alt: "Precious Sprouts Schools Terms of Use",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Use | Precious Sprouts Schools",
    description:
      "Website Terms of Use for Precious Sprouts Schools, Ikotun, Lagos.",
    images: [`${SITE_URL}${SITE_CONFIG.art.ogBanner}`],
  },
};

const TERMS_SECTIONS = [
  {
    id: "acceptance",
    number: "01",
    title: "Acceptance of These Terms",
    paragraphs: [
      `Welcome to the official website of ${SITE_CONFIG.name} (${SITE_CONFIG.domain}). By accessing, browsing, printing resources from, or submitting an enquiry through this website, you agree to comply with these Terms of Use and all applicable laws of the Federal Republic of Nigeria.`,
      "If you do not agree with any provision of these Terms, please discontinue using the website and reach our school administration office directly in person or by telephone.",
    ],
  },
  {
    id: "information-accuracy",
    number: "02",
    title: "Website Accuracy & Academic Calendar Updates",
    paragraphs: [
      "We take diligent care to keep our prospectus, academic wing descriptions, uniform policy, news stories, and 2026/2027 academic calendar accurate and up to date. However, school operations occasionally evolve in response to Lagos State Ministry of Education directives, national holidays, or Islamic lunar calendar sightings.",
      "Dates for Ramadan, I'tikaf, Eid al-Fitr, and Eid al-Adha published on our Calendar page and downloadable .ics files are estimates based on astronomical projections and remain subject to official crescent moon sighting announcements. Official written circulars from the Head of School or Principal always take precedence over website summaries.",
    ],
  },
  {
    id: "admissions-policies",
    number: "03",
    title: "Admissions, Placement & Tuition Policies",
    paragraphs: [
      "Submitting an online Admission Enquiry, downloading our printable Application Form, or scheduling a campus tour does not automatically constitute an offer of admission or guarantee boarding placement.",
      "Formal enrolment into Crèche, Nursery, Primary, Junior Secondary (JSS), or Senior Secondary (SSS) requires completion of our placement assessment, verification of required documents (birth certificate, passport photographs, previous school reports, medical records, and parent ID), and issuance of an official Admission Letter from Precious Sprouts Schools.",
      "Tuition schedules, boarding fees, and sibling discount eligibility (up to 10% starting from the third child) are confirmed directly by the School Bursary.",
    ],
  },
  {
    id: "intellectual-property",
    number: "04",
    title: "Intellectual Property, Campus Photography & Artwork",
    paragraphs: [
      `All original content published on this website—including the ${SITE_CONFIG.name} crest, branding, editorial text, printable prospectus and uniform guides, custom educational illustrations, and all campus photographs depicting students, teachers, and school events—is the intellectual property of ${SITE_CONFIG.name} or used under licence.`,
      "Parents and prospective families are warmly welcome to view, print, or save our official Prospectus, Academic Calendar, Uniform Policy, and Application Form strictly for personal, non-commercial family use.",
      "Unauthorized downloading, scraping, commercial reproduction, redistribution, or reposting of student and campus photographs on unrelated websites or social channels is strictly prohibited to uphold student dignity and child safeguarding.",
    ],
  },
  {
    id: "acceptable-use",
    number: "05",
    title: "Acceptable Use & Form Submissions",
    paragraphs: [
      "When using our Admissions, Contact, or Careers forms, you agree to provide truthful, accurate information and refrain from submitting spam, malicious scripts, automated bot traffic, or defamatory content. Any attempt to disrupt website availability, probe security controls, or misuse school contact channels is prohibited.",
    ],
  },
  {
    id: "external-links",
    number: "06",
    title: "External Links & Third-Party Services",
    paragraphs: [
      "For parent convenience, this website contains links to external platforms such as WhatsApp (for direct parent messaging), Google Maps (for directions to 53, Oduduwa Street, Governor Road, Ikotun), Formspree (for form delivery), and external school evaluation forms.",
      "Precious Sprouts Schools does not control and is not responsible for the uptime, security, or privacy practices of external websites. Accessing third-party links is governed by those providers' own terms and privacy policies.",
    ],
  },
  {
    id: "liability-governing-law",
    number: "07",
    title: "Limitation of Liability & Governing Law",
    paragraphs: [
      "This website is provided on an 'as available' informational basis. While we maintain modern hosting security and performance standards, Precious Sprouts Schools makes no warranty of uninterrupted availability and shall not be liable for indirect or incidental damages arising from temporary technical outages or reliance on unverified third-party links.",
      "These Terms of Use are governed by and construed in accordance with the laws of Lagos State and the Federal Republic of Nigeria. We may update these Terms periodically to reflect new school policies; continued use of the site indicates acceptance of the revised Terms.",
    ],
  },
];

export default function TermsOfUsePage() {
  const breadcrumbSchema = buildBreadcrumbSchema(SITE_URL, [
    { name: "Home", path: "/" },
    { name: "Terms of Use", path: "/terms-of-use" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <PageHero
        eyebrow="Website Governance · Precious Sprouts Schools"
        title="Terms of"
        titleAccent="Use"
        subtitle="Clear guidelines covering website information accuracy, admissions procedures, protection of campus photography and intellectual property, and external parent links."
        arabicWatermark="شروط الاستخدام"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms of Use" },
        ]}
      />

      <section className="section-pad mx-auto max-w-5xl">
        {/* Effective Notice */}
        <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-gold/45 bg-surface-lowest p-5 shadow-xs sm:mb-10 sm:flex-row sm:items-center sm:justify-between sm:rounded-[2rem] sm:p-6">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-fixed text-primary">
              <Scale className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-headline text-base font-bold text-primary sm:text-lg">
                Last Updated: September 2026 (2026/2027 Session)
              </p>
              <p className="mt-0.5 text-xs text-on-surface-variant">
                Applies to {SITE_CONFIG.domain} and all official downloadable parent resources.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-primary/20 bg-primary-fixed/40 px-3.5 py-1.5 text-xs font-bold text-primary sm:self-center">
            <ShieldAlert className="h-3.5 w-3.5 text-gold-text" aria-hidden="true" />
            Student Photography Protected
          </span>
        </div>

        {/* Terms Articles */}
        <div className="space-y-5 sm:space-y-6">
          {TERMS_SECTIONS.map((section) => (
            <article
              key={section.id}
              id={section.id}
              className="rounded-3xl border border-outline-variant bg-surface-lowest p-5 shadow-xs sm:rounded-[2rem] sm:p-8"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-headline text-sm font-bold text-gold-text">
                  {section.number}
                </span>
                <h2 className="font-headline text-xl font-bold text-primary sm:text-2xl">
                  {section.title}
                </h2>
              </div>

              <div className="mt-3.5 space-y-3 text-sm leading-relaxed text-on-surface sm:mt-4">
                {section.paragraphs.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Contact & Related Legal Links */}
        <aside className="mt-8 rounded-3xl border border-primary/15 bg-primary-fixed/40 p-5 sm:mt-10 sm:rounded-[2rem] sm:p-8">
          <h2 className="font-headline text-xl font-bold text-primary sm:text-2xl">
            Questions About These Terms?
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-on-surface-variant">
            If you have any questions about our website policies, copyright permissions, or
            admissions procedures, please contact our Ikotun campus administration desk.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-bold sm:gap-4">
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="btn-asymmetric btn-press inline-flex items-center gap-2 bg-primary px-5 py-2.5 text-white shadow-sm hover:bg-primary-container"
            >
              <Mail className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
              <span className="break-all">{SITE_CONFIG.contact.email}</span>
            </a>
            <Link
              href="/privacy-policy"
              className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-surface-lowest px-4 py-2.5 text-primary hover:border-primary"
            >
              <span>Privacy Policy</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/admissions"
              className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-surface-lowest px-4 py-2.5 text-primary hover:border-primary"
            >
              <span>Admissions Portal</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/sitemap"
              className="inline-flex items-center gap-1.5 text-sky-deep hover:text-primary"
            >
              <span>Visual Sitemap</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </section>
    </>
  );
}
