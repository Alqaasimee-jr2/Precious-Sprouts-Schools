"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Sparkles, X } from "lucide-react";
import {
  ANNOUNCEMENTS,
  getActiveAnnouncements,
} from "@/data/announcements";
import { getHijriDate } from "@/data/session";

const DISMISS_STORAGE_KEY = "pss-announcement-dismissed";
const emptySubscribe = () => () => {};

function getClientDismissedSnapshot(): boolean {
  try {
    return window.sessionStorage.getItem(DISMISS_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export default function AnnouncementBar() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const storedDismissed = useSyncExternalStore(
    emptySubscribe,
    getClientDismissedSnapshot,
    () => false
  );
  const [locallyDismissed, setLocallyDismissed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const dismissed = storedDismissed || locallyDismissed;
  const activeItems = isClient
    ? getActiveAnnouncements(new Date())
    : ANNOUNCEMENTS.slice(0, 1);
  const hijriDate = isClient ? getHijriDate(new Date()) : "";

  useEffect(() => {
    if (!isClient || dismissed || activeItems.length <= 1) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % activeItems.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [isClient, dismissed, activeItems.length]);

  const handleDismiss = () => {
    setLocallyDismissed(true);
    try {
      window.sessionStorage.setItem(DISMISS_STORAGE_KEY, "1");
    } catch {
      // ignore storage failure
    }
  };

  if (dismissed || activeItems.length === 0) {
    return null;
  }

  const current = activeItems[activeIndex % activeItems.length];

  return (
    <div
      role="region"
      aria-label="School announcement"
      className="no-print relative border-b border-gold/30 bg-primary-deep text-white"
    >
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-2 px-4 text-xs sm:h-10 sm:gap-3 sm:px-8 lg:px-16">
        {/* Live Announcement — Clean, Zero Mid-Word Mobile Truncation */}
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-2.5">
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gold/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-light ring-1 ring-gold/40">
            <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>{current.badge}</span>
          </span>

          <p className="hidden truncate text-xs text-slate-100/95 sm:block">
            {current.message}
          </p>

          <Link
            href={current.href}
            className="inline-flex shrink-0 items-center gap-1 font-bold text-gold-light underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            <span>{current.ctaLabel}</span>
            <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        {/* Right: Hijri Date (md+) + Dismiss */}
        <div className="flex shrink-0 items-center gap-2.5">
          {hijriDate ? (
            <span
              className="hidden items-center gap-1.5 rounded-full border border-sky/30 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-sky md:inline-flex"
              title="Islamic Hijri Calendar Date"
            >
              <Calendar className="h-3 w-3 text-gold-light" aria-hidden="true" />
              <span>{hijriDate}</span>
            </span>
          ) : null}

          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss announcement bar"
            className="flex h-7 w-7 items-center justify-center rounded-full text-sky/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
