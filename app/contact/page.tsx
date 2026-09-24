import type { Metadata } from "next"
import { SiteShell } from "@/components/site-shell"
import { ContactView } from "@/components/views/contact"
import { ORG_ID, WEBSITE_ID, breadcrumbSchema } from "@/lib/seo"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact ParkVahan – Bookings, Listing Your Parking & Partnerships",
  description:
    "Get in touch with the ParkVahan team about booking questions, listing your parking facility, or partnership enquiries. We reply fast.",
  alternates: { canonical: "/contact" },
}

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/contact#webpage`,
    url: `${SITE_URL}/contact`,
    name: "Contact ParkVahan",
    description:
      "Get in touch with the ParkVahan team about booking questions, listing your parking facility, or partnership enquiries. We reply fast.",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-IN",
  },
  breadcrumbSchema([{ name: "Contact", path: "/contact" }]),
]

export default function ContactViewPage() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SiteShell variant="contact">
        <ContactView />
      </SiteShell>
    </>
  )
}
