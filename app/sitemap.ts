import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"

// Bump the relevant date when a page's content actually changes. Using
// `new Date()` here would stamp every page as freshly modified on each deploy,
// which teaches Google to distrust the lastmod signal entirely.
const CONTENT_UPDATED = {
  home: "2026-08-14",
  about: "2026-08-14",
  faq: "2026-08-14",
  privacy: "2026-07-27",
  terms: "2026-07-27",
} as const

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: CONTENT_UPDATED.home, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/about`, lastModified: CONTENT_UPDATED.about, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/faq`, lastModified: CONTENT_UPDATED.faq, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/privacy`, lastModified: CONTENT_UPDATED.privacy, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: CONTENT_UPDATED.terms, changeFrequency: "yearly", priority: 0.3 },
  ]
}
