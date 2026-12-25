import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import SchoolCrest from "@/components/brand/SchoolCrest";
import NewsletterForm from "@/components/layout/NewsletterForm";
import { FOOTER_COLUMNS, LEGAL_FOOTER_LINKS } from "@/data/navigation";
import {
  SITE_CONFIG,
  SOCIAL_LINKS,
  buildWhatsAppUrl,
  type SocialLink,
} from "@/data/site";

function renderSocialIcon(id: SocialLink["id"]) {
  switch (id) {
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-3.5 w-3.5 shrink-0"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "facebook":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-3.5 w-3.5 shrink-0"
          aria-hidden="true"
        >
          <path d="M13.5 22v-8.2h2.8l.42-3.2h-3.22V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.12c-.3-.04-1.3-.12-2.48-.12-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78V22h3.32z" />
        </svg>
      );
    default:
      return <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  }
}

export default function Footer() {
  const year = new Date().getFullYear();
  const waEnquiryUrl = buildWhatsAppUrl(
    "Assalamu Alaikum, I would like to make an enquiry about Precious Sprouts Schools."
  );

  return (
    <footer className="no-print relative mt-14 overflow-hidden rounded-t-[2.25rem] bg-footer-dark text-slate-200 sm:mt-20 sm:rounded-t-[3.5rem] lg:rounded-t-[4rem]">
      {/* Subtle Blue-Gold Arabesque Texture Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
      >
        <Image
          src={SITE_CONFIG.art.arabesque}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Giant Decorative Arabic Watermark */}
      <div
        aria-hidden="true"
        dir="rtl"
        lang="ar"
        className="pointer-events-none absolute bottom-6 right-4 select-none font-arabic text-[5rem] leading-none text-white/[0.04] sm:right-8 sm:text-[8.5rem] lg:right-12 lg:text-[11rem]"
      >
        {SITE_CONFIG.arabicMotto}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-8 pt-12 sm:px-8 sm:pb-10 sm:pt-16 lg:px-16 lg:pt-20">
        {/* Newsletter & School Hours Strip */}
        <div className="mb-10 grid items-center gap-6 rounded-3xl border border-gold/25 bg-primary/45 p-5 backdrop-blur-md sm:mb-14 sm:gap-8 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-light">
              Parent Bulletin
            </span>
            <h2 className="mt-1.5 font-headline text-xl font-bold text-white sm:text-2xl lg:text-3xl">
              Stay Connected with Campus Life
            </h2>
            <p className="mt-2 flex items-center gap-2 text-xs text-sky">
              <Clock className="h-3.5 w-3.5 shrink-0 text-gold-light" aria-hidden="true" />
              <span>School Hours: {SITE_CONFIG.contact.hours}</span>
            </p>
          </div>
          <div className="lg:col-span-7">
            <NewsletterForm />
          </div>
        </div>

        {/* Main Brand + Compact Mobile 2-Col / Desktop 3-Col Links Grid */}
        <div className="grid grid-cols-1 gap-10 pb-10 sm:pb-14 lg:grid-cols-12 lg:gap-10">
          {/* Brand & Verified Contact */}
          <div className="space-y-4 sm:space-y-5 lg:col-span-4">
            <Link href="/" className="group inline-flex items-center gap-3">
              <SchoolCrest
                variant="light"
                className="h-11 w-11 shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12"
              />
              <div>
                <div className="font-headline text-lg font-bold text-white sm:text-xl">
                  {SITE_CONFIG.name}
                </div>
                <div
                  dir="rtl"
                  lang="ar"
                  className="mt-0.5 font-arabic text-base text-gold-light"
                >
                  {SITE_CONFIG.arabicMotto}
                </div>
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-slate-300/90">
              {SITE_CONFIG.mottoExpanded}. Blending Islamic values, Nigerian
              heritage, and 21st-century academics from Crèche to Senior
              Secondary — Day &amp; Boarding.
            </p>

            {/* Verified Contact Details */}
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={SITE_CONFIG.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-2.5 text-slate-200/90 transition-colors hover:text-white"
                >
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-light"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">
                    {SITE_CONFIG.address.full}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE_CONFIG.contact.phoneE164}`}
                  className="group flex items-center gap-2.5 text-slate-200/90 transition-colors hover:text-white"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-gold-light"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="group flex items-center gap-2.5 text-slate-200/90 transition-colors hover:text-white"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-gold-light"
                    aria-hidden="true"
                  />
                  <span className="break-all">{SITE_CONFIG.contact.email}</span>
                </a>
              </li>
            </ul>

            {/* Live Social Channels (WhatsApp, Instagram, Facebook — Strict 2-Blue + Gold) */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {SOCIAL_LINKS.map((social) => {
                const isWhatsApp = social.id === "whatsapp";
                return (
                  <a
                    key={social.id}
                    href={isWhatsApp ? waEnquiryUrl : social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} — ${SITE_CONFIG.name}`}
                    className={
                      isWhatsApp
                        ? "inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-primary/75 px-3.5 py-2 text-xs font-bold text-gold-light transition-colors hover:bg-gold hover:text-primary-deep"
                        : "inline-flex items-center gap-1.5 rounded-full border border-sky/30 bg-white/8 px-3.5 py-2 text-xs font-semibold text-sky transition-colors hover:border-gold/50 hover:bg-primary hover:text-white"
                    }
                  >
                    {renderSocialIcon(social.id)}
                    <span>{social.label}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Compact 2-Column Links Grid on Mobile -> 3 Columns on sm/lg */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-8 lg:gap-8">
            {FOOTER_COLUMNS.map((column, idx) => (
              <div
                key={column.title}
                className={`space-y-3.5 ${
                  idx < 2
                    ? "lg:col-span-3"
                    : "col-span-2 sm:col-span-1 lg:col-span-2"
                }`}
              >
                <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-light">
                  {column.title}
                </h3>
                <ul className="space-y-2">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-block text-sm text-slate-200/85 transition-all duration-200 hover:translate-x-1 hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal, Identity & Quiet-Luxury NIT7ER Credit Bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-slate-300/80 sm:flex-row sm:pt-8 sm:text-left">
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 sm:justify-start">
            <p>
              © {year} {SITE_CONFIG.name}. All rights reserved.
            </p>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span className="text-white/55">
              Crafted by{" "}
              <strong className="font-semibold text-white/75">NIT7ER</strong>
            </span>
          </div>

          <nav
            aria-label="Legal and sitemap"
            className="flex flex-wrap items-center justify-center gap-5"
          >
            {LEGAL_FOOTER_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-gold-light"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <p className="flex items-center gap-2 text-slate-300/80">
            <span className="font-semibold text-gold-light">
              {SITE_CONFIG.motto}
            </span>
            <span aria-hidden="true" className="text-sky/60">
              ·
            </span>
            <span>Ikotun, Lagos</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
