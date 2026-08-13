// Structured data (JSON-LD) for the site.
//
// The goal of the Organization/WebSite blocks is entity disambiguation: Google
// treats "parkvahan" as a misspelling of "parivahan" (the government transport
// portal), so we publish an explicit, consistent entity with every spelling
// variant as alternateName and every owned profile as sameAs.

import {
  AMBUGRID_URL,
  BRAND_ALIASES,
  COMPANY_NAME,
  CONTACT_EMAIL,
  PLAY_STORE_URL,
  SITE_NAME,
  SITE_URL,
  SOCIAL_URLS,
  hasPlayStoreListing,
} from "@/lib/site"
import { FAQ_GROUPS } from "@/lib/faq-content"

// Stable @ids so every page references the same entity rather than declaring
// a new, unrelated organization each time.
export const ORG_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`
export const APP_ID = `${SITE_URL}/#app`

const DESCRIPTION =
  "ParkVahan is a smart parking app for India. Find nearby parking on a live map, reserve a slot, pay securely, and enter with a QR code."

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE_NAME,
  alternateName: [...BRAND_ALIASES],
  legalName: SITE_NAME,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/icon-192.png`,
    width: 192,
    height: 192,
  },
  image: `${SITE_URL}/opengraph-image`,
  description: DESCRIPTION,
  slogan: "Find parking before you arrive.",
  email: CONTACT_EMAIL,
  areaServed: { "@type": "Country", name: "India" },
  knowsAbout: [
    "smart parking",
    "parking reservation",
    "parking management software",
    "QR code parking access",
    "parking occupancy analytics",
  ],
  parentOrganization: { "@type": "Organization", name: COMPANY_NAME, url: AMBUGRID_URL },
  sameAs: Object.values(SOCIAL_URLS),
  contactPoint: {
    "@type": "ContactPoint",
    email: CONTACT_EMAIL,
    contactType: "customer support",
    areaServed: "IN",
    availableLanguage: ["en", "hi"],
  },
}

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  alternateName: [...BRAND_ALIASES],
  url: SITE_URL,
  description: DESCRIPTION,
  inLanguage: "en-IN",
  publisher: { "@id": ORG_ID },
}

export const appSchema = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  "@id": APP_ID,
  name: SITE_NAME,
  alternateName: [...BRAND_ALIASES],
  operatingSystem: "Android",
  applicationCategory: "TravelApplication",
  description: DESCRIPTION,
  // Only claim a store listing once one actually exists (see lib/site.ts).
  ...(hasPlayStoreListing ? { installUrl: PLAY_STORE_URL, downloadUrl: PLAY_STORE_URL } : {}),
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  publisher: { "@id": ORG_ID },
}

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}/faq#faqpage`,
  mainEntity: FAQ_GROUPS.flatMap((group) => group.items).map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
}

/** Breadcrumbs for a sub-page, always rooted at the homepage. */
export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path === "/" ? "" : crumb.path}`,
    })),
  }
}

/** Renders one <script type="application/ld+json"> holding the given graph. */
export function jsonLdScript(schema: unknown) {
  return {
    type: "application/ld+json",
    dangerouslySetInnerHTML: { __html: JSON.stringify(schema) },
  } as const
}
