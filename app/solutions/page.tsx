import type { Metadata } from "next"
import { SiteShell } from "@/components/site-shell"
import { SolutionsView } from "@/components/views/solutions"
import { ORG_ID, WEBSITE_ID, breadcrumbSchema } from "@/lib/seo"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "ParkVahan Solutions – Smart Parking for Drivers, Owners & Guards",
  description:
    "One platform for every side of parking: live availability and in-app payment for drivers, capacity and revenue tools for parking owners, and fast entry verification for guards.",
  alternates: { canonical: "/solutions" },
}

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/solutions#webpage`,
    url: `${SITE_URL}/solutions`,
    name: "ParkVahan Solutions",
    description:
      "One platform for every side of parking: live availability and in-app payment for drivers, capacity and revenue tools for parking owners, and fast entry verification for guards.",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-IN",
  },
  breadcrumbSchema([{ name: "Solutions", path: "/solutions" }]),
]

export default function SolutionsViewPage() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SiteShell variant="solutions">
        <SolutionsView />
      </SiteShell>
    </>
  )
}
