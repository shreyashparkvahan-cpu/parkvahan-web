import type { Metadata } from "next"
import { SiteShell } from "@/components/site-shell"
import { CommunityView } from "@/components/views/community"
import { ORG_ID, WEBSITE_ID, breadcrumbSchema } from "@/lib/seo"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "ParkVahan Community – What Drivers, Owners & Guards Say",
  description:
    "Real accounts from ParkVahan users: commuters who stopped circling the block, parking owners tracking occupancy, and gate staff verifying bookings in seconds.",
  alternates: { canonical: "/community" },
}

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/community#webpage`,
    url: `${SITE_URL}/community`,
    name: "ParkVahan Community",
    description:
      "Real accounts from ParkVahan users: commuters who stopped circling the block, parking owners tracking occupancy, and gate staff verifying bookings in seconds.",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-IN",
  },
  breadcrumbSchema([{ name: "Community", path: "/community" }]),
]

export default function CommunityViewPage() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SiteShell variant="community">
        <CommunityView />
      </SiteShell>
    </>
  )
}
