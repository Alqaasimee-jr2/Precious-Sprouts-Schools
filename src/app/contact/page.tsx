import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bus,
  Calendar,
  Clock,
  ExternalLink,
  FileText,
  Globe,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  Phone,
  Shirt,
  Sparkles,
  Wallet,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import AnimatedSection from "@/components/ui/AnimatedSection";
import FaqAccordion from "@/components/ui/FaqAccordion";
import CtaBand from "@/components/ui/CtaBand";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import ContactForm from "@/components/contact/ContactForm";
import { SITE_CONFIG, SITE_URL, SOCIAL_LINKS, buildWhatsAppUrl } from "@/data/site";
import { PARENT_QUICK_LINKS, type ParentQuickLink } from "@/data/navigation";
import { FAQ_ITEMS } from "@/data/faq";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Precious Sprouts Schools in Ikotun, Lagos for admissions enquiries, morning campus visits, boarding questions, or fee schedules. Call or WhatsApp 0806 008 9905 or visit 53, Oduduwa Street, Governor Road.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: "Contact Precious Sprouts Schools | Ikotun, Lagos",
    description:
      "Reach our Ikotun campus team by phone (0806 008 9905), WhatsApp, Instagram, Facebook, email, or visit us at 53, Oduduwa Street, Governor Road, Ikotun, Lagos.",
    url: `${SITE_URL}/contact`,
    images: [{ url: `${SITE_URL}${SITE_CONFIG.art.ogBanner}`, width: 1200, height: 630 }],
  },
};

function QuickLinkIcon({ icon }: { icon: ParentQuickLink["icon"] }) {
  switch (icon) {
    case "calendar":
      return <Calendar className="h-5 w-5" aria-hidden="true" />;
    case "shirt":
      return <Shirt className="h-5 w-5" aria-hidden="true" />;
    case "wallet":
      return <Wallet className="h-5 w-5" aria-hidden="true" />;
    case "megaphone":
      return <Megaphone className="h-5 w-5" aria-hidden="true" />;
    case "file-text":
      return <FileText className="h-5 w-5" aria-hidden="true" />;
    case "message-circle":
      return <MessageCircle className="h-5 w-5" aria-hidden="true" />;
  }
}

function ContactFormFallback() {
  return (
    <div className="rounded-[1.75rem] border border-outline-variant bg-surface-lowest p-6 shadow-sm sm:rounded-[2rem] sm:p-8">
      <div className="h-6 w-40 animate-pulse rounded-full bg-surface-high" />
      <div className="mt-4 h-8 w-64 animate-pulse rounded-xl bg-surface-high" />
      <div className="mt-6 space-y-4">
        <div className="h-12 w-full animate-pulse rounded-2xl bg-surface-low" />
        <div className="h-12 w-full animate-pulse rounded-2xl bg-surface-low" />
        <div className="h-28 w-full animate-pulse rounded-2xl bg-surface-low" />
      </div>
    </div>
  );
}

