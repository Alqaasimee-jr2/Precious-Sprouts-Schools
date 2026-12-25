"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Menu, MessageCircle, Phone, X } from "lucide-react";
import SchoolCrest from "@/components/brand/SchoolCrest";
import {
  NAV_CTA,
  PRIMARY_NAV_LINKS,
  SECONDARY_NAV_LINKS,
} from "@/data/navigation";
import { getHijriDate } from "@/data/session";
import {
  SITE_CONFIG,
  SOCIAL_LINKS,
  buildWhatsAppUrl,
  type SocialLink,
} from "@/data/site";

const emptySubscribe = () => () => {};

function renderDrawerSocialIcon(id: SocialLink["id"]) {
  if (id === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-3.5 w-3.5 shrink-0 text-sky-deep"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-3.5 w-3.5 shrink-0 text-primary"
      aria-hidden="true"
    >
      <path d="M13.5 22v-8.2h2.8l.42-3.2h-3.22V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.12c-.3-.04-1.3-.12-2.48-.12-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78V22h3.32z" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const hijriDate = isClient ? getHijriDate(new Date()) : "";
  const menuOpen = openAtPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenAtPath(null);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const toggleMenu = () => {
    setOpenAtPath((prev) => (prev === pathname ? null : pathname));
  };

  const isLinkActive = (href: string): boolean => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const quickWaUrl = buildWhatsAppUrl(
    "Assalamu Alaikum, I would like to enquire about Precious Sprouts Schools."
  );

  const drawerSocials = SOCIAL_LINKS.filter(
    (s) => s.id === "instagram" || s.id === "facebook"
  );

  return (
    <header
      className={`no-print relative w-full transition-all duration-500 ${
        scrolled
          ? "rounded-b-[1.5rem] border-b border-outline-variant/80 bg-white/95 shadow-[0_10px_36px_rgba(11,78,162,0.09)] backdrop-blur-xl sm:rounded-b-[2rem]"
          : "bg-surface/90 backdrop-blur-md lg:bg-transparent lg:backdrop-blur-none"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:gap-4 sm:px-8 lg:px-16"
      >
        {/* Brand Lockup */}
        <Link
          href="/"
          className="group flex min-w-0 shrink-0 items-center gap-2.5 focus-visible:rounded-xl sm:gap-3"
        >
          <SchoolCrest className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10 lg:h-11 lg:w-11" />
          <div className="flex min-w-0 flex-col">
            <span className="whitespace-nowrap font-headline text-[1.05rem] font-bold leading-none text-primary transition-colors duration-200 group-hover:text-primary-container sm:text-lg lg:text-xl">
              {SITE_CONFIG.shortName}
            </span>
            <span className="mt-1 flex items-center gap-1.5 whitespace-nowrap text-[9.5px] font-bold uppercase tracking-[0.18em] text-on-surface-variant sm:text-[10px]">
              <span>Schools</span>
              <span aria-hidden="true" className="text-gold">
                ·
              </span>
              <span
                dir="rtl"
                lang="ar"
                className="font-arabic text-xs font-bold tracking-normal text-gold-text"
              >
                {SITE_CONFIG.arabicTagline}
              </span>
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-5 lg:flex xl:gap-7">
          {PRIMARY_NAV_LINKS.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative whitespace-nowrap py-1 text-sm font-semibold transition-colors duration-200 ${
                    active
                      ? "text-primary"
                      : "text-on-surface-variant hover:text-primary"
                  }`}
                >
                  {link.label}
                  {active ? (
                    <motion.span
                      layoutId="pss-nav-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full bg-gold"
                    />
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop Primary CTA */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <Link
            href={NAV_CTA.href}
            className="btn-asymmetric btn-press inline-flex items-center justify-center border border-gold/50 bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-primary/20 transition-all duration-300 hover:bg-primary-deep hover:shadow-lg hover:shadow-primary/25"
          >
            {NAV_CTA.label}
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-outline-variant bg-surface-lowest text-primary shadow-xs transition-colors hover:border-sky-deep/40 hover:bg-primary-fixed/60 lg:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-outline-variant/80 bg-white/98 shadow-2xl backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto max-h-[calc(100vh-6rem)] max-w-7xl overflow-y-auto px-4 py-4 sm:px-8 sm:py-5">
              {/* Mobile Hijri Date & Motto Bar */}
              {hijriDate ? (
                <div className="mb-3.5 flex items-center justify-between gap-2 rounded-2xl border border-outline-variant/80 bg-primary-fixed/60 px-3.5 py-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
                    <Calendar className="h-3.5 w-3.5 text-gold-text" aria-hidden="true" />
                    <span>{hijriDate}</span>
                  </span>
                  <span
                    dir="rtl"
                    lang="ar"
                    className="font-arabic text-sm font-bold text-gold-text"
                  >
                    {SITE_CONFIG.arabicMotto}
                  </span>
                </div>
              ) : null}

              {/* Primary Links Grid */}
              <ul className="grid grid-cols-2 gap-1.5">
                {PRIMARY_NAV_LINKS.map((link) => {
                  const active = isLinkActive(link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setOpenAtPath(null)}
                        aria-current={active ? "page" : undefined}
                        className={`block rounded-xl border px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                          active
                            ? "border-sky-deep/30 bg-primary-fixed text-primary"
                            : "border-transparent text-on-surface-variant hover:bg-surface-low hover:text-primary"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {/* Secondary Links (Faculty, Admissions, Careers) */}
              <div className="mt-4 border-t border-outline-variant/70 pt-3.5">
                <p className="mb-2 px-1 text-[11px] font-bold uppercase tracking-[0.18em] text-gold-text">
                  Community &amp; Enrolment
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {SECONDARY_NAV_LINKS.map((item) => {
                    const active = isLinkActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenAtPath(null)}
                        aria-current={active ? "page" : undefined}
                        className={`rounded-xl border px-2.5 py-2 text-center text-xs font-semibold transition-colors sm:px-3.5 sm:py-2.5 sm:text-sm ${
                          active
                            ? "border-primary/30 bg-primary-fixed text-primary"
                            : "border-outline-variant/80 bg-surface-low/70 text-on-surface hover:border-sky-deep/40 hover:text-primary"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Action Grid: Full-Width Apply CTA + Compact Call, WhatsApp & Socials */}
              <div className="mt-4 space-y-2.5">
                <Link
                  href={NAV_CTA.href}
                  onClick={() => setOpenAtPath(null)}
                  className="btn-asymmetric btn-press block w-full border border-gold/50 bg-primary px-6 py-3 text-center text-sm font-bold text-white shadow-md shadow-primary/20 hover:bg-primary-deep"
                >
                  Apply for Admission
                </Link>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={`tel:${SITE_CONFIG.contact.phoneE164}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-outline-variant bg-surface-lowest px-4 py-2.5 text-xs font-bold text-primary transition-colors hover:border-primary/40 hover:bg-primary-fixed/50 sm:text-sm"
                  >
                    <Phone className="h-3.5 w-3.5 text-sky-deep" aria-hidden="true" />
                    <span>Call Desk</span>
                  </a>
                  <a
                    href={quickWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-sky-deep px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-primary sm:text-sm"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                {drawerSocials.length > 0 ? (
                  <div className="flex items-center justify-center gap-2 pt-1">
                    {drawerSocials.map((social) => (
                      <a
                        key={social.id}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${social.label} — ${SITE_CONFIG.name}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface-low/80 px-3.5 py-1.5 text-xs font-semibold text-primary transition-colors hover:border-sky-deep/40 hover:bg-primary-fixed/60"
                      >
                        {renderDrawerSocialIcon(social.id)}
                        <span>{social.label}</span>
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
