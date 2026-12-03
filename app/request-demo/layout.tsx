import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Book a Technical Architecture & AI Demo | SantoGe",
  description:
    "Schedule a live technical walkthrough covering custom software, ERP architecture, AI agents, and dedicated developer pods from SantoGe's 80+ engineers.",
  alternates: { canonical: "https://santoge.com/request-demo" },
  openGraph: {
    title: "Request a Technical Architecture & AI Demo | SantoGe Technologies",
    description: "Book a 30-minute walkthrough tailored to your software, AI, or ERP roadmap under mutual NDA.",
    url: "https://santoge.com/request-demo",
    type: "website",
  },
}

export default function RequestDemoLayout({ children }: { children: React.ReactNode }) {
  return children
}
