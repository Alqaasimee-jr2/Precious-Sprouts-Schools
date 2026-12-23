"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  ClipboardList,
  Clock,
  ExternalLink,
  MessageCircle,
  Search,
  Shirt,
  Sparkles,
  User,
  Wallet,
  X,
} from "lucide-react";
import {
  NEWS_CATEGORIES,
  type NewsArticle,
  type NewsCategory,
  type SchoolNotice,
} from "@/data/news";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/site";

export interface NewsExplorerProps {
  articles: NewsArticle[];
  notices: SchoolNotice[];
}

const CATEGORY_BADGE_STYLES: Record<NewsCategory, string> = {
  Achievement: "bg-[#FDF6E3] text-gold-text border-gold/45",
  Events: "bg-primary-fixed text-primary border-primary/20",
  Excursion: "bg-primary-fixed/80 text-sky-deep border-sky-deep/30",
  "Islamic Calendar": "bg-primary-deep text-gold-light border-gold/35",
  Admissions: "bg-primary text-white border-primary",
};

function NoticeIcon({ icon }: { icon: SchoolNotice["icon"] }) {
  const iconClass = "h-4 w-4 shrink-0";
  switch (icon) {
    case "calendar":
      return <Calendar className={iconClass} aria-hidden="true" />;
    case "clipboard":
      return <ClipboardList className={iconClass} aria-hidden="true" />;
    case "shirt":
      return <Shirt className={iconClass} aria-hidden="true" />;
    case "wallet":
      return <Wallet className={iconClass} aria-hidden="true" />;
  }
}

