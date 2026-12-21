import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Share2,
  Sparkles,
  User,
} from "lucide-react";
import CtaBand from "@/components/ui/CtaBand";
import JsonLd, {
  buildBreadcrumbSchema,
  buildNewsArticleSchema,
} from "@/components/seo/JsonLd";
import {
  getArticleBySlug,
  getRelatedArticles,
  NEWS_ARTICLES,
  type NewsCategory,
} from "@/data/news";
import { SITE_CONFIG, SITE_URL } from "@/data/site";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

const CATEGORY_PILL_STYLES: Record<NewsCategory, string> = {
  Achievement: "bg-gold/20 text-gold-text border-gold/40",
  Events: "bg-primary-fixed text-primary border-primary/20",
  Excursion: "bg-secondary-soft text-secondary border-secondary/25",
  "Islamic Calendar": "bg-primary-deep text-gold-light border-gold/30",
  Admissions: "bg-sky/25 text-sky-deep border-sky-deep/25",
};

export function generateStaticParams() {
  return NEWS_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Story Not Found",
      description: "The requested school news story could not be found.",
    };
  }

  const canonicalUrl = `${SITE_URL}/news/${article.slug}`;
  const coverImageUrl = `${SITE_URL}${article.coverImage}`;

  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${article.title} | ${SITE_CONFIG.name}`,
      description: article.excerpt,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type: "article",
      publishedTime: `${article.date}T09:00:00Z`,
      authors: [article.author],
      images: [
        {
          url: coverImageUrl,
          width: 1200,
          height: 900,
          alt: article.coverAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [coverImageUrl],
    },
  };
}

export default async function NewsArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedArticles(article.slug, 3);
  const articleUrl = `${SITE_URL}/news/${article.slug}`;
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `${article.title} — Read this story from Precious Sprouts Schools, Ikotun, Lagos:\n${articleUrl}`
  )}`;

  const articleSchema = buildNewsArticleSchema({
    siteUrl: SITE_URL,
    slug: article.slug,
    headline: article.title,
    description: article.excerpt,
    datePublished: `${article.date}T09:00:00Z`,
    authorName: article.author,
    imagePath: article.coverImage,
    schoolName: SITE_CONFIG.name,
  });

  const breadcrumbSchema = buildBreadcrumbSchema(SITE_URL, [
    { name: "Home", path: "/" },
    { name: "News & Stories", path: "/news" },
    { name: article.title, path: `/news/${article.slug}` },
  ]);

  const categoryStyle =
    CATEGORY_PILL_STYLES[article.category] ??
    "bg-primary-fixed text-primary border-primary/20";

  return (
    <>
      <JsonLd data={[articleSchema, breadcrumbSchema]} />

      {/* Editorial Article Header */}
      <article className="bg-surface pb-16 pt-28 sm:pt-32 lg:pt-36">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          {/* Breadcrumbs & Back Link */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-on-surface-variant">
                <li>
                  <Link href="/" className="transition-colors hover:text-primary">
                    Home
                  </Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5 text-on-surface-variant/60" aria-hidden="true" />
                  <Link href="/news" className="transition-colors hover:text-primary">
                    News &amp; Stories
                  </Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5 text-on-surface-variant/60" aria-hidden="true" />
                  <span aria-current="page" className="font-bold text-primary">
                    {article.category}
                  </span>
                </li>
              </ol>
            </nav>

            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface-lowest px-3.5 py-1.5 text-xs font-bold text-primary transition-colors hover:border-primary hover:bg-primary-fixed/40"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All News</span>
            </Link>
          </div>

          {/* Category Pill & Headline */}
          <header className="mt-7">
            <span
              className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${categoryStyle}`}
            >
              {article.category}
            </span>

            <h1 className="mt-4 font-headline text-3xl font-bold leading-[1.15] tracking-tight text-primary sm:text-4xl lg:text-[2.85rem]">
              {article.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-on-surface-variant sm:text-lg">
              {article.excerpt}
            </p>

            {/* Metadata & Share Bar */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-outline-variant/80 py-4">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-on-surface-variant sm:text-sm">
                <span className="inline-flex items-center gap-2 text-primary">
                  <User className="h-4 w-4 text-sky-deep" aria-hidden="true" />
                  <span>{article.author}</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gold-text" aria-hidden="true" />
                  <time dateTime={article.date}>{article.dateLabel}</time>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-secondary" aria-hidden="true" />
                  <span>{article.readTime}</span>
                </span>
              </div>

              <a
                href={whatsappShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-secondary-light"
              >
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Share on WhatsApp</span>
              </a>
            </div>
          </header>

          {/* Hero Cover Photo */}
          <figure className="mt-8">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2.25rem] border-4 border-surface-lowest bg-surface-low shadow-xl shadow-primary/10">
              <Image
                src={article.coverImage}
                alt={article.coverAlt}
                fill
                priority
                sizes="(max-width: 896px) 94vw, 832px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-center text-xs text-on-surface-variant">
              {article.coverAlt}
            </figcaption>
          </figure>

          {/* Key Highlights Callout Box */}
          {article.highlights.length > 0 ? (
            <section
              aria-labelledby="story-highlights-heading"
              className="mt-10 rounded-[2rem] border border-gold/40 bg-surface-lowest p-6 shadow-xs sm:p-8"
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-text">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <h2 id="story-highlights-heading">Key Highlights</h2>
              </div>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {article.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-on-surface"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-secondary"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {/* Multi-Paragraph Editorial Body */}
          <div className="mt-10 space-y-6 text-base leading-[1.85] text-on-surface sm:text-[1.075rem]">
            {article.body.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? "first-letter:float-left first-letter:mr-3 first-letter:font-headline first-letter:text-5xl first-letter:font-bold first-letter:leading-[0.9] first-letter:text-primary"
                    : ""
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Additional Campus Gallery Photos */}
          {article.galleryImages && article.galleryImages.length > 0 ? (
            <section
              aria-labelledby="story-gallery-heading"
              className="mt-12 border-t border-outline-variant/80 pt-10"
            >
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-text">
                    Photo Moments
                  </p>
                  <h2
                    id="story-gallery-heading"
                    className="mt-1 font-headline text-2xl font-bold text-primary"
                  >
                    More Snapshots from This Story
                  </h2>
                </div>
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-deep hover:text-primary"
                >
                  <span>Browse Full Campus Gallery</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div
                className={`mt-6 grid gap-5 ${
                  article.galleryImages.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"
                }`}
              >
                {article.galleryImages.map((photo) => (
                  <figure
                    key={photo.src}
                    className="overflow-hidden rounded-3xl border border-outline-variant/80 bg-surface-lowest shadow-xs"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-low">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 280px"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="p-3.5 text-xs leading-relaxed text-on-surface-variant">
                      {photo.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          ) : null}

          {/* Bottom Share & Back Navigation Strip */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-[1.75rem] border border-primary/15 bg-primary-fixed/40 p-5 sm:p-6">
            <div>
              <p className="font-headline text-lg font-bold text-primary">
                Share this story with fellow parents
              </p>
              <p className="mt-0.5 text-xs text-on-surface-variant">
                Precious Sprouts Schools · {SITE_CONFIG.motto}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={whatsappShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-asymmetric btn-press inline-flex items-center gap-2 bg-secondary px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-secondary-light"
              >
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Share via WhatsApp</span>
              </a>
              <Link
                href="/news"
                className="btn-press inline-flex items-center gap-2 rounded-full border border-primary/25 bg-surface-lowest px-5 py-2.5 text-xs font-bold text-primary hover:border-primary"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to News</span>
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles Section */}
      {relatedArticles.length > 0 ? (
        <section
          aria-labelledby="related-articles-heading"
          className="border-t border-outline-variant/70 bg-surface-low/60 px-5 py-16 sm:px-8 lg:px-16"
        >
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-text">
                  Keep Reading
                </p>
                <h2
                  id="related-articles-heading"
                  className="mt-1 font-headline text-3xl font-bold text-primary"
                >
                  Related School Stories
                </h2>
              </div>
              <Link
                href="/news"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-sky-deep"
              >
                <span>View All Stories</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {relatedArticles.map((related) => (
                <article
                  key={related.slug}
                  className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-outline-variant/80 bg-surface-lowest shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10"
                >
                  <Link
                    href={`/news/${related.slug}`}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-surface-low"
                  >
                    <Image
                      src={related.coverImage}
                      alt={related.coverAlt}
                      fill
                      sizes="(max-width: 768px) 92vw, 30vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-surface-lowest/90 px-3 py-1 text-[11px] font-bold text-primary shadow-xs">
                      {related.category}
                    </span>
                  </Link>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-medium text-on-surface-variant">
                      <time dateTime={related.date}>{related.dateLabel}</time> · {related.readTime}
                    </p>
                    <h3 className="mt-2 font-headline text-lg font-bold leading-snug text-primary group-hover:text-sky-deep">
                      <Link href={`/news/${related.slug}`}>{related.title}</Link>
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-on-surface-variant">
                      {related.excerpt}
                    </p>
                    <Link
                      href={`/news/${related.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-sky-deep"
                    >
                      <span>Read Story</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand
        eyebrow="Admissions Open · 2026/2027"
        title="Experience Precious Sprouts"
        titleAccent="In Person"
        description="Book a guided tour of our Ikotun campus, meet our leadership team, and discover how we nurture confident, faith-grounded young leaders."
        primaryAction={{ label: "Start Admission Inquiry", href: "/admissions" }}
        secondaryAction={{ label: "View School Calendar", href: "/calendar" }}
      />
    </>
  );
}