export default function ContactPage() {
  const breadcrumbSchema = buildBreadcrumbSchema(SITE_URL, [
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
  ]);

  const mapEmbedUrl = `https://maps.google.com/maps?q=${SITE_CONFIG.address.mapsEmbedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  const instagramLink = SOCIAL_LINKS.find((s) => s.id === "instagram");
  const facebookLink = SOCIAL_LINKS.find((s) => s.id === "facebook");

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <PageHero
        eyebrow="Come See a Precious Sprouts Morning"
        title="Connect With Our"
        titleAccent="Ikotun Campus."
        subtitle="Meet Madam Gbadamosi-Falade, step into a live classroom, explore our strong foundations at accessible fees, or ask us anything about boarding and inclusive learning support."
        arabicWatermark="السلام عليكم"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
        image={{
          src: SITE_CONFIG.photos.campus,
          alt: "Precious Sprouts Schools two-story campus building and playground in Ikotun, Lagos",
          badge: "Governor Road, Ikotun",
          badgeSubtext: SITE_CONFIG.contact.hours,
          curve: 3,
          priority: true,
        }}
        actions={
          <>
            <a
              href={`tel:${SITE_CONFIG.contact.phoneE164}`}
              className="btn-asymmetric btn-press inline-flex w-full items-center justify-center gap-2 bg-primary px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-container sm:w-auto"
            >
              <Phone className="h-4 w-4 text-gold-light" aria-hidden="true" />
              <span>Call {SITE_CONFIG.contact.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppUrl(
                "Assalamu Alaikum! I would like to book a morning campus visit or make an enquiry at Precious Sprouts Schools."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex w-full items-center justify-center gap-2 rounded-full border border-sky-deep/30 bg-primary-fixed px-6 py-3.5 text-sm font-bold text-primary shadow-xs hover:bg-primary-fixed-dim sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 text-sky-deep" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </>
        }
      />

      {/* Tap-Friendly Direct Contact Cards + Form */}
      <section className="section-pad bg-surface-low">
        <div className="mx-auto grid max-w-7xl items-start gap-7 lg:grid-cols-12 lg:gap-8">
          {/* Left: Direct Contact Details (Always visible mobile + desktop action pills) */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <AnimatedSection className="rounded-3xl border border-outline-variant bg-surface-lowest p-5 shadow-sm sm:p-6">
              <h2 className="font-headline text-xl font-bold text-primary">
                Direct School Lines
              </h2>
              <p className="mt-1 text-xs text-on-surface-variant">
                Tap any option below for immediate connection on mobile or desktop.
              </p>

              <div className="mt-5 space-y-3">
                {/* Phone */}
                <a
                  href={`tel:${SITE_CONFIG.contact.phoneE164}`}
                  className="flex min-w-0 items-center justify-between gap-2.5 rounded-2xl border border-outline-variant bg-surface p-3.5 transition-colors hover:border-primary/40 hover:bg-primary-fixed/40 sm:gap-3 sm:p-4"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-fixed text-primary">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                        Phone / Admissions
                      </span>
                      <span className="block break-words text-sm font-bold text-primary">
                        {SITE_CONFIG.contact.phoneDisplay}
                      </span>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-primary px-3 py-1.5 text-xs font-bold text-white">
                    Call Now
                  </span>
                </a>

                {/* WhatsApp */}
                <a
                  href={buildWhatsAppUrl(
                    "Assalamu Alaikum! I am contacting Precious Sprouts Schools from your website."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 items-center justify-between gap-2.5 rounded-2xl border border-sky-deep/25 bg-primary-fixed/50 p-3.5 transition-colors hover:border-sky-deep/60 sm:gap-3 sm:p-4"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-deep text-white">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-sky-deep">
                        Instant WhatsApp Desk
                      </span>
                      <span className="block break-words text-sm font-bold text-primary">
                        {SITE_CONFIG.contact.phoneDisplay} · Fast parent replies
                      </span>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-sky-deep px-3 py-1.5 text-xs font-bold text-white">
                    Chat Now
                  </span>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="flex min-w-0 items-center justify-between gap-2.5 rounded-2xl border border-gold/35 bg-[#FDF6E3]/55 p-3.5 transition-colors hover:border-gold sm:gap-3 sm:p-4"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FDF6E3] text-gold-text ring-1 ring-gold/35">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-gold-text">
                        Official Email
                      </span>
                      <span className="block break-all text-xs font-bold text-primary sm:text-sm">
                        {SITE_CONFIG.contact.email}
                      </span>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-gold/50 bg-surface-lowest px-3 py-1.5 text-xs font-bold text-primary">
                    Email
                  </span>
                </a>
              </div>

              {/* Official Social Channels (Instagram & Facebook) */}
              {instagramLink || facebookLink ? (
                <div className="mt-5 border-t border-outline-variant/70 pt-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold-text">
                    Follow Daily Campus Moments
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {instagramLink ? (
                      <a
                        href={instagramLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-w-0 items-center justify-between gap-2 rounded-2xl border border-outline-variant bg-surface p-3 transition-colors hover:border-primary/40 hover:bg-primary-fixed/40"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-gold-light">
                            <Sparkles className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <span className="block text-[11px] font-bold uppercase tracking-wide text-on-surface-variant">
                              Instagram
                            </span>
                            <span className="block truncate text-xs font-bold text-primary">
                              {instagramLink.handle}
                            </span>
                          </div>
                        </div>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-primary/60" aria-hidden="true" />
                      </a>
                    ) : null}

                    {facebookLink ? (
                      <a
                        href={facebookLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-w-0 items-center justify-between gap-2 rounded-2xl border border-outline-variant bg-surface p-3 transition-colors hover:border-primary/40 hover:bg-primary-fixed/40"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-deep text-white">
                            <Globe className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <span className="block text-[11px] font-bold uppercase tracking-wide text-on-surface-variant">
                              Facebook
                            </span>
                            <span className="block truncate text-xs font-bold text-primary">
                              {facebookLink.handle}
                            </span>
                          </div>
                        </div>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-primary/60" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </AnimatedSection>

            {/* Campus Location & Hours */}
            <AnimatedSection
              delay={0.08}
              className="rounded-3xl border border-primary/20 bg-primary-deep p-5 text-white shadow-lg sm:p-6"
            >
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold-light">
                Campus Visit Details
              </span>
              <h3 className="mt-2 font-headline text-xl font-bold text-white">
                Find Us in Ikotun, Lagos
              </h3>

              <div className="mt-5 space-y-4 text-sm text-sky-100/90">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-bold text-white">Campus Address</p>
                    <p className="mt-0.5 break-words">{SITE_CONFIG.address.full}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-bold text-white">School &amp; Office Hours</p>
                    <p className="mt-0.5">{SITE_CONFIG.contact.hours}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Bus className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-bold text-white">Transport &amp; Landmark</p>
                    <p className="mt-0.5 break-words">{SITE_CONFIG.address.nearestBusStop}</p>
                  </div>
                </div>
              </div>

              <a
                href={SITE_CONFIG.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-asymmetric btn-press mt-6 inline-flex w-full items-center justify-center gap-2 bg-gold px-5 py-3 text-sm font-bold text-primary-deep hover:bg-gold-light"
              >
                <span>Open Directions in Google Maps</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </AnimatedSection>
          </div>

          {/* Right: Interactive Contact Form */}
          <div className="min-w-0 lg:col-span-7">
            <Suspense fallback={<ContactFormFallback />}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Interactive Google Maps Embed */}
      <section className="section-pad bg-surface-lowest">
        <div className="mx-auto max-w-7xl">
          <AnimatedSection className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
                Campus Map
              </span>
              <h2 className="mt-1.5 font-headline text-2xl font-bold text-primary sm:text-3xl">
                53, Oduduwa Street, Governor Road
              </h2>
            </div>
            <a
              href={SITE_CONFIG.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-sky-deep"
            >
              <span>Launch Turn-by-Turn Navigation</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </AnimatedSection>

          <AnimatedSection
            delay={0.08}
            className="mt-5 overflow-hidden rounded-[1.75rem] border border-outline-variant bg-surface-low shadow-lg shadow-primary/5 sm:mt-6 sm:rounded-[2rem]"
          >
            <iframe
              title="Precious Sprouts Schools Ikotun Lagos location"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[320px] w-full border-0 sm:h-[420px]"
            />
          </AnimatedSection>
        </div>
      </section>

      {/* Parent Quick Links (100% Real Routes — Zero # Links) */}
      <section className="section-pad bg-surface-low">
        <div className="mx-auto max-w-7xl">
          <AnimatedSection className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
              Parent Portal Shortcuts
            </span>
            <h2 className="mt-2 font-headline text-2xl font-bold text-primary sm:text-4xl">
              Quick Links for Parents
            </h2>
            <p className="mt-3 text-sm text-on-surface-variant sm:text-base">
              Term dates, uniform guide, printable prospectus, and direct school support — all in
              one place.
            </p>
          </AnimatedSection>

          <div className="mt-8 grid gap-3.5 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {PARENT_QUICK_LINKS.map((item, idx) => {
              const cardInner = (
                <div className="group flex h-full items-center justify-between gap-3 rounded-3xl border border-outline-variant bg-surface-lowest p-4 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-lg hover:shadow-primary/5 sm:gap-4 sm:p-5">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-fixed text-primary transition-colors group-hover:bg-primary group-hover:text-white sm:h-12 sm:w-12">
                      <QuickLinkIcon icon={item.icon} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate font-headline text-base font-bold text-primary">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 truncate text-xs font-medium text-on-surface-variant">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  {item.external ? (
                    <ExternalLink
                      className="h-4 w-4 shrink-0 text-primary/70 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-primary/70 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  )}
                </div>
              );

              return (
                <AnimatedSection key={item.id} delay={idx * 0.05}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full"
                    >
                      {cardInner}
                    </a>
                  ) : (
                    <Link href={item.href} className="block h-full">
                      {cardInner}
                    </Link>
                  )}
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="section-pad bg-surface-lowest">
        <div className="mx-auto max-w-4xl">
          <AnimatedSection className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">
                Quick Answers
              </span>
              <h2 className="mt-1.5 font-headline text-2xl font-bold text-primary sm:text-3xl">
                Common Parent Questions
              </h2>
            </div>
            <Link
              href="/admissions#faq"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-sky-deep"
            >
              <span>See all {FAQ_ITEMS.length} FAQs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </AnimatedSection>

          <AnimatedSection delay={0.08} className="mt-7 sm:mt-8">
            <FaqAccordion items={FAQ_ITEMS.slice(0, 5)} defaultOpenIndex={0} />
          </AnimatedSection>
        </div>
      </section>

      <CtaBand
        eyebrow="Strong Foundations at Accessible Fees"
        title="Give Your Child a Faith-Rooted"
        titleAccent="Future."
        description="Submit your child's admission enquiry online in under two minutes or download our printable 2026/2027 family prospectus."
        primaryAction={{ label: "Apply for Admission", href: "/admissions" }}
        secondaryAction={{ label: "Read School Prospectus", href: "/resources/prospectus" }}
      />
    </>
  );
}
