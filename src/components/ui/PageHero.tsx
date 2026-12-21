import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface PageHeroBreadcrumb {
  label: string;
  href?: string;
}

export interface PageHeroImage {
  src: string;
  alt: string;
  badge?: string;
  badgeSubtext?: string;
  curve?: 1 | 2 | 3 | 4;
  priority?: boolean;
}

export interface PageHeroProps {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  subtitle: string;
  arabicWatermark?: string;
  breadcrumbs?: PageHeroBreadcrumb[];
  actions?: React.ReactNode;
  image?: PageHeroImage;
  className?: string;
}

const CURVE_CLASS_MAP: Record<1 | 2 | 3 | 4, string> = {
  1: "curve-organic-1",
  2: "curve-organic-2",
  3: "curve-organic-3",
  4: "curve-organic-4",
};

export default function PageHero({
  eyebrow,
  title,
  titleAccent,
  subtitle,
  arabicWatermark = "إكتساب العلم",
  breadcrumbs,
  actions,
  image,
  className = "",
}: PageHeroProps) {
  const curveClass = image?.curve ? CURVE_CLASS_MAP[image.curve] : "curve-organic-1";

  return (
    <section
      className={`relative overflow-hidden bg-surface pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36 ${className}`}
    >
      {/* Oversized Top-Right Soft Sky-Navy Organic Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[78%] w-[62%] rounded-bl-[12rem] bg-primary-fixed/60 sm:w-[48%] lg:rounded-bl-[22rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-secondary-soft/50 blur-3xl"
      />

      {/* Giant Subtle Arabic Calligraphy Watermark */}
      <div
        aria-hidden="true"
        dir="rtl"
        lang="ar"
        className="arabic-watermark pointer-events-none absolute -right-6 top-16 select-none text-[8rem] font-bold sm:text-[12rem] lg:right-8 lg:text-[16rem]"
      >
        {arabicWatermark}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-on-surface-variant">
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={`${crumb.label}-${index}`} className="flex items-center gap-1.5">
                    {index > 0 ? (
                      <ChevronRight
                        className="h-3.5 w-3.5 text-on-surface-variant/60"
                        aria-hidden="true"
                      />
                    ) : null}
                    {crumb.href && !isLast ? (
                      <Link
                        href={crumb.href}
                        className="transition-colors hover:text-primary"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span
                        aria-current={isLast ? "page" : undefined}
                        className={isLast ? "font-bold text-primary" : ""}
                      >
                        {crumb.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        ) : null}

        <div
          className={`grid items-center gap-10 lg:gap-14 ${
            image ? "lg:grid-cols-12" : "max-w-3xl"
          }`}
        >
          <div className={image ? "lg:col-span-7" : ""}>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-surface-lowest/90 px-4 py-1.5 shadow-xs">
              <span
                className="h-2 w-2 rounded-full bg-secondary"
                aria-hidden="true"
              />
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold-text">
                {eyebrow}
              </span>
            </div>

            <h1 className="mt-5 font-headline text-4xl font-bold leading-[1.12] tracking-tight text-primary sm:text-5xl lg:text-[3.4rem]">
              {title}
              {titleAccent ? (
                <>
                  {" "}
                  <span className="italic text-sky-deep">{titleAccent}</span>
                </>
              ) : null}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-on-surface-variant sm:text-lg">
              {subtitle}
            </p>

            {actions ? (
              <div className="mt-8 flex flex-wrap items-center gap-4">
                {actions}
              </div>
            ) : null}
          </div>

          {image ? (
            <div className="relative lg:col-span-5">
              <div
                aria-hidden="true"
                className={`absolute -inset-3 ${curveClass} border-2 border-gold/35 bg-primary-fixed/40`}
              />
              <div
                className={`relative aspect-[4/4] w-full overflow-hidden ${curveClass} border-4 border-surface-lowest bg-surface-low shadow-xl shadow-primary/10`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority={image.priority ?? true}
                  sizes="(max-width: 1024px) 92vw, 40vw"
                  className="object-cover"
                />
              </div>

              {image.badge ? (
                <div className="glass absolute -bottom-4 -left-2 max-w-[16rem] rounded-2xl px-4 py-3 shadow-lg sm:-left-5">
                  <p className="font-headline text-sm font-bold text-primary">
                    {image.badge}
                  </p>
                  {image.badgeSubtext ? (
                    <p className="mt-0.5 text-xs text-on-surface-variant">
                      {image.badgeSubtext}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
