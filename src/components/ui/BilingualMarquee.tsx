import React from "react";

export interface BilingualMarqueeItem {
  arabic: string;
  english: string;
}

export interface BilingualMarqueeProps {
  items: BilingualMarqueeItem[];
  className?: string;
}

function EightPointStar() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5 shrink-0 text-gold"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 1.5L14.8 7.2L21 6.5L16.8 12L21 17.5L14.8 16.8L12 22.5L9.2 16.8L3 17.5L7.2 12L3 6.5L9.2 7.2L12 1.5Z" />
    </svg>
  );
}

export default function BilingualMarquee({
  items,
  className = "",
}: BilingualMarqueeProps) {
  if (!items.length) return null;

  const renderTrack = (duplicate: boolean) => (
    <div
      className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
      aria-hidden={duplicate ? true : undefined}
    >
      {items.map((item, idx) => (
        <div
          key={`${duplicate ? "dup" : "main"}-${idx}-${item.english}`}
          className="flex items-center gap-3 whitespace-nowrap sm:gap-4"
        >
          <span
            dir="rtl"
            lang="ar"
            className="font-arabic text-base font-bold text-gold-light sm:text-lg"
          >
            {item.arabic}
          </span>
          <span
            className="h-1.5 w-1.5 rounded-full bg-sky/80"
            aria-hidden="true"
          />
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90 sm:text-xs sm:tracking-[0.2em]">
            {item.english}
          </span>
          <EightPointStar />
        </div>
      ))}
    </div>
  );

  return (
    <div
      className={`relative overflow-hidden border-y border-gold/25 bg-primary-deep py-3 sm:py-4 ${className}`}
      role="region"
      aria-label="School values and Islamic heritage highlights"
    >
      <div className="marquee-track">
        {renderTrack(false)}
        {renderTrack(true)}
      </div>
    </div>
  );
}
