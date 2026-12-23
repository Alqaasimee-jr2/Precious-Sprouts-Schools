import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

export interface CtaAction {
  label: string;
  href: string;
  external?: boolean;
}

export interface CtaBandProps {
  eyebrow?: string;
  title: string;
  titleAccent?: string;
  description: string;
  primaryAction: CtaAction;
  secondaryAction?: CtaAction;
  arabicCaption?: string;
  className?: string;
}

function ActionButton({
  action,
  variant,
}: {
  action: CtaAction;
  variant: "primary" | "secondary";
}) {
  const classes =
    variant === "primary"
      ? "btn-asymmetric btn-press inline-flex w-full items-center justify-center gap-2 bg-gold px-6 py-3.5 text-sm font-bold text-primary-deep shadow-lg shadow-black/20 hover:bg-gold-light sm:w-auto sm:px-7"
      : "btn-press inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs hover:bg-white/20 sm:w-auto sm:px-7";

  const icon = action.external ? (
    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
  ) : (
    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
  );

  if (action.external) {
    return (
      <a
        href={action.href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        <span>{action.label}</span>
        {icon}
      </a>
    );
  }

  return (
    <Link href={action.href} className={classes}>
      <span>{action.label}</span>
      {icon}
    </Link>
  );
}

export default function CtaBand({
  eyebrow = "Admissions Open",
  title,
  titleAccent,
  description,
  primaryAction,
  secondaryAction,
  arabicCaption = "إنبات بكل رقي",
  className = "",
}: CtaBandProps) {
  return (
    <section className={`px-4 py-10 sm:px-8 sm:py-16 lg:px-16 lg:py-20 ${className}`}>
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[1.75rem] bg-primary-deep px-5 py-11 text-white shadow-2xl shadow-primary/25 sm:rounded-[2.5rem] sm:px-12 sm:py-16 lg:px-16 lg:py-20">
        {/* Embossed Navy & Gold Arabesque Overlay */}
        <Image
          src="/images/art/arabesque-navy-gold.webp"
          alt=""
          fill
          sizes="100vw"
          className="pointer-events-none object-cover opacity-15"
        />

        {/* Subtle Sky Blue & Warm Gold Ambient Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-gold/15 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          {eyebrow ? (
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-3.5 py-1 backdrop-blur-xs sm:px-4 sm:py-1.5">
              <span
                className="h-2 w-2 rounded-full bg-gold-light"
                aria-hidden="true"
              />
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold-light sm:text-xs sm:tracking-[0.2em]">
                {eyebrow}
              </span>
            </div>
          ) : null}

          <h2 className="mt-4 font-headline text-2xl font-bold leading-tight text-white sm:mt-5 sm:text-4xl lg:text-5xl">
            {title}
            {titleAccent ? (
              <>
                {" "}
                <span className="italic text-gold-light">{titleAccent}</span>
              </>
            ) : null}
          </h2>

          <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-relaxed text-sky-100/90 sm:mt-4 sm:text-lg">
            {description}
          </p>

          <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <ActionButton action={primaryAction} variant="primary" />
            {secondaryAction ? (
              <ActionButton action={secondaryAction} variant="secondary" />
            ) : null}
          </div>

          {arabicCaption ? (
            <p
              dir="rtl"
              lang="ar"
              className="mt-6 font-arabic text-base text-gold-light/85 sm:mt-7 sm:text-lg"
            >
              {arabicCaption}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
