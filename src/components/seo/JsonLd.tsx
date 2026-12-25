import React from "react";

export interface JsonLdProps {
  data: Record<string, unknown> | Record<string, unknown>[];
}

export default function JsonLd({ data }: JsonLdProps) {
  const safeJson = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  );
}

export interface SchoolGraphInput {
  siteUrl: string;
  name: string;
  alternateName?: string;
  description: string;
  slogan?: string;
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  addressCountry?: string;
  latitude?: number;
  longitude?: number;
  telephone: string;
  email: string;
  logoPath?: string;
  imagePath?: string;
  sameAs?: string[];
  memberOf?: string;
  educationalLevels?: string[];
}

export function buildSchoolGraph(input: SchoolGraphInput): Record<string, unknown> {
  const baseUrl = input.siteUrl.replace(/\/$/, "");
  const schoolId = `${baseUrl}/#school`;
  const websiteId = `${baseUrl}/#website`;
  const logoUrl = `${baseUrl}${input.logoPath ?? "/icon.png"}`;
  const imageUrl = `${baseUrl}${input.imagePath ?? "/images/og-banner.jpg"}`;
  const memberOfName =
    input.memberOf ?? "League of Muslim School Proprietors (LEAMSP)";

  const schoolNode: Record<string, unknown> = {
    "@type": ["School", "EducationalOrganization"],
    "@id": schoolId,
    name: input.name,
    ...(input.alternateName ? { alternateName: input.alternateName } : {}),
    ...(input.slogan ? { slogan: input.slogan } : {}),
    url: baseUrl,
    logo: logoUrl,
    image: imageUrl,
    description: input.description,
    telephone: input.telephone,
    email: input.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: input.streetAddress,
      addressLocality: input.addressLocality,
      addressRegion: input.addressRegion,
      addressCountry: input.addressCountry ?? "NG",
    },
    areaServed: [
      { "@type": "Place", name: "Ikotun, Lagos" },
      { "@type": "Place", name: "Alimosho, Lagos" },
      { "@type": "AdministrativeArea", name: "Lagos State, Nigeria" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:30",
        closes: "15:30",
      },
    ],
    educationalLevel: input.educationalLevels ?? [
      "Crèche",
      "Nursery",
      "Primary School",
      "Junior Secondary School (JSS)",
      "Senior Secondary School (SSS)",
    ],
    ...(memberOfName
      ? {
          memberOf: {
            "@type": "Organization",
            name: memberOfName,
          },
        }
      : {}),
    ...(input.latitude !== undefined && input.longitude !== undefined
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: input.latitude,
            longitude: input.longitude,
          },
        }
      : {}),
    ...(input.sameAs && input.sameAs.length > 0 ? { sameAs: input.sameAs } : {}),
  };

  const websiteNode: Record<string, unknown> = {
    "@type": "WebSite",
    "@id": websiteId,
    url: baseUrl,
    name: input.name,
    description: input.description,
    inLanguage: "en-NG",
    publisher: { "@id": schoolId },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [schoolNode, websiteNode],
  };
}

export interface BreadcrumbSchemaItem {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(
  siteUrl: string,
  items: BreadcrumbSchemaItem[]
): Record<string, unknown> {
  const baseUrl = siteUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path.startsWith("http")
        ? item.path
        : `${baseUrl}${item.path.startsWith("/") ? item.path : `/${item.path}`}`,
    })),
  };
}

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

export function buildFaqSchema(items: FaqSchemaItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export interface NewsArticleSchemaInput {
  siteUrl: string;
  slug: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  authorName?: string;
  imagePath?: string;
  schoolName?: string;
}

export function buildNewsArticleSchema(
  input: NewsArticleSchemaInput
): Record<string, unknown> {
  const baseUrl = input.siteUrl.replace(/\/$/, "");
  const articleUrl = `${baseUrl}/news/${input.slug}`;
  const imageUrl = input.imagePath
    ? input.imagePath.startsWith("http")
      ? input.imagePath
      : `${baseUrl}${input.imagePath}`
    : `${baseUrl}/images/og-banner.jpg`;

  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    headline: input.headline,
    description: input.description,
    image: [imageUrl],
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: {
      "@type": "Organization",
      name: input.authorName ?? input.schoolName ?? "Precious Sprouts Schools",
    },
    publisher: {
      "@type": "Organization",
      name: input.schoolName ?? "Precious Sprouts Schools",
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/icon.png`,
      },
    },
  };
}

export interface EventSchemaInput {
  name: string;
  startDate: string;
  endDate?: string;
  description?: string;
  locationName?: string;
  streetAddress?: string;
  addressLocality?: string;
  addressRegion?: string;
}

export function buildEventListSchema(
  siteUrl: string,
  events: EventSchemaInput[],
  organizerName = "Precious Sprouts Schools"
): Record<string, unknown> {
  const baseUrl = siteUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: events.map((ev, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Event",
        name: ev.name,
        startDate: ev.startDate,
        ...(ev.endDate ? { endDate: ev.endDate } : {}),
        ...(ev.description ? { description: ev.description } : {}),
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: {
          "@type": "Place",
          name: ev.locationName ?? "Precious Sprouts Schools Campus",
          address: {
            "@type": "PostalAddress",
            streetAddress: ev.streetAddress ?? "53, Oduduwa Street, Governor Road",
            addressLocality: ev.addressLocality ?? "Ikotun",
            addressRegion: ev.addressRegion ?? "Lagos State",
            addressCountry: "NG",
          },
        },
        organizer: {
          "@type": "Organization",
          name: organizerName,
          url: baseUrl,
        },
      },
    })),
  };
}
