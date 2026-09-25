import type { Metadata } from "next"
import { SiteShell } from "@/components/site-shell"
import { LegalView } from "@/components/views/legal"
import { LEGAL_DOCS } from "@/lib/legal-content"
import { ORG_ID, WEBSITE_ID, breadcrumbSchema } from "@/lib/seo"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms governing use of the ParkVahan platform — bookings, payments, entry/exit verification, cancellations, overstay charges, and responsibilities of customers, parking owners, and guards.",
  alternates: { canonical: "/terms" },
}

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/terms#webpage`,
    url: `${SITE_URL}/terms`,
    name: "ParkVahan Terms & Conditions",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-IN",
  },
  breadcrumbSchema([{ name: "Terms & Conditions", path: "/terms" }]),
]

export default function TermsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SiteShell variant="legal">
        <LegalView doc={LEGAL_DOCS.terms} eyebrow="Terms" index="09" />
      </SiteShell>
    </>
  )
}
