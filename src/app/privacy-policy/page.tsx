import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { SITE_CONFIG, SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the Nigeria Data Protection Act (NDPA)-aligned Privacy Policy of Precious Sprouts Schools, Ikotun, Lagos — covering parent enquiry forms, Formspree & WhatsApp communication, student record confidentiality, and your data rights.",
  alternates: {
    canonical: `${SITE_URL}/privacy-policy`,
  },
  openGraph: {
    title: "Privacy Policy | Precious Sprouts Schools",
    description:
      "How Precious Sprouts Schools protects parent, guardian, prospective staff, and student information in alignment with the Nigeria Data Protection Act (NDPA).",
    url: `${SITE_URL}/privacy-policy`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [
      {
        url: `${SITE_URL}${SITE_CONFIG.art.ogBanner}`,
        width: 1200,
        height: 630,
        alt: "Precious Sprouts Schools Privacy Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Precious Sprouts Schools",
    description:
      "NDPA-aligned Privacy Policy for Precious Sprouts Schools, Ikotun, Lagos.",
    images: [`${SITE_URL}${SITE_CONFIG.art.ogBanner}`],
  },
};

const POLICY_SECTIONS = [
  {
    id: "data-controller",
    number: "01",
    title: "Who We Are & Scope of This Policy",
    paragraphs: [
      `${SITE_CONFIG.name} ("we", "our", or "the School"), located at ${SITE_CONFIG.address.full}, respects the privacy and dignity of every parent, guardian, student, prospective employee, and visitor who interacts with our website (${SITE_CONFIG.domain}).`,
      "This Privacy Policy explains how we collect, use, store, and safeguard personal data in alignment with the Nigeria Data Protection Act (NDPA 2023) and applicable Lagos State educational safeguarding standards. By submitting an enquiry or using this website, you acknowledge the practices described here.",
    ],
  },
  {
    id: "information-we-collect",
    number: "02",
    title: "Information We Collect",
    paragraphs: [
      "We only collect personal information that you voluntarily provide to us when communicating with the school, plus minimal technical information required to keep our website secure and fast:",
    ],
    bullets: [
      "Admissions & Parent Enquiries: parent/guardian name, phone/WhatsApp number, email address, prospective student's age, desired wing (Crèche, Nursery, Primary, JSS, or SSS), Day/Boarding preference, optional referral source (how you heard about us), and optional learning-support, dyslexia-aware, or medical notes.",
      "General Contact & Campus Tour Requests: your name, contact details, subject of enquiry, and message content.",
      "Careers & Educator Applications: applicant name, contact information, teaching qualifications, experience summary, and subject speciality.",
      "Technical & Security Metadata: standard server request logs (such as anonymised IP routing and browser headers) processed automatically by our hosting infrastructure to prevent abuse and ensure reliable page delivery.",
    ],
  },
  {
    id: "how-we-use-data",
    number: "03",
    title: "How We Use Your Information",
    paragraphs: [
      "Personal data collected through our website is used strictly for legitimate educational, pastoral, and administrative purposes:",
    ],
    bullets: [
      "Responding to admissions enquiries, scheduling campus tours, and coordinating friendly placement assessments.",
      "Handling any optional learning-support, dyslexia-aware, or medical notes strictly confidentially to guide sensitive student placement, educator preparation, and pastoral care.",
      "Understanding marketing referral sources (such as parent recommendations, Instagram, Facebook, or Google Maps) solely to improve how we reach and serve Ikotun and Lagos families.",
      "Answering parent, bursary, uniform, calendar, and general school enquiries within our 24-hour school-day response window.",
      "Evaluating teaching and support-staff career applications and maintaining the accessibility and reliability of our school website.",
    ],
  },
  {
    id: "formspree-whatsapp",
    number: "04",
    title: "Formspree, WhatsApp & Third-Party Processors",
    paragraphs: [
      "To provide prompt, dependable communication without storing unnecessary databases on public web servers, our website uses carefully selected third-party tools:",
    ],
    bullets: [
      "Formspree (formspree.io): Online admissions, contact, and career enquiry forms are transmitted securely over HTTPS via Formspree and delivered directly to the official school administration inbox. Formspree processes form payloads solely to route your message to Precious Sprouts Schools.",
      `WhatsApp (wa.me): Clicking a WhatsApp button opens a voluntary, parent-initiated conversation with our official school phone line (${SITE_CONFIG.contact.phoneDisplay}). Messages exchanged on WhatsApp are governed by WhatsApp's end-to-end encryption and privacy terms alongside our internal confidentiality standards.`,
      "Embedded Campus Maps: Our Contact page may display an interactive map powered by Google Maps so parents can locate our Ikotun campus easily.",
      "We never sell, rent, or trade parent, student, or applicant personal data to third-party marketers or data brokers.",
    ],
  },
  {
    id: "student-records-confidentiality",
    number: "05",
    title: "Student Records Confidentiality & Child Safeguarding",
    paragraphs: [
      "Children's privacy is a sacred trust (Amanah) at Precious Sprouts Schools. We do not knowingly collect personal information directly from children under 18 through our public website; all admissions and enquiry forms are intended exclusively for completion by parents or legal guardians.",
      "Enrolled student academic records, medical/immunisation disclosures, pastoral reports, and boarding welfare records are maintained strictly offline and in secured administrative systems accessible only to authorised school personnel and the child's verified parents or guardians.",
      "Photographs published in our Campus Gallery and News stories depict school life with parental awareness and are curated respectfully. Parents who wish to request the removal or update of any campus image featuring their child may email us at any time and we will act promptly.",
    ],
  },
  {
    id: "cookies-analytics",
    number: "06",
    title: "Cookies, Local Preferences & Analytics",
    paragraphs: [
      "Precious Sprouts Schools keeps this website lightweight and free of intrusive advertising trackers. We do not serve third-party behavioural advertisements or cross-site ad cookies.",
      "Privacy-respecting performance telemetry or basic analytics (where enabled by our hosting platform) is used strictly in aggregate form to understand page load speed and which parent resources—such as the Academic Calendar or Uniform Guide—are most helpful.",
    ],
  },
  {
    id: "retention-security",
    number: "07",
    title: "Data Security & Retention",
    paragraphs: [
      "All connections to this website are encrypted via HTTPS with strict transport security (HSTS) and Content Security Policy (CSP) protections. Enquiry records are retained only for as long as necessary to support your admissions journey, academic enrolment, legal compliance, or employment review, after which inactive enquiry correspondence is securely purged.",
    ],
  },
  {
    id: "ndpa-rights",
    number: "08",
    title: "Your Data Protection Rights (NDPA)",
    paragraphs: [
      "Under the Nigeria Data Protection Act (NDPA), parents, guardians, and website visitors have the right to:",
    ],
    bullets: [
      "Request confirmation and access to personal data we hold about you.",
      "Request correction of inaccurate or incomplete contact or enquiry details.",
      "Request deletion of enquiry data where there is no overriding legal or educational record-keeping obligation.",
      "Withdraw consent for optional communications or campus photography at any time.",
      "Lodge a concern with our Data Protection Contact first, or with the Nigeria Data Protection Commission (NDPC).",
    ],
  },
];

export default function PrivacyPolicyPage() {
  const breadcrumbSchema = buildBreadcrumbSchema(SITE_URL, [
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy-policy" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <PageHero
        eyebrow="Legal & Safeguarding · NDPA Aligned"
        title="Privacy"
        titleAccent="Policy"
        subtitle="How Precious Sprouts Schools collects, protects, and respects the personal information of parents, guardians, students, and prospective educators."
        arabicWatermark="الخصوصية"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <section className="section-pad mx-auto max-w-5xl">
        {/* Summary Trust Banner */}
        <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-primary/15 bg-primary-fixed/45 p-5 sm:mb-10 sm:flex-row sm:items-center sm:justify-between sm:rounded-[2rem] sm:p-6">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-gold-light">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-headline text-base font-bold text-primary sm:text-lg">
                Effective Date: September 2026 (2026/2027 Session)
              </p>
              <p className="mt-0.5 text-xs text-on-surface-variant">
                Aligned with the Nigeria Data Protection Act (NDPA 2023) · Zero third-party ad
                tracking or data sales.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-sky-deep/20 bg-surface-lowest px-3.5 py-1.5 text-xs font-bold text-sky-deep shadow-2xs sm:self-center">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            HTTPS &amp; Safeguarding Protected
          </span>
        </div>

        {/* Policy Sections */}
        <div className="space-y-5 sm:space-y-6">
          {POLICY_SECTIONS.map((section) => (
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

              {section.bullets && section.bullets.length > 0 ? (
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-on-surface-variant">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-deep"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>

        {/* Data Protection Contact Card */}
        <aside className="mt-8 rounded-3xl bg-primary-deep p-5 text-white shadow-xl shadow-primary/15 sm:mt-10 sm:rounded-[2rem] sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light">
            09 · Data Protection Contact
          </p>
          <h2 className="mt-2 font-headline text-xl font-bold text-white sm:text-2xl">
            Questions, Access Requests, or Photo Removal
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-sky-100/90">
            To exercise any NDPA right, update your contact details, or request removal of a
            campus photograph, please contact the School Administration Office directly:
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-3 sm:gap-4">
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 text-xs font-semibold text-white transition-colors hover:bg-white/15"
            >
              <Mail className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
              <span className="break-all">{SITE_CONFIG.contact.email}</span>
            </a>
            <a
              href={`tel:${SITE_CONFIG.contact.phoneE164}`}
              className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 text-xs font-semibold text-white transition-colors hover:bg-white/15"
            >
              <Phone className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
              <span>{SITE_CONFIG.contact.phoneDisplay}</span>
            </a>
            <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 text-xs text-sky-100/90">
              <MapPin className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
              <span>{SITE_CONFIG.address.short}</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-4 border-t border-white/15 pt-5 text-xs font-bold">
            <Link
              href="/terms-of-use"
              className="inline-flex items-center gap-1.5 text-gold-light hover:text-white"
            >
              <span>Read Terms of Use</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-sky hover:text-white"
            >
              <span>Contact Campus Office</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/sitemap"
              className="inline-flex items-center gap-1.5 text-sky-100/85 hover:text-white"
            >
              <span>Explore Sitemap</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </section>
    </>
  );
}