export default function NewsExplorer({ articles, notices }: NewsExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | NewsCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: articles.length };
    for (const article of articles) {
      counts[article.category] = (counts[article.category] ?? 0) + 1;
    }
    return counts;
  }, [articles]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === "All" || article.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        article.title,
        article.excerpt,
        article.category,
        article.author,
        article.dateLabel,
        ...article.highlights,
        ...article.body,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [articles, selectedCategory, searchQuery]);

  const hasActiveFilters = selectedCategory !== "All" || searchQuery.trim().length > 0;

  const resetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
  };

  return (
    <section className="section-pad mx-auto max-w-7xl">
      {/* Search & Category Filter Toolbar */}
      <div className="glass rounded-3xl p-4 shadow-sm sm:rounded-[2rem] sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Filter Pills — clean horizontal scroll on mobile, wrap on tablet+ */}
          <div
            role="group"
            aria-label="Filter news stories by category"
            className="flex items-center gap-2 overflow-x-auto pb-1.5 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:overflow-visible sm:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {NEWS_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              const count = categoryCounts[category] ?? 0;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isActive}
                  className={`btn-press inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-bold transition-all sm:gap-2 sm:px-4 sm:py-2 sm:text-sm ${
                    isActive
                      ? "border-primary bg-primary text-on-primary shadow-md shadow-primary/20"
                      : "border-outline-variant bg-surface-lowest text-on-surface-variant hover:border-primary/40 hover:text-primary"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold sm:px-2 sm:text-[11px] ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-surface-low text-on-surface-variant"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Live Search Input */}
          <div className="relative w-full lg:w-80">
            <label htmlFor="news-search-input" className="sr-only">
              Search school stories and announcements
            </label>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-on-surface-variant/70"
              aria-hidden="true"
            />
            <input
              id="news-search-input"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search stories, trips, Ramadan..."
              className="w-full rounded-full border border-outline-variant bg-surface-lowest py-2.5 pl-11 pr-10 text-sm text-on-surface placeholder:text-on-surface-variant/65 transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-on-surface-variant transition-colors hover:bg-surface-low hover:text-primary"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>

        {/* Status Announcement Bar */}
        <div
          aria-live="polite"
          className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-outline-variant/60 pt-3 text-xs text-on-surface-variant"
        >
          <p>
            Showing{" "}
            <span className="font-bold text-primary">{filteredArticles.length}</span> of{" "}
            <span className="font-semibold text-on-surface">{articles.length}</span> school
            stories
            {selectedCategory !== "All" ? (
              <>
                {" "}
                in <span className="font-semibold text-primary">{selectedCategory}</span>
              </>
            ) : null}
            {searchQuery.trim() ? (
              <>
                {" "}
                matching &ldquo;<span className="font-semibold text-primary">{searchQuery.trim()}</span>&rdquo;
              </>
            ) : null}
          </p>
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={resetFilters}
              className="font-bold text-sky-deep underline-offset-4 hover:underline"
            >
              Reset filters
            </button>
          ) : null}
        </div>
      </div>

      {/* Main Content Grid: Articles + Current Notices Sidebar */}
      <div className="mt-8 grid gap-8 sm:mt-10 lg:grid-cols-12 lg:items-start lg:gap-10">
        {/* Articles Column */}
        <div className="min-w-0 lg:col-span-8">
          {filteredArticles.length === 0 ? (
            <div className="rounded-3xl border border-outline-variant bg-surface-lowest p-7 text-center shadow-xs sm:rounded-[2rem] sm:p-10">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-fixed text-primary">
                <Search className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-headline text-2xl font-bold text-primary">
                No matching stories found
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-on-surface-variant">
                We could not find any news stories matching your current search or category
                filter. Try clearing your filter to browse all campus highlights.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="btn-asymmetric btn-press mt-6 inline-flex items-center gap-2 bg-primary px-6 py-3 text-sm font-bold text-on-primary shadow-md hover:bg-primary-container"
              >
                <span>Show All Stories</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 sm:gap-7">
              {filteredArticles.map((article, index) => {
                const isLead = index === 0 && !hasActiveFilters;
                const badgeClass =
                  CATEGORY_BADGE_STYLES[article.category] ??
                  "bg-primary-fixed text-primary border-primary/20";

                return (
                  <article
                    key={article.slug}
                    className={`group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-outline-variant/80 bg-surface-lowest shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 sm:rounded-[2rem] ${
                      isLead ? "sm:col-span-2 lg:grid lg:grid-cols-12" : ""
                    }`}
                  >
                    {/* Cover Image */}
                    <Link
                      href={`/news/${article.slug}`}
                      className={`relative block overflow-hidden bg-surface-low ${
                        isLead
                          ? "aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:min-h-[21rem]"
                          : "aspect-[16/11]"
                      }`}
                    >
                      <Image
                        src={article.coverImage}
                        alt={article.coverAlt}
                        fill
                        sizes={
                          isLead
                            ? "(max-width: 1024px) 94vw, 35vw"
                            : "(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 28vw"
                        }
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-primary-deep/65 via-primary-deep/15 to-transparent" />
                      <span
                        className={`absolute left-3.5 top-3.5 inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur-sm sm:left-4 sm:top-4 ${badgeClass}`}
                      >
                        {article.category}
                      </span>
                      {isLead ? (
                        <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-[11px] font-bold text-primary-deep shadow-xs sm:bottom-4 sm:left-4">
                          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                          Featured Story
                        </span>
                      ) : null}
                    </Link>

                    {/* Content Body */}
                    <div
                      className={`flex flex-1 flex-col p-4 sm:p-6 ${
                        isLead ? "justify-center lg:col-span-6 lg:p-8" : ""
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-on-surface-variant">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-sky-deep" aria-hidden="true" />
                          <time dateTime={article.date}>{article.dateLabel}</time>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-gold-text" aria-hidden="true" />
                          {article.readTime}
                        </span>
                      </div>

                      <h2
                        className={`mt-2.5 font-headline font-bold leading-snug text-primary transition-colors group-hover:text-sky-deep sm:mt-3 ${
                          isLead ? "text-xl sm:text-2xl lg:text-[1.65rem]" : "text-lg sm:text-xl"
                        }`}
                      >
                        <Link href={`/news/${article.slug}`}>{article.title}</Link>
                      </h2>

                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-on-surface-variant sm:mt-3">
                        {article.excerpt}
                      </p>

                      <div className="mt-4 flex items-center justify-between gap-3 border-t border-outline-variant/60 pt-3.5 sm:mt-5 sm:pt-4">
                        <span className="inline-flex min-w-0 items-center gap-1.5 text-xs font-medium text-on-surface-variant">
                          <User className="h-3.5 w-3.5 shrink-0 text-primary/70" aria-hidden="true" />
                          <span className="truncate">{article.author}</span>
                        </span>

                        <Link
                          href={`/news/${article.slug}`}
                          className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-primary transition-colors hover:text-sky-deep"
                        >
                          <span>Read Story</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* Highlighted Current School Notices Sidebar */}
        <aside
          aria-label="Current School Notices"
          className="min-w-0 space-y-6 lg:sticky lg:top-28 lg:col-span-4"
        >
          <div className="overflow-hidden rounded-3xl border border-primary/15 bg-primary-deep text-white shadow-xl shadow-primary/15 sm:rounded-[2rem]">
            <div className="border-b border-white/15 bg-gradient-to-r from-primary-deep to-primary px-5 py-5 sm:px-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-gold-light">
                <span className="h-2 w-2 rounded-full bg-gold-light" aria-hidden="true" />
                Notice Board
              </div>
              <h2 className="mt-3 font-headline text-xl font-bold text-white sm:text-2xl">
                Current School Notices
              </h2>
              <p className="mt-1 text-xs text-sky-100/85">
                2026/2027 Session · Key updates for Precious Sprouts parents
              </p>
            </div>

            <div className="divide-y divide-white/10 p-5 sm:p-6">
              {notices.map((notice) => (
                <div key={notice.id} className="py-4 first:pt-0 last:pb-0 sm:py-5">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-light">
                      <NoticeIcon icon={notice.icon} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="inline-block rounded-full bg-gold/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-light">
                        {notice.tag}
                      </span>
                      <h3 className="mt-1.5 font-headline text-base font-bold leading-snug text-white">
                        {notice.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-sky-100/85">
                        {notice.body}
                      </p>
                      <Link
                        href={notice.href}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-gold-light transition-colors hover:text-white"
                      >
                        <span>{notice.ctaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Parent Support Card — Sky & Normal Blue + Gold accent */}
          <div className="rounded-3xl border border-sky-deep/25 bg-primary-fixed/65 p-5 sm:rounded-[2rem] sm:p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-gold-light">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h3 className="font-headline text-lg font-bold text-primary">
                  Parent WhatsApp Desk
                </h3>
                <p className="text-xs text-on-surface-variant">
                  {SITE_CONFIG.contact.hours}
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">
              Need clarification on upcoming term dates, tuition schedules, or student
              enrolment? Message our Ikotun school office directly.
            </p>
            <a
              href={buildWhatsAppUrl(
                "As-salamu alaykum! I saw the News & Notices page on Precious Sprouts Schools and would like to make an enquiry."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-asymmetric btn-press mt-4 inline-flex w-full items-center justify-center gap-2 bg-primary px-5 py-3 text-sm font-bold text-white shadow-md hover:bg-primary-container"
            >
              <span>Message on WhatsApp</span>
              <ExternalLink className="h-4 w-4 text-gold-light" aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
