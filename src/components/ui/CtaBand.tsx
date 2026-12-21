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
      ? "btn-asymmetric btn-press inline-flex items-center justify-center gap-2 bg-gold px-7 py-3.5 text-sm font-bold text-primary-deep shadow-lg shadow-black/20 hover:bg-gold-light"
      : "btn-press inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xs hover:bg-white/20";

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
    <section className={`px-5 py-14 sm:px-8 lg:px-16 lg:py-20 ${className}`}>
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-primary-deep px-6 py-14 text-white shadow-2xl shadow-primary/25 sm:px-12 lg:px-16 lg:py-20">
        {/* Embossed Navy & Gold Arabesque Overlay */}
        <Image
          src="/images/art/arabesque-navy-gold.webp"
          alt=""
          fill
          sizes="100vw"
          className="pointer-events-none object-cover opacity-15"
        />

        {/* Subtle Ambient Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sky/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          {eyebrow ? (
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-4 py-1.5 backdrop-blur-xs">
              <span
                className="h-2 w-2 rounded-full bg-gold-light"
                aria-hidden="true"
              />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light">
                {eyebrow}
              </span>
            </div>
          ) : null}

          <h2 className="mt-5 font-headline text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            {title}
            {titleAccent ? (
              <>
                {" "}
                <span className="italic text-gold-light">{titleAccent}</span>
              </>
            ) : null}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-sky-100/90 sm:text-lg">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <ActionButton action={primaryAction} variant="primary" />
            {secondaryAction ? (
              <ActionButton action={secondaryAction} variant="secondary" />
            ) : null}
          </div>

          {arabicCaption ? (
            <p
              dir="rtl"
              lang="ar"
              className="mt-7 font-arabic text-lg text-gold-light/85"
            >
              {arabicCaption}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
