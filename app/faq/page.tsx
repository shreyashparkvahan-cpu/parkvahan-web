import type { Metadata } from "next"
import { SiteShell } from "@/components/site-shell"
import { FaqView } from "@/components/views/faq"
import { ORG_ID, WEBSITE_ID, breadcrumbSchema, faqSchema } from "@/lib/seo"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "ParkVahan FAQ – Booking, Payments, QR Entry & Owner Questions",
  description:
    "Answers to common ParkVahan (Park Vahan) questions: how to book parking, whether your slot is guaranteed, QR code entry and exit, payments and refunds, overstay charges, and how parking owners and guards use the app.",
  alternates: { canonical: "/faq" },
}

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/faq#webpage`,
    url: `${SITE_URL}/faq`,
    name: "ParkVahan FAQ",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-IN",
  },
  faqSchema,
  breadcrumbSchema([{ name: "FAQ", path: "/faq" }]),
]

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SiteShell variant="faq">
        <FaqView />
      </SiteShell>
    </>
  )
}
