"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Calendar as CalendarIcon,
  CalendarPlus,
  Check,
  Download,
  GraduationCap,
  Moon,
  Printer,
  Sparkles,
  Sun,
  Trophy,
} from "lucide-react";
import SchoolCrest from "@/components/brand/SchoolCrest";
import {
  ALL_CALENDAR_EVENTS,
  CALENDAR_CATEGORIES,
  CALENDAR_TERMS,
  generateEventIcs,
  generateTermIcs,
  getNextUpcomingEvent,
  type CalendarEvent,
  type CalendarEventCategory,
  type TermCalendarGroup,
} from "@/data/calendar";
import {
  ACADEMIC_SESSION,
  getAcademicStatus,
  getGregorianDate,
  getHijriDate,
  type AcademicStatus,
  type TermId,
} from "@/data/session";
import { SITE_CONFIG } from "@/data/site";

export interface CalendarExplorerProps {
  initialStatus: AcademicStatus;
  initialHijriDate: string;
  initialGregorianDate: string;
  initialNextEvent: CalendarEvent | null;
}

const CATEGORY_STYLES: Record<
  CalendarEventCategory,
  { badge: string; dot: string; activePill: string }
> = {
  Academic: {
    badge: "bg-primary-fixed text-primary border-primary/20",
    dot: "bg-primary",
    activePill: "border-primary bg-primary text-white",
  },
  Exam: {
    badge: "bg-primary-fixed/75 text-sky-deep border-sky-deep/30",
    dot: "bg-sky-deep",
    activePill: "border-sky-deep bg-sky-deep text-white",
  },
  Islamic: {
    badge: "bg-primary-deep text-gold-light border-gold/35",
    dot: "bg-gold",
    activePill: "border-primary-deep bg-primary-deep text-gold-light",
  },
  "Sports & Events": {
    badge: "bg-[#FDF6E3] text-gold-text border-gold/45",
    dot: "bg-gold",
    activePill: "border-gold bg-gold text-primary-deep",
  },
  Holiday: {
    badge: "bg-surface-high text-on-surface border-outline-variant",
    dot: "bg-primary-container",
    activePill: "border-primary-container bg-primary-container text-white",
  },
};

const TERM_STYLE_BY_ID: Record<
  TermId,
  {
    headerBg: string;
    headerSubtext: string;
    border: string;
    dateChip: string;
    pillBg: string;
  }
> = {
  "term-1": {
    headerBg: "bg-primary text-white",
    headerSubtext: "text-sky-100/90",
    border: "border-primary/25",
    dateChip: "bg-primary-fixed text-primary border-primary/20",
    pillBg: "bg-white/15 text-gold-light border-gold/40",
  },
  "term-2": {
    headerBg: "bg-sky-deep text-white",
    headerSubtext: "text-sky-50/95",
    border: "border-sky-deep/30",
    dateChip: "bg-primary-fixed text-sky-deep border-sky-deep/25",
    pillBg: "bg-white/15 text-white border-white/35",
  },
  "term-3": {
    headerBg: "bg-primary-deep text-white border-b-2 border-gold/60",
    headerSubtext: "text-gold-light/95",
    border: "border-gold/45",
    dateChip: "bg-[#FDF6E3] text-gold-text border-gold/45",
    pillBg: "bg-gold/25 text-gold-light border-gold/50",
  },
};

function CategoryIcon({ category }: { category: "All" | CalendarEventCategory }) {
  const cls = "h-3.5 w-3.5 shrink-0";
  switch (category) {
    case "Academic":
      return <BookOpen className={cls} aria-hidden="true" />;
    case "Exam":
      return <GraduationCap className={cls} aria-hidden="true" />;
    case "Islamic":
      return <Moon className={cls} aria-hidden="true" />;
    case "Sports & Events":
      return <Trophy className={cls} aria-hidden="true" />;
    case "Holiday":
      return <Sun className={cls} aria-hidden="true" />;
    default:
      return <CalendarIcon className={cls} aria-hidden="true" />;
  }
}

