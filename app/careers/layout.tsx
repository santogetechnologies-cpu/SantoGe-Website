import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Careers at SantoGe | Join Our 80+ India Engineering Hub",
  description:
    "Explore software engineering, AI/ML, QA, UI/UX, and DevOps careers at SantoGe Technologies' Thiruvananthapuram delivery centre. UK-registered company.",
  alternates: { canonical: "https://santoge.com/careers" },
  openGraph: {
    title: "Careers at SantoGe Technologies (80+ India Engineering Centre)",
    description:
      "Join developers, AI/ML engineers, QA, UI/UX, PMs, BAs, and DevOps serving international clients.",
    url: "https://santoge.com/careers",
    type: "website",
  },
}

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return children
}
