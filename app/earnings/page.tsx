import type { Metadata } from "next"
import { SiteShell } from "@/components/site-shell"
import { EarningsView } from "@/components/views/earnings"
import { ORG_ID, WEBSITE_ID, breadcrumbSchema } from "@/lib/seo"
import { SITE_URL } from "@/lib/site"

const DESCRIPTION =
  "Free parking earnings calculator for owners. Enter your parking slots and hourly rate to estimate weekly, monthly and yearly revenue with ParkVahan."

export const metadata: Metadata = {
  title: "Parking Earnings Calculator – Estimate Your Parking Revenue",
  description: DESCRIPTION,
  alternates: { canonical: "/earnings" },
}

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/earnings#webpage`,
    url: `${SITE_URL}/earnings`,
    name: "ParkVahan Parking Earnings Calculator",
    description: DESCRIPTION,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-IN",
  },
  breadcrumbSchema([{ name: "Earnings", path: "/earnings" }]),
]

export default function EarningsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SiteShell variant="earnings">
        <EarningsView />
      </SiteShell>
    </>
  )
}
