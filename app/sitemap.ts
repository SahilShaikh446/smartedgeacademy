import type { MetadataRoute } from "next"

import { siteConfig } from "@/config/site"
import { SEO_COURSE_SLUGS } from "@/config/courses"
import { LOCAL_AREAS } from "@/config/locations"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const domain = siteConfig.url
  const currentDate = new Date().toISOString().split("T")[0]

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: domain,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${domain}/courses`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${domain}/career-counselling`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${domain}/career-assistance`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${domain}/practical-training`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${domain}/about`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${domain}/blog`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${domain}/contact`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${domain}/llms.txt`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${domain}/privacy-policy`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${domain}/terms`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ]

  // Dynamic & Bhiwandi-Targeted SEO Course Pages
  const coursePages: MetadataRoute.Sitemap = SEO_COURSE_SLUGS.map((slug) => ({
    url: `${domain}/courses/${slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.9,
  }))

  // Hyper-Local Bhiwandi Area & Commute Pages
  const locationPages: MetadataRoute.Sitemap = LOCAL_AREAS.map((area) => ({
    url: `${domain}/locations/${area.slug}`,
    lastModified: currentDate,
    changeFrequency: "monthly",
    priority: 0.85,
  }))

  return [...staticPages, ...coursePages, ...locationPages]
}
