import type { Metadata } from "next"
import { SiteShell } from "@/components/site-shell"
import { FeaturesView } from "@/components/views/features"
import { ORG_ID, WEBSITE_ID, breadcrumbSchema } from "@/lib/seo"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "ParkVahan Features – Driver, Parking Owner & Guard App Screens",
  description:
    "See how ParkVahan works for all three sides of parking: drivers search and reserve slots, owners manage capacity and revenue, and guards verify entry with QR codes.",
  alternates: { canonical: "/features" },
}

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/features#webpage`,
    url: `${SITE_URL}/features`,
    name: "ParkVahan Features",
    description:
      "See how ParkVahan works for all three sides of parking: drivers search and reserve slots, owners manage capacity and revenue, and guards verify entry with QR codes.",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-IN",
  },
  breadcrumbSchema([{ name: "Features", path: "/features" }]),
]

export default function FeaturesViewPage() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SiteShell variant="features">
        <FeaturesView />
      </SiteShell>
    </>
  )
}