function triggerIcsDownload(filename: string, icsContent: string) {
  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function CalendarExplorer({
  initialStatus,
  initialHijriDate,
  initialGregorianDate,
  initialNextEvent,
}: CalendarExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | CalendarEventCategory>("All");
  const [liveSnapshot, setLiveSnapshot] = useState({
    status: initialStatus,
    hijriDate: initialHijriDate,
    gregorianDate: initialGregorianDate,
    nextEvent: initialNextEvent,
  });
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const { status, hijriDate, gregorianDate, nextEvent } = liveSnapshot;

  // Sync live browser clock after hydration so static builds always display today's Hijri & term status
  useEffect(() => {
    const syncClock = () => {
      const now = new Date();
      setLiveSnapshot({
        status: getAcademicStatus(now),
        hijriDate: getHijriDate(now),
        gregorianDate: getGregorianDate(now),
        nextEvent: getNextUpcomingEvent(now),
      });
    };

    const immediateTimer = window.setTimeout(syncClock, 0);
    const hourlyInterval = window.setInterval(syncClock, 60 * 60 * 1000);

    return () => {
      window.clearTimeout(immediateTimer);
      window.clearInterval(hourlyInterval);
    };
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: ALL_CALENDAR_EVENTS.length };
    for (const ev of ALL_CALENDAR_EVENTS) {
      counts[ev.category] = (counts[ev.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredTerms = useMemo(() => {
    return CALENDAR_TERMS.map((term) => ({
      ...term,
      events:
        selectedCategory === "All"
          ? term.events
          : term.events.filter((ev) => ev.category === selectedCategory),
    }));
  }, [selectedCategory]);

  const totalMatchingEvents = useMemo(
    () => filteredTerms.reduce((acc, term) => acc + term.events.length, 0),
    [filteredTerms]
  );

  const handleDownloadEvent = (event: CalendarEvent) => {
    const content = generateEventIcs(event);
    triggerIcsDownload(`precious-sprouts-${event.id}.ics`, content);
    setDownloadedId(event.id);
    window.setTimeout(() => {
      setDownloadedId((current) => (current === event.id ? null : current));
    }, 2200);
  };

  const handleDownloadTerm = (term: TermCalendarGroup) => {
    const content = generateTermIcs(term.name, term.events);
    triggerIcsDownload(`precious-sprouts-${term.id}-2026-2027.ics`, content);
    const key = `term-${term.id}`;
    setDownloadedId(key);
    window.setTimeout(() => {
      setDownloadedId((current) => (current === key ? null : current));
    }, 2200);
  };

  const handleDownloadFullSession = () => {
    const content = generateTermIcs("Full Academic Session", ALL_CALENDAR_EVENTS);
    triggerIcsDownload("precious-sprouts-calendar-2026-2027.ics", content);
    setDownloadedId("full-session");
    window.setTimeout(() => {
      setDownloadedId((current) => (current === "full-session" ? null : current));
    }, 2200);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="section-pad mx-auto max-w-7xl">
      {/* Print-Only Official School Letterhead */}
      <div className="mb-6 hidden border-b-2 border-primary pb-4 print:block">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <SchoolCrest className="h-14 w-14" />
            <div>
              <p className="font-headline text-xl font-bold text-primary">
                {SITE_CONFIG.name}
              </p>
              <p className="text-xs font-semibold text-on-surface-variant">
                {SITE_CONFIG.mottoExpanded} · {SITE_CONFIG.address.short}
              </p>
              <p className="text-xs text-on-surface-variant">
                Tel: {SITE_CONFIG.contact.phoneDisplay} · Email: {SITE_CONFIG.contact.email}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs font-bold uppercase tracking-widest text-gold-text">
              Official Academic Calendar
            </p>
            <p className="font-headline text-lg font-bold text-primary">
              {ACADEMIC_SESSION.label} Session
            </p>
            <p className="text-xs font-semibold text-sky-deep">
              Theme: {ACADEMIC_SESSION.theme}
            </p>
          </div>
        </div>
      </div>

      {/* Session Theme Banner + Live Status & Hijri Date Strip */}
      <div className="relative overflow-hidden rounded-3xl bg-primary-deep p-5 text-white shadow-xl shadow-primary/20 sm:rounded-[2.25rem] sm:p-8 lg:p-10">
        <div
          aria-hidden="true"
          className="no-print pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="no-print pointer-events-none absolute -bottom-24 left-12 h-56 w-56 rounded-full bg-sky/15 blur-3xl"
        />

        <div className="relative z-10 grid gap-5 sm:gap-6 lg:grid-cols-12 lg:items-center">
          {/* Theme Callout */}
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-white/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.18em] text-gold-light sm:px-3.5 sm:text-[11px]">
              <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{ACADEMIC_SESSION.label} Academic Session Theme</span>
            </div>
            <h2 className="mt-3 font-headline text-2xl font-bold tracking-wide text-white sm:text-4xl">
              &ldquo;{ACADEMIC_SESSION.theme}&rdquo;
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-sky-100/90">
              Celebrating unity, compassion, and excellence across every child entrusted to
              Precious Sprouts Schools. Islamic festival dates remain subject to official
              crescent moon sighting.
            </p>
          </div>

          {/* Live Academic Status & Dual Calendar Strip */}
          <div className="grid min-w-0 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
              <div className="flex items-center gap-2.5">
                <span
                  className={`pulse-ring relative inline-flex h-2.5 w-2.5 rounded-full ${
                    status.isInSession
                      ? "bg-sky text-sky"
                      : "bg-gold-light text-gold-light"
                  }`}
                  aria-hidden="true"
                />
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold-light">
                  Live School Status
                </span>
              </div>
              <p className="mt-1.5 font-headline text-base font-bold text-white">
                {status.statusLabel}
              </p>
              <p className="mt-0.5 text-xs text-sky-100/85">{status.nextMilestone}</p>
            </div>

            <div className="rounded-2xl border border-gold/30 bg-white/5 p-4 backdrop-blur-xs">
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-sky">
                <span className="inline-flex items-center gap-1.5">
                  <Moon className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
                  Hijri &amp; Gregorian Date
                </span>
                <span
                  dir="rtl"
                  lang="ar"
                  className="font-arabic text-sm font-normal text-gold-light"
                >
                  {SITE_CONFIG.arabicMotto}
                </span>
              </div>
              <p className="mt-1.5 text-sm font-bold text-white">{hijriDate}</p>
              <p className="mt-0.5 text-xs text-sky-100/80">{gregorianDate}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Live "Coming Up Next" Spotlight Card */}
      {nextEvent ? (
        <div className="mt-6 rounded-3xl border-2 border-gold/45 bg-surface-lowest p-4 shadow-md shadow-primary/5 sm:mt-7 sm:rounded-[2rem] sm:p-7">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex min-w-0 items-start gap-3.5 sm:gap-4">
              <div className="flex h-14 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-primary text-center text-white shadow-sm">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gold-light">
                  Next
                </span>
                <span className="mt-0.5 text-xs font-extrabold leading-tight">
                  {nextEvent.dateLabel}
                </span>
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-fixed px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-sky-deep">
                    Coming Up Next
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                      CATEGORY_STYLES[nextEvent.category].badge
                    }`}
                  >
                    <CategoryIcon category={nextEvent.category} />
                    <span>{nextEvent.category}</span>
                  </span>
                </div>
                <h3 className="mt-2 font-headline text-lg font-bold text-primary sm:text-2xl">
                  {nextEvent.title}
                </h3>
                <p className="mt-1 text-sm text-on-surface-variant">
                  {nextEvent.description}
                </p>
              </div>
            </div>

            <div className="no-print flex shrink-0 flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleDownloadEvent(nextEvent)}
                className="btn-asymmetric btn-press inline-flex w-full items-center justify-center gap-2 bg-primary px-5 py-3 text-xs font-bold text-white shadow-md shadow-primary/20 hover:bg-primary-container sm:w-auto sm:text-sm"
              >
                {downloadedId === nextEvent.id ? (
                  <>
                    <Check className="h-4 w-4 text-gold-light" aria-hidden="true" />
                    <span>Saved .ics!</span>
                  </>
                ) : (
                  <>
                    <CalendarPlus className="h-4 w-4 text-gold-light" aria-hidden="true" />
                    <span>Add to Calendar (.ics)</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Filter Pills + Export / Print Toolbar (Hidden on Print) */}
      <div className="no-print glass mt-6 rounded-3xl p-4 shadow-xs sm:mt-8 sm:rounded-[2rem] sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Swipeable horizontal pill strip on mobile, wrap on tablet+ */}
          <div
            role="group"
            aria-label="Filter academic calendar events by category"
            className="flex items-center gap-2 overflow-x-auto pb-1.5 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:overflow-visible sm:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {CALENDAR_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              const count = categoryCounts[category] ?? 0;
              const activeClass =
                category === "All"
                  ? "border-primary bg-primary text-white shadow-md shadow-primary/20"
                  : `${CATEGORY_STYLES[category].activePill} shadow-sm`;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isActive}
                  className={`btn-press inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-bold transition-all sm:px-3.5 sm:py-2 sm:text-sm ${
                    isActive
                      ? activeClass
                      : "border-outline-variant bg-surface-lowest text-on-surface-variant hover:border-primary/40 hover:text-primary"
                  }`}
                >
                  <CategoryIcon category={category} />
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      isActive ? "bg-black/15" : "bg-surface-low text-on-surface-variant"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={handleDownloadFullSession}
              className="btn-press inline-flex items-center justify-center gap-2 rounded-full border border-primary/25 bg-surface-lowest px-3.5 py-2.5 text-xs font-bold text-primary transition-colors hover:border-primary hover:bg-primary-fixed/40 sm:px-4 sm:py-2"
            >
              {downloadedId === "full-session" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-sky-deep" aria-hidden="true" />
                  <span>Full Year Saved</span>
                </>
              ) : (
                <>
                  <Download className="h-3.5 w-3.5 text-sky-deep" aria-hidden="true" />
                  <span>Full Year (.ics)</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="btn-asymmetric btn-press inline-flex items-center justify-center gap-2 bg-gold px-3.5 py-2.5 text-xs font-bold text-primary-deep shadow-sm hover:bg-gold-light sm:px-4 sm:py-2"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print Calendar</span>
            </button>
          </div>
        </div>

        <p aria-live="polite" className="mt-3 text-xs text-on-surface-variant">
          Displaying <span className="font-bold text-primary">{totalMatchingEvents}</span>{" "}
          scheduled milestone{totalMatchingEvents === 1 ? "" : "s"} across the 3 terms of the{" "}
          {ACADEMIC_SESSION.label} academic year. Tap any{" "}
          <span className="font-semibold text-primary">.ics</span> button to import into Apple
          Calendar, Google Calendar, or Outlook.
        </p>
      </div>

      {/* Color-Coded 3-Term Grid: Normal Blue → Sky Blue → Deep Blue + Warm Gold */}
      <div className="mt-8 grid gap-6 sm:mt-10 sm:gap-8 lg:grid-cols-3 lg:items-start">
        {filteredTerms.map((term) => {
          const accent = TERM_STYLE_BY_ID[term.id];
          const isCurrentTerm = status.currentTermId === term.id;
          const termDownloadKey = `term-${term.id}`;
          const fullTermSource =
            CALENDAR_TERMS.find((item) => item.id === term.id) ?? term;

          return (
            <div
              key={term.id}
              className={`flex min-w-0 flex-col overflow-hidden rounded-3xl border bg-surface-lowest shadow-sm sm:rounded-[2rem] ${accent.border}`}
            >
              {/* Term Header */}
              <div className={`p-5 sm:p-6 ${accent.headerBg}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${accent.pillBg}`}
                      >
                        {term.id === "term-1"
                          ? "Term 01"
                          : term.id === "term-2"
                            ? "Term 02"
                            : "Term 03"}
                      </span>
                      {isCurrentTerm ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-gold px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-deep">
                          In Session
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-2.5 font-headline text-2xl font-bold text-white">
                      {term.name}
                    </h3>
                    <p className={`mt-1 text-xs font-semibold ${accent.headerSubtext}`}>
                      {term.dateRange}
                    </p>
                  </div>
                </div>

                {/* One-Click Full-Term ICS Export */}
                <div className="no-print mt-4 flex items-center justify-between gap-2 border-t border-white/15 pt-3.5">
                  <span className="text-[11px] font-medium text-white/90">
                    {term.events.length} visible · {fullTermSource.events.length} total
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDownloadTerm(fullTermSource)}
                    className="btn-press inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-xs transition-colors hover:bg-white/25"
                    aria-label={`Download ${term.name} full calendar (.ics)`}
                  >
                    {downloadedId === termDownloadKey ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
                        <span>Term Saved!</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Download Term (.ics)</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Term Event List */}
              <div className="divide-y divide-outline-variant/65 p-4 sm:p-5">
                {term.events.length === 0 ? (
                  <p className="py-6 text-center text-xs text-on-surface-variant">
                    No <span className="font-semibold text-primary">{selectedCategory}</span>{" "}
                    entries scheduled in {term.name}.
                  </p>
                ) : (
                  term.events.map((ev) => {
                    const catStyle = CATEGORY_STYLES[ev.category];
                    const isNext = nextEvent?.id === ev.id;
                    const isSaved = downloadedId === ev.id;

                    return (
                      <article
                        key={ev.id}
                        className={`py-4 first:pt-1 last:pb-1 ${
                          isNext
                            ? "-mx-2.5 rounded-2xl border border-gold/45 bg-[#FDF6E3]/80 px-2.5 sm:-mx-3 sm:px-3"
                            : ""
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex shrink-0 items-center rounded-lg border px-2.5 py-1 text-[11px] font-extrabold ${accent.dateChip}`}
                          >
                            {ev.dateLabel}
                          </span>

                          <div className="flex items-center gap-1.5">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${catStyle.badge}`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${catStyle.dot}`}
                                aria-hidden="true"
                              />
                              <span>{ev.category}</span>
                            </span>

                            <button
                              type="button"
                              onClick={() => handleDownloadEvent(ev)}
                              title={`Download ${ev.title} (.ics)`}
                              aria-label={`Add ${ev.title} (${ev.dateLabel}) to calendar (.ics)`}
                              className="no-print btn-press inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-outline-variant bg-surface-lowest text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white sm:h-8 sm:w-8"
                            >
                              {isSaved ? (
                                <Check className="h-4 w-4 text-sky-deep" aria-hidden="true" />
                              ) : (
                                <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                              )}
                            </button>
                          </div>
                        </div>

                        <h4 className="mt-2.5 font-headline text-base font-bold leading-snug text-primary">
                          {ev.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-on-surface-variant">
                          {ev.description}
                        </p>
                      </article>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Calendar Notes Footer */}
      <div className="mt-8 rounded-3xl border border-outline-variant bg-surface-low/80 p-5 text-xs leading-relaxed text-on-surface-variant sm:mt-10 sm:p-6">
        <p className="font-bold text-primary">Important Calendar Notes for Parents &amp; Guardians</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>
            Islamic holiday observances (Ramadan start, I&apos;tikaf, Eid al-Fitr, and Eid al-Adha)
            follow official crescent sighting announcements and may adjust by 1–2 days.
          </li>
          <li>
            School Resource &amp; Account offices open one week ahead of term resumption for
            uniform collection, booklists, and bursary support.
          </li>
          <li>
            Boarding students check in on Sunday afternoon preceding each term&apos;s Monday
            resumption unless otherwise communicated via the school office.
          </li>
        </ul>
      </div>
    </section>
  );
}
