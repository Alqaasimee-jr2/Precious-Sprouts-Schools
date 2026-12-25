import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://va.vercel-scripts.com https://www.googletagmanager.com https://www.google-analytics.com https://connect.facebook.net`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https: https://www.google-analytics.com https://www.facebook.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "connect-src 'self' https://formspree.io https://va.vercel-scripts.com https://www.googletagmanager.com https://www.google-analytics.com https://connect.facebook.net https://www.facebook.com",
  "form-action 'self' https://formspree.io",
  "frame-src 'self' https://maps.google.com https://www.google.com",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Content-Security-Policy",
    value: contentSecurityPolicy,
  },
];

const legacyHtmlRedirects = [
  { source: "/index.html", destination: "/", statusCode: 301 as const },
  { source: "/about.html", destination: "/about", statusCode: 301 as const },
  { source: "/academics.html", destination: "/academics", statusCode: 301 as const },
  { source: "/admissions.html", destination: "/admissions", statusCode: 301 as const },
  { source: "/calendar.html", destination: "/calendar", statusCode: 301 as const },
  { source: "/contact.html", destination: "/contact", statusCode: 301 as const },
  { source: "/faculty.html", destination: "/faculty", statusCode: 301 as const },
  { source: "/gallery.html", destination: "/gallery", statusCode: 301 as const },
  { source: "/news.html", destination: "/news", statusCode: 301 as const },
  { source: "/student-life.html", destination: "/student-life", statusCode: 301 as const },
  {
    source: "/news/reading-and-excellence-revelation-symposium",
    destination: "/news/recognize-encourage-reward-rer-graduation",
    statusCode: 301 as const,
  },
  {
    source: "/news/outstanding-external-examination-results",
    destination: "/news/academic-excellence-and-inclusive-learning",
    statusCode: 301 as const,
  },
  {
    source: "/news/lagos-ibadan-rail-excursion",
    destination: "/news/lagos-blue-line-rail-excursion",
    statusCode: 301 as const,
  },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
    unoptimized: false,
  },
  experimental: {
    optimizePackageImports: ["framer-motion", "lucide-react"],
  },
  async redirects() {
    return legacyHtmlRedirects;
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
