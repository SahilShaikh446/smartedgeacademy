import type { MetadataRoute } from "next"
import { headers } from "next/headers"

import { siteConfig } from "@/config/site"
import { SEO_COURSE_SLUGS } from "@/config/courses"
import { LOCAL_AREAS } from "@/config/locations"
import { BLOG_ARTICLES } from "@/config/blog"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const headersList = await headers()
  const domain = headersList.get("host")
  const protocol =
    process.env.NODE_ENV === "development" && domain?.includes("localhost")
      ? "http"
      : "https"

  const baseUrl = domain ? `${protocol}://${domain}` : siteConfig.url

  const coreRoutes: {
    route: string
    priority: number
    freq: "daily" | "weekly" | "monthly" | "yearly"
    lastModified: string
  }[] = [
    { route: "", priority: 1.0, freq: "weekly", lastModified: "2026-12-14" },
    { route: "/courses", priority: 0.95, freq: "weekly", lastModified: "2026-12-14" },
    { route: "/career-counselling", priority: 0.9, freq: "weekly", lastModified: "2026-12-09" },
    { route: "/career-assistance", priority: 0.85, freq: "monthly", lastModified: "2026-12-12" },
    { route: "/practical-training", priority: 0.85, freq: "monthly", lastModified: "2026-12-05" },
    { route: "/about", priority: 0.8, freq: "monthly", lastModified: "2026-12-12" },
    { route: "/blog", priority: 0.8, freq: "weekly", lastModified: "2026-12-14" },
    { route: "/contact", priority: 0.85, freq: "monthly", lastModified: "2026-12-01" },
    { route: "/privacy-policy", priority: 0.3, freq: "yearly", lastModified: "2026-11-15" },
    { route: "/terms", priority: 0.3, freq: "yearly", lastModified: "2026-11-15" },
  ]

  const staticPages: MetadataRoute.Sitemap = coreRoutes.map((item) => ({
    url: `${baseUrl}${item.route}`,
    lastModified: new Date(item.lastModified),
    changeFrequency: item.freq,
    priority: item.priority,
  }))

  const coursePages: MetadataRoute.Sitemap = SEO_COURSE_SLUGS.map((slug, idx) => ({
    url: `${baseUrl}/courses/${slug}`,
    lastModified: new Date(
      idx % 2 === 0 ? "2026-12-10" : "2026-12-06"
    ),
    changeFrequency: "weekly",
    priority: slug === "ai-courses-bhiwandi" ? 0.92 : 0.85,
  }))

  const locationPages: MetadataRoute.Sitemap = LOCAL_AREAS.map((area, idx) => ({
    url: `${baseUrl}/locations/${area.slug}`,
    lastModified: new Date(
      idx === 0 ? "2026-12-11" : "2026-12-08"
    ),
    changeFrequency: "monthly",
    priority: 0.82,
  }))

  const blogPages: MetadataRoute.Sitemap = BLOG_ARTICLES.map((article) => ({
    url: `${baseUrl}/blog/${article.slug}`,
    lastModified: new Date(article.lastModified),
    changeFrequency: "monthly",
    priority: 0.78,
  }))

  return [...staticPages, ...coursePages, ...locationPages, ...blogPages]
}
