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
  arabicWatermark = "اكتساب العلم",
  breadcrumbs,
  actions,
  image,
  className = "",
}: PageHeroProps) {
  const curveClass = image?.curve ? CURVE_CLASS_MAP[image.curve] : "curve-organic-1";

  return (
    <section
      className={`relative overflow-hidden bg-surface pb-10 pt-28 sm:pb-16 sm:pt-36 lg:pb-24 lg:pt-36 ${className}`}
    >
      {/* Seamless Sky-Blue Organic Backdrop (No vertical edge split on mobile) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[50%] w-full rounded-b-[3rem] bg-primary-fixed/55 lg:h-[82%] lg:w-[48%] lg:rounded-b-none lg:rounded-bl-[22rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-56 w-56 rounded-full bg-gold-soft/70 blur-3xl"
      />

      {/* Giant Subtle Arabic Calligraphy Watermark */}
      <div
        aria-hidden="true"
        dir="rtl"
        lang="ar"
        className="arabic-watermark pointer-events-none absolute -right-4 top-20 hidden select-none text-[11rem] font-bold sm:block lg:right-8 lg:text-[15rem]"
      >
        {arabicWatermark}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-16">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-4 sm:mb-6">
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
          className={`grid items-center gap-8 lg:gap-14 ${
            image ? "lg:grid-cols-12" : "max-w-3xl"
          }`}
        >
          <div className={image ? "lg:col-span-7" : ""}>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-surface-lowest/95 px-3 py-1 shadow-xs sm:px-4 sm:py-1.5">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-sky-deep"
                aria-hidden="true"
              />
              <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-gold-text sm:text-xs sm:tracking-[0.18em]">
                {eyebrow}
              </span>
            </div>

            <h1 className="mt-4 font-headline text-[1.95rem] font-bold leading-[1.12] tracking-tight text-primary sm:mt-5 sm:text-5xl lg:text-[3.35rem]">
              {title}
              {titleAccent ? (
                <>
                  {" "}
                  <span className="italic text-sky-deep">{titleAccent}</span>
                </>
              ) : null}
            </h1>

            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-on-surface-variant sm:mt-5 sm:text-lg">
              {subtitle}
            </p>

            {actions ? (
              <div className="mt-6 flex flex-col items-stretch gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 [&>*]:justify-center [&>*]:sm:w-auto">
                {actions}
              </div>
            ) : null}
          </div>

          {image ? (
            <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[400px] lg:col-span-5 lg:max-w-none">
              <div
                aria-hidden="true"
                className={`absolute -inset-2.5 sm:-inset-3 ${curveClass} border-2 border-gold/35 bg-primary-fixed/50`}
              />
              <div
                className={`relative aspect-square w-full overflow-hidden ${curveClass} border-4 border-surface-lowest bg-surface-low shadow-xl shadow-primary/10`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority={image.priority ?? true}
                  sizes="(max-width: 640px) 300px, (max-width: 1024px) 400px, 40vw"
                  className="object-cover object-top"
                />
              </div>

              {image.badge ? (
                <div className="glass absolute bottom-3 left-3 max-w-[14.5rem] rounded-2xl px-3.5 py-2.5 shadow-lg sm:-bottom-4 sm:-left-5 sm:max-w-[16rem] sm:px-4 sm:py-3">
                  <p className="font-headline text-xs font-bold text-primary sm:text-sm">
                    {image.badge}
                  </p>
                  {image.badgeSubtext ? (
                    <p className="mt-0.5 text-[11px] text-on-surface-variant sm:text-xs">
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
