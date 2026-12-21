import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Home, Mail } from "lucide-react";
import SchoolCrest from "@/components/brand/SchoolCrest";
import { SITE_CONFIG } from "@/data/site";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[82vh] items-center justify-center overflow-hidden bg-surface px-6 pb-20 pt-36">
      {/* Subtle Arabesque Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
      >
        <Image
          src={SITE_CONFIG.art.arabesque}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-xl text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-gold/40 bg-surface-lowest shadow-lg shadow-primary/10">
          <SchoolCrest className="h-14 w-14" decorative />
        </div>

        <div className="relative inline-flex items-center justify-center">
          <span
            aria-hidden="true"
            dir="rtl"
            lang="ar"
            className="select-none font-arabic text-[8rem] font-bold leading-none text-primary/5 sm:text-[10rem]"
          >
            ٤٠٤
          </span>
          <h1 className="absolute font-headline text-6xl font-bold text-primary sm:text-7xl">
            404
          </h1>
        </div>

        <h2 className="mt-2 font-headline text-3xl font-bold text-primary sm:text-4xl">
          Page Not Found
        </h2>
        <p className="mt-4 text-base leading-relaxed text-on-surface-variant">
          We could not find the page you were looking for. It may have moved to
          a new address in our updated portal. Let us guide you back to{" "}
          {SITE_CONFIG.name}.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
          <Link
            href="/"
            className="btn-asymmetric btn-press inline-flex items-center justify-center gap-2 border border-gold/45 bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-deep"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/admissions"
            className="btn-press inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary/20 bg-surface-lowest px-7 py-3.5 text-sm font-bold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white"
          >
            <span>Admissions</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="btn-press inline-flex items-center justify-center gap-2 rounded-full border border-outline-variant bg-surface-lowest px-6 py-3.5 text-sm font-bold text-on-surface transition-colors hover:border-primary/40 hover:text-primary"
          >
            <Mail className="h-4 w-4 text-secondary" aria-hidden="true" />
            <span>Contact Us</span>
          </Link>
        </div>

        <div className="mt-8">
          <Link
            href="/sitemap"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gold-text underline-offset-4 hover:underline"
          >
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Browse Full Site Map</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
