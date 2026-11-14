import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"

// Bump the relevant date when a page's content actually changes. Using
// `new Date()` here would stamp every page as freshly modified on each deploy,
// which teaches Google to distrust the lastmod signal entirely.
const CONTENT_UPDATED = {
  home: "2026-08-14",
  about: "2026-08-14",
  faq: "2026-08-14",
  features: "2026-09-23",
  solutions: "2026-09-23",
  earnings: "2026-11-14",
  community: "2026-09-23",
  contact: "2026-09-23",
  privacy: "2026-07-27",
  terms: "2026-07-27",
} as const

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: CONTENT_UPDATED.home, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/about`, lastModified: CONTENT_UPDATED.about, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/faq`, lastModified: CONTENT_UPDATED.faq, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/features`, lastModified: CONTENT_UPDATED.features, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/solutions`, lastModified: CONTENT_UPDATED.solutions, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/earnings`, lastModified: CONTENT_UPDATED.earnings, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/community`, lastModified: CONTENT_UPDATED.community, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/contact`, lastModified: CONTENT_UPDATED.contact, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/privacy`, lastModified: CONTENT_UPDATED.privacy, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: CONTENT_UPDATED.terms, changeFrequency: "yearly", priority: 0.3 },
  ]
}
