import type { Metadata } from "next"
import { SiteShell } from "@/components/site-shell"
import { LegalView } from "@/components/views/legal"
import { LEGAL_DOCS } from "@/lib/legal-content"
import { ORG_ID, WEBSITE_ID, breadcrumbSchema } from "@/lib/seo"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How ParkVahan collects, uses, stores, shares, and protects your personal, vehicle, booking, and location information.",
  alternates: { canonical: "/privacy" },
}

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/privacy#webpage`,
    url: `${SITE_URL}/privacy`,
    name: "ParkVahan Privacy Policy",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-IN",
  },
  breadcrumbSchema([{ name: "Privacy Policy", path: "/privacy" }]),
]

export default function PrivacyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SiteShell variant="legal">
        <LegalView doc={LEGAL_DOCS.privacy} eyebrow="Privacy" index="08" />
      </SiteShell>
    </>
  )
}
