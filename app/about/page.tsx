import type { Metadata } from "next"
import { SiteShell } from "@/components/site-shell"
import { AboutView } from "@/components/views/about"
import { ORG_ID, WEBSITE_ID, breadcrumbSchema } from "@/lib/seo"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "About ParkVahan (Park Vahan) – Smart Parking App by AmbuGrid System",
  description:
    "What ParkVahan is, who builds it, and how the smart parking app works. ParkVahan — also spelled Park Vahan — is a parking booking platform by AmbuGrid System, and is not connected to the Parivahan government transport portal.",
  alternates: { canonical: "/about" },
}

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_URL}/about#webpage`,
    url: `${SITE_URL}/about`,
    name: "About ParkVahan",
    description:
      "About ParkVahan (Park Vahan), the smart parking app by AmbuGrid System for finding, reserving, and paying for parking in India.",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-IN",
  },
  breadcrumbSchema([{ name: "About", path: "/about" }]),
]

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SiteShell variant="about">
        <AboutView />
      </SiteShell>
    </>
  )
}
