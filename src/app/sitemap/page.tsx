import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Calendar,
  Compass,
  FileCode2,
  Newspaper,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { SITEMAP_GROUPS } from "@/data/navigation";
import { NEWS_ARTICLES } from "@/data/news";
import { SITE_CONFIG, SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Sitemap",
  description:
    "Browse the complete HTML sitemap of Precious Sprouts Schools, Ikotun, Lagos — every academic page, admissions resource, printable guide, school news story, plus XML sitemap and llms.txt endpoints.",
  alternates: {
    canonical: `${SITE_URL}/sitemap`,
  },
  openGraph: {
    title: "Sitemap | Precious Sprouts Schools",
    description:
      "Complete directory of all pages, printable family resources, and published school stories on Precious Sprouts Schools.",
    url: `${SITE_URL}/sitemap`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [
      {
        url: `${SITE_URL}${SITE_CONFIG.art.ogBanner}`,
        width: 1200,
        height: 630,
        alt: "Precious Sprouts Schools Website Sitemap",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sitemap | Precious Sprouts Schools",
    description:
      "Navigate every page, printable resource, and campus news story on Precious Sprouts Schools.",
    images: [`${SITE_URL}${SITE_CONFIG.art.ogBanner}`],
  },
};

export default function HtmlSitemapPage() {
  const breadcrumbSchema = buildBreadcrumbSchema(SITE_URL, [
    { name: "Home", path: "/" },
    { name: "Sitemap", path: "/sitemap" },
  ]);

  const totalCorePages = SITEMAP_GROUPS.reduce(
    (sum, group) => sum + group.links.length,
    0
  );

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <PageHero
        eyebrow={`Complete Directory · ${totalCorePages + NEWS_ARTICLES.length} Pages & Stories`}
        title="Website"
        titleAccent="Sitemap"
        subtitle="Quickly jump to any wing, admissions tool, printable parent guide, legal policy, or published campus story across Precious Sprouts Schools."
        arabicWatermark="خريطة الموقع"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Sitemap" },
        ]}
      />

      <section className="section-pad mx-auto max-w-7xl space-y-8 sm:space-y-12">
        {/* Grouped Core Pages, Admissions & Resources (Strict 2-Blue + 1-Gold accents) */}
        <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
          {SITEMAP_GROUPS.map((group, idx) => {
            const accentBar =
              idx === 0
                ? "bg-primary"
                : idx === 1
                  ? "bg-sky-deep"
                  : "bg-gold";

            return (
              <div
                key={group.category}
                className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-outline-variant bg-surface-lowest shadow-xs sm:rounded-[2rem]"
              >
                <div className="border-b border-outline-variant/80 bg-surface px-5 py-4 sm:px-6 sm:py-5">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 rounded-full ${accentBar}`}
                    />
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-text">
                      {group.links.length} Pages
                    </span>
                  </div>
                  <h2 className="mt-1.5 font-headline text-xl font-bold text-primary sm:text-2xl">
                    {group.category}
                  </h2>
                </div>

                <ul className="divide-y divide-outline-variant/60 p-5 sm:p-6">
                  {group.links.map((item) => (
                    <li key={item.href} className="py-3 first:pt-0 last:pb-0 sm:py-3.5">
                      <Link
                        href={item.href}
                        className="group flex items-start justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <span className="font-headline text-base font-bold text-primary transition-colors group-hover:text-sky-deep">
                            {item.label}
                          </span>
                          {item.description ? (
                            <p className="mt-0.5 text-xs leading-relaxed text-on-surface-variant">
                              {item.description}
                            </p>
                          ) : null}
                        </div>
                        <ArrowRight
                          className="mt-1 h-4 w-4 shrink-0 text-on-surface-variant transition-transform group-hover:translate-x-1 group-hover:text-primary"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Dynamically Listed News & Stories Archive */}
        <div className="overflow-hidden rounded-3xl border border-outline-variant bg-surface-lowest shadow-xs sm:rounded-[2rem]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant/80 bg-surface px-5 py-4 sm:px-8 sm:py-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-fixed text-primary">
                <Newspaper className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-text">
                  Dynamic Archive · {NEWS_ARTICLES.length} Published Stories
                </p>
                <h2 className="font-headline text-xl font-bold text-primary sm:text-2xl">
                  News &amp; Campus Stories
                </h2>
              </div>
            </div>

            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-sky-deep"
            >
              <span>Open News Explorer</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <ul className="grid gap-4 p-5 sm:grid-cols-2 sm:p-8 lg:grid-cols-3">
            {NEWS_ARTICLES.map((article) => (
              <li key={article.slug} className="min-w-0">
                <Link
                  href={`/news/${article.slug}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-outline-variant/80 bg-surface p-4 transition-all hover:border-primary/40 hover:bg-surface-lowest hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                      <span className="rounded-full bg-primary-fixed px-2.5 py-0.5 text-primary">
                        {article.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-on-surface-variant">
                        <Calendar className="h-3 w-3" aria-hidden="true" />
                        <time dateTime={article.date}>{article.dateLabel}</time>
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-headline text-base font-bold leading-snug text-primary group-hover:text-sky-deep">
                      {article.title}
                    </h3>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 break-all text-xs font-bold text-sky-deep group-hover:text-primary">
                    <span>/news/{article.slug}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Machine-Readable Discovery Endpoints (/sitemap.xml & /llms.txt) */}
        <div className="rounded-3xl border border-primary/15 bg-primary-deep p-5 text-white shadow-xl shadow-primary/15 sm:rounded-[2rem] sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-gold-light">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Search Engine &amp; AI Discovery</span>
              </div>
              <h2 className="mt-3 font-headline text-xl font-bold text-white sm:text-2xl">
                Machine-Readable Indexes
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-sky-100/90">
                Direct structured indexes maintained for search engines, directory crawlers,
                and AI assistants seeking verified facts about {SITE_CONFIG.name}.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="/sitemap.xml"
                className="btn-asymmetric btn-press inline-flex items-center gap-2 bg-gold px-5 py-3 text-xs font-bold text-primary-deep shadow-md hover:bg-gold-light"
              >
                <FileCode2 className="h-4 w-4" aria-hidden="true" />
                <span>View /sitemap.xml</span>
              </a>
              <a
                href="/llms.txt"
                className="btn-press inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-xs font-bold text-white backdrop-blur-xs hover:bg-white/20"
              >
                <Bot className="h-4 w-4 text-gold-light" aria-hidden="true" />
                <span>View /llms.txt</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Need Personal Assistance?"
        title="Still Looking for"
        titleAccent="Something Specific?"
        description="Speak directly with our Ikotun school office for admissions guidance, boarding availability, or parent support."
        primaryAction={{ label: "Contact Campus Office", href: "/contact" }}
        secondaryAction={{ label: "Start Admission Enquiry", href: "/admissions" }}
      />
    </>
  );
}
