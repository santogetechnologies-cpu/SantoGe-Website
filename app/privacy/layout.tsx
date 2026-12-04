import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy & Data Protection Governance",
  description:
    "Read how SantoGe Technologies (operating in the UK and India) handles personal data, zero-retention AI processing, Mutual NDAs, and UK/EU GDPR rights.",
  alternates: { canonical: "https://santoge.com/privacy" },
  openGraph: {
    title: "Privacy Policy | SantoGe Technologies",
    description: "GDPR, zero public LLM training, and client repository confidentiality standards.",
    url: "https://santoge.com/privacy",
    type: "website",
  },
}

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children
}
