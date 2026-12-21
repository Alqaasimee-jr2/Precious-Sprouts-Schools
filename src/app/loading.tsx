import React from "react";
import SchoolCrest from "@/components/brand/SchoolCrest";
import { SITE_CONFIG } from "@/data/site";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[70vh] items-center justify-center bg-surface px-6 py-28"
    >
      <div className="flex flex-col items-center gap-6 text-center">
        <div className="relative flex h-24 w-24 items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-4 border-primary/15"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-spin rounded-full border-4 border-gold border-t-transparent"
          />
          <SchoolCrest className="h-12 w-12" decorative />
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-text">
            Loading {SITE_CONFIG.shortName}
          </p>
          <p
            dir="rtl"
            lang="ar"
            className="font-arabic text-xl text-primary/60"
          >
            {SITE_CONFIG.arabicMotto}
          </p>
        </div>
        <span className="sr-only">Loading page content, please wait.</span>
      </div>
    </div>
  );
}
