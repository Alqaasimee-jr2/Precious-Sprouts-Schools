"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import SchoolCrest from "@/components/brand/SchoolCrest";
import {
  NAV_CTA,
  PRIMARY_NAV_LINKS,
  SECONDARY_NAV_LINKS,
} from "@/data/navigation";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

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

  return (
    <header
      className={`no-print relative w-full transition-all duration-500 ${
        scrolled
          ? "rounded-b-[2rem] border-b border-outline-variant/70 bg-white/92 shadow-[0_10px_40px_rgba(0,51,102,0.09)] backdrop-blur-xl"
          : "bg-surface/80 backdrop-blur-md lg:bg-transparent lg:backdrop-blur-none"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-16 lg:py-3.5"
      >
        {/* Brand Lockup */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 focus-visible:rounded-xl"
        >
          <SchoolCrest className="h-10 w-10 shrink-0 transition-transform duration-300 group-hover:scale-105 lg:h-11 lg:w-11" />
          <div className="flex flex-col">
            <span className="font-headline text-lg font-bold leading-none text-primary transition-colors duration-200 group-hover:text-primary-container lg:text-xl">
              {SITE_CONFIG.shortName}
            </span>
            <span className="mt-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">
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
            className="btn-asymmetric btn-press inline-flex items-center justify-center border border-gold/45 bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-primary/20 transition-all duration-300 hover:bg-primary-deep hover:shadow-lg hover:shadow-primary/25"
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
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-outline-variant bg-surface-lowest text-primary transition-colors hover:bg-primary-fixed/50 lg:hidden"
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
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-outline-variant/60 bg-white/98 shadow-2xl backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto max-h-[calc(100vh-6rem)] max-w-7xl overflow-y-auto px-5 py-5 sm:px-8">
              <ul className="grid grid-cols-2 gap-1.5">
                {PRIMARY_NAV_LINKS.map((link) => {
                  const active = isLinkActive(link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setOpenAtPath(null)}
                        aria-current={active ? "page" : undefined}
                        className={`block rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                          active
                            ? "bg-primary-fixed text-primary"
                            : "text-on-surface-variant hover:bg-surface-low hover:text-primary"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {/* Secondary Links (Faculty, Admissions, Careers) */}
              <div className="mt-4 border-t border-outline-variant/60 pt-4">
                <p className="mb-2 px-1 text-[11px] font-bold uppercase tracking-[0.18em] text-gold-text">
                  Community &amp; Enrollment
                </p>
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
                  {SECONDARY_NAV_LINKS.map((item) => {
                    const active = isLinkActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenAtPath(null)}
                        aria-current={active ? "page" : undefined}
                        className={`rounded-xl border px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                          active
                            ? "border-primary/25 bg-primary-fixed/70 text-primary"
                            : "border-outline-variant/60 bg-surface-low/60 text-on-surface hover:border-primary/30 hover:text-primary"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Action Row */}
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <Link
                  href={NAV_CTA.href}
                  onClick={() => setOpenAtPath(null)}
                  className="btn-asymmetric btn-press flex-1 border border-gold/45 bg-primary px-6 py-3.5 text-center text-sm font-bold text-white shadow-md hover:bg-primary-deep"
                >
                  Apply for Admission
                </Link>
                <a
                  href={`tel:${SITE_CONFIG.contact.phoneE164}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-outline-variant bg-surface-lowest px-5 py-3 text-sm font-bold text-primary hover:bg-primary-fixed/40"
                >
                  <Phone className="h-4 w-4 text-secondary" aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
                <a
                  href={quickWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-secondary px-5 py-3 text-sm font-bold text-white hover:bg-secondary-light"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
