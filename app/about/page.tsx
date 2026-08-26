import type { Metadata } from "next"
import { Bullets, ContentPage, P, Section } from "@/components/content-page"
import { ORG_ID, WEBSITE_ID, breadcrumbSchema } from "@/lib/seo"
import { AMBUGRID_URL, COMPANY_NAME, DEVELOPER_GITHUB_URL, DEVELOPER_NAME, SITE_URL } from "@/lib/site"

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
      <ContentPage
        title="About ParkVahan"
        intro="ParkVahan is a smart parking app built for Indian cities. It shows drivers where parking is actually available, lets them reserve a slot before they set off, takes payment in the app, and verifies entry and exit with a QR code — while giving parking owners and their guards the tools to run the site."
      >
        <Section heading="How the name is spelled">
          <P>
            ParkVahan is written as one word, but people also search for it as Park Vahan, ParkVaahan, or Park
            Vahaan. All of these refer to the same app. The name joins the English word “park” with{" "}
            <em>vahan</em> (वाहन), the Hindi word for vehicle.
          </P>
          <P>
            ParkVahan is an independent commercial product and is not affiliated with, endorsed by, or connected
            to Parivahan or the Ministry of Road Transport and Highways. Parivahan is the Government of India
            portal for vehicle registration, driving licences, and RTO services. ParkVahan does not offer RTO,
            licence, registration, or challan services — it is a parking booking platform only.
          </P>
        </Section>

        <Section heading="What ParkVahan does">
          <Bullets
            items={[
              "Live map of nearby parking with real-time availability, not stale listings",
              "Reserve a parking slot by the hour or half hour before you leave home",
              "Pay in the app via UPI, cards, net banking, or wallets through Razorpay",
              "Enter and exit with a QR code that the parking guard scans and verifies",
              "Extend a running booking when a meeting overruns, subject to availability",
            ]}
          />
        </Section>

        <Section heading="Who it is built for">
          <P>
            <strong className="text-foreground">Drivers</strong> stop circling the block. They see availability
            before setting off, reserve a slot, navigate to the gate, and pay without handling cash or paper
            tokens.
          </P>
          <P>
            <strong className="text-foreground">Parking owners</strong> set capacity, pricing, and operating
            hours, then track live occupancy, revenue, and staff activity from an owner dashboard instead of
            guessing at end-of-day totals.
          </P>
          <P>
            <strong className="text-foreground">Guards</strong> scan and validate bookings in seconds, verify
            vehicle entry and exit, and register walk-ins without breaking the occupancy count.
          </P>
        </Section>

        <Section heading="Who builds ParkVahan">
          <P>
            ParkVahan is a product of{" "}
            <a
              href={AMBUGRID_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              {COMPANY_NAME}
            </a>
            , built by{" "}
            <a
              href={DEVELOPER_GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground hover:text-primary hover:underline"
            >
              {DEVELOPER_NAME}
            </a>
            , and is being rolled out across India. The Android app covers all three sides of a parking
            operation — the driver booking a slot, the owner running the facility, and the guard at the gate.
          </P>
        </Section>
      </ContentPage>
    </>
  )
}
