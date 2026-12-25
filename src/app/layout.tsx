import type { Metadata, Viewport } from "next";
import { Amiri, Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import AnalyticsScripts from "@/components/analytics/AnalyticsScripts";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import WhatsAppFab from "@/components/layout/WhatsAppFab";
import JsonLd, { buildSchoolGraph } from "@/components/seo/JsonLd";
import MotionProvider from "@/components/ui/MotionProvider";
import ScrollToTop from "@/components/ui/ScrollToTop";
import { SITE_CONFIG, SITE_URL, SOCIAL_LINKS } from "@/data/site";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-headline",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-arabic",
  display: "swap",
});

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const viewport: Viewport = {
  themeColor: "#0B4EA2",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_CONFIG.name} | ${SITE_CONFIG.motto} — Islamic & Modern School in Ikotun, Lagos`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Precious Sprouts Schools in Ikotun, Lagos — a premier LEAMSP-member Islamic and modern Nigerian school offering Crèche, Nursery, Primary, Junior & Senior Secondary education (Day & Boarding), inclusive learning support, and 15+ years of trusted excellence.",
  keywords: [
    "Precious Sprouts Schools",
    "Islamic school in Ikotun Lagos",
    "Islamic boarding school Lagos",
    "LEAMSP Islamic school Lagos",
    "inclusive learning school Ikotun",
    "dyslexia-aware school Lagos",
    "Crèche Nursery Primary Secondary Ikotun",
    "day and boarding school Ikotun Lagos",
    "Quran and STEM school Lagos",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_URL }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.locale,
    url: SITE_URL,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.motto}`,
    description:
      "Islamic · Nigerian · 21st Century — Nurturing Sprouts into Global Leaders from Crèche to SSS (Day & Boarding) with inclusive learning support in Ikotun, Lagos.",
    images: [
      {
        url: "/images/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Precious Sprouts Schools — Sprouting Graciously, Ikotun, Lagos, Nigeria",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.motto}`,
    description:
      "LEAMSP-member Islamic and modern school in Ikotun, Lagos — Crèche to Senior Secondary, Day & Boarding, with inclusive learning support.",
    images: ["/images/og-banner.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(googleVerification
    ? {
        verification: {
          google: googleVerification,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const sameAs = SOCIAL_LINKS.filter(
    (s) =>
      s.href.startsWith("https://www.instagram.com") ||
      s.href.startsWith("https://www.facebook.com")
  ).map((s) => s.href);

  const schoolGraph = buildSchoolGraph({
    siteUrl: SITE_URL,
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.arabicMotto,
    description:
      "LEAMSP-member Islamic and modern educational institution in Ikotun, Lagos State, Nigeria offering Crèche, Nursery, Primary, Junior Secondary, and Senior Secondary (Day & Boarding) with inclusive learning support.",
    slogan: SITE_CONFIG.motto,
    streetAddress: SITE_CONFIG.address.street,
    addressLocality: SITE_CONFIG.address.locality,
    addressRegion: SITE_CONFIG.address.region,
    addressCountry: SITE_CONFIG.address.countryCode,
    latitude: SITE_CONFIG.address.geo.latitude,
    longitude: SITE_CONFIG.address.geo.longitude,
    telephone: SITE_CONFIG.contact.phoneE164,
    email: SITE_CONFIG.contact.email,
    logoPath: "/icons/icon-512.png",
    imagePath: "/images/og-banner.jpg",
    memberOf: "League of Muslim School Proprietors (LEAMSP)",
    sameAs,
  });

  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${manrope.variable} ${amiri.variable} scroll-smooth`}
    >
      <body className="bg-background font-body text-on-surface antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white focus:shadow-xl"
        >
          Skip to main content
        </a>

        <JsonLd data={schoolGraph} />
        <AnalyticsScripts />

        <MotionProvider>
          <div className="no-print fixed inset-x-0 top-0 z-50">
            <AnnouncementBar />
            <Navbar />
          </div>

          <main id="main-content" className="min-h-screen">
            {children}
          </main>

          <Footer />
          <WhatsAppFab />
          <ScrollToTop />
        </MotionProvider>
      </body>
    </html>
  );
}
