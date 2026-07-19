import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"
import { LEGAL_DOCS } from "@/lib/legal-content"

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms governing use of the ParkVahan platform — bookings, payments, entry/exit verification, cancellations, overstay charges, and responsibilities of customers, parking owners, and guards.",
  alternates: { canonical: "/terms" },
}

export default function TermsPage() {
  return <LegalPage doc={LEGAL_DOCS.terms} />
}
