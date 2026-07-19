import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"
import { LEGAL_DOCS } from "@/lib/legal-content"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How ParkVahan collects, uses, stores, shares, and protects your personal, vehicle, booking, and location information.",
  alternates: { canonical: "/privacy" },
}

export default function PrivacyPage() {
  return <LegalPage doc={LEGAL_DOCS.privacy} />
}
