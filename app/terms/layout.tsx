import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Service & IP Ownership Governance",
  description:
    "Commercial Terms of Service, 100% client IP ownership rules, MSA/SOW contracting, and calculator benchmark disclaimers for SantoGe Technologies.",
  alternates: { canonical: "https://santoge.com/terms" },
  openGraph: {
    title: "Terms of Service | SantoGe Technologies",
    description: "UK-registered commercial software terms, 100% IP transfer, and MSA governance.",
    url: "https://santoge.com/terms",
    type: "website",
  },
}

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children
}
