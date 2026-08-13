import type { Metadata } from "next"
import Landing from "@/components/landing"
import { ORG_ID, WEBSITE_ID, faqSchema } from "@/lib/seo"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "ParkVahan – Smart Parking App to Find, Reserve & Pay for Parking",
  description:
    "ParkVahan (Park Vahan) is a smart parking app for India. Find nearby parking on a live map, reserve a slot, pay securely, and enter with a QR code — for drivers, parking owners, and guards.",
  alternates: { canonical: "/" },
}

// FAQ markup belongs on pages that actually render the questions. The home page
// shows the full accordion, so it is emitted here rather than in the layout.
const homeSchema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: SITE_URL,
    name: "ParkVahan – Smart Parking App to Find, Reserve & Pay for Parking",
    description:
      "ParkVahan (Park Vahan) is a smart parking app for India: find nearby parking, reserve a slot, pay securely, and enter with a QR code.",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-IN",
  },
  faqSchema,
]

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />
      <Landing />
    </>
  )
}
