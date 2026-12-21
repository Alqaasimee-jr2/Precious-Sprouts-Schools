import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import SchoolCrest from "@/components/brand/SchoolCrest";
import NewsletterForm from "@/components/layout/NewsletterForm";
import { FOOTER_COLUMNS, LEGAL_FOOTER_LINKS } from "@/data/navigation";
import { SITE_CONFIG, SOCIAL_LINKS, buildWhatsAppUrl } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();
  const waEnquiryUrl = buildWhatsAppUrl(
    "Assalamu Alaikum, I would like to make an enquiry about Precious Sprouts Schools."
  );

  return (
    <footer className="no-print relative mt-20 overflow-hidden rounded-t-[3rem] bg-footer-dark text-slate-300 lg:rounded-t-[4rem]">
      {/* Subtle Navy-Gold Arabesque Texture Overlay */}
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
        className="pointer-events-none absolute bottom-6 right-6 select-none font-arabic text-[6rem] leading-none text-white/[0.04] sm:text-[9rem] lg:right-12 lg:text-[11rem]"
      >
        {SITE_CONFIG.arabicMotto}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-10 pt-16 sm:px-8 lg:px-16 lg:pt-20">
        {/* Newsletter & School Hours Strip */}
        <div className="mb-14 grid items-center gap-8 rounded-3xl border border-gold/20 bg-primary/45 p-6 backdrop-blur-md sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light">
              Parent Bulletin
            </span>
            <h2 className="mt-1.5 font-headline text-2xl font-bold text-white sm:text-3xl">
              Stay Connected with Campus Life
            </h2>
            <p className="mt-2 flex items-center gap-2 text-xs text-sky/90">
              <Clock className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
              <span>School Hours: {SITE_CONFIG.contact.hours}</span>
            </p>
          </div>
          <div className="lg:col-span-7">
            <NewsletterForm />
          </div>
        </div>

        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 gap-10 pb-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand & Verified Contact */}
          <div className="space-y-5 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3.5 group">
              <SchoolCrest
                variant="light"
                className="h-12 w-12 shrink-0 transition-transform duration-300 group-hover:scale-105"
              />
              <div>
                <div className="font-headline text-xl font-bold text-white">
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
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={SITE_CONFIG.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-slate-300 transition-colors hover:text-white"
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
                  className="group flex items-center gap-3 text-slate-300 transition-colors hover:text-white"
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
                  className="group flex items-center gap-3 text-slate-300 transition-colors hover:text-white"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-gold-light"
                    aria-hidden="true"
                  />
                  <span className="break-all">{SITE_CONFIG.contact.email}</span>
                </a>
              </li>
            </ul>

            {/* Verified Direct Channels (Zero Dead # Placeholders) */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.id === "whatsapp" ? waEnquiryUrl : social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-600/20 px-4 py-2 text-xs font-bold text-emerald-200 transition-colors hover:bg-emerald-600 hover:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Chat on {social.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Columns 2–4: Navigation Columns (4 + 3 + 3 + 2 = 12 cols) */}
          {FOOTER_COLUMNS.map((column, idx) => (
            <div
              key={column.title}
              className={`space-y-4 ${idx < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}
            >
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light">
                {column.title}
              </h3>
              <ul className="space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block text-sm text-slate-300/90 transition-all duration-200 hover:translate-x-1 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal & Identity Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            © {year} {SITE_CONFIG.name}. All rights reserved.
          </p>

          <nav aria-label="Legal and site map" className="flex flex-wrap items-center gap-5">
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

          <p className="flex items-center gap-2 text-slate-400">
            <span className="font-semibold text-gold-light">
              {SITE_CONFIG.motto}
            </span>
            <span aria-hidden="true">·</span>
            <span>Ikotun, Lagos</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
