import type { Metadata } from "next"
import { ContentPage } from "@/components/content-page"
import { FAQ_GROUPS } from "@/lib/faq-content"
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
      <ContentPage
        title="ParkVahan FAQ"
        intro="Common questions about booking parking with ParkVahan, taking payments as a parking owner, and verifying vehicles as a guard. Every answer below is on the page in full — nothing is hidden behind a tap."
      >
        {FAQ_GROUPS.map((group) => (
          <section key={group.key} className="mt-10">
            <h2 className="text-lg font-semibold md:text-xl">For {group.label.toLowerCase()}s</h2>
            <dl className="mt-4 divide-y divide-foreground/10 rounded-2xl border border-foreground/10">
              {group.items.map((faq) => (
                <div key={faq.q} className="px-5 py-4">
                  <dt className="text-sm font-medium text-foreground md:text-base">{faq.q}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">{faq.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </ContentPage>
    </>
  )
}
