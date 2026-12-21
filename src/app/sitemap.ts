import type { MetadataRoute } from "next";
import { NEWS_ARTICLES } from "@/data/news";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: Array<{
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }> = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/admissions", priority: 0.95, changeFrequency: "weekly" },
    { path: "/academics", priority: 0.9, changeFrequency: "monthly" },
    { path: "/about", priority: 0.9, changeFrequency: "monthly" },
    { path: "/student-life", priority: 0.85, changeFrequency: "monthly" },
    { path: "/faculty", priority: 0.8, changeFrequency: "monthly" },
    { path: "/gallery", priority: 0.8, changeFrequency: "monthly" },
    { path: "/news", priority: 0.85, changeFrequency: "weekly" },
    { path: "/calendar", priority: 0.85, changeFrequency: "weekly" },
    { path: "/contact", priority: 0.85, changeFrequency: "monthly" },
    { path: "/careers", priority: 0.7, changeFrequency: "monthly" },
    { path: "/resources/prospectus", priority: 0.75, changeFrequency: "monthly" },
    { path: "/resources/uniform-policy", priority: 0.7, changeFrequency: "monthly" },
    { path: "/resources/application-form", priority: 0.75, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.4, changeFrequency: "yearly" },
    { path: "/terms-of-use", priority: 0.4, changeFrequency: "yearly" },
    { path: "/sitemap", priority: 0.5, changeFrequency: "monthly" },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const articleEntries: MetadataRoute.Sitemap = NEWS_ARTICLES.map((article) => ({
    url: `${SITE_URL}/news/${article.slug}`,
    lastModified: new Date(`${article.date}T12:00:00Z`),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticEntries, ...articleEntries];
}
