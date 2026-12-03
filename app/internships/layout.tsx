import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Enterprise Software & AI Engineering Services",
  description:
    "Explore custom software development, private AI engineering, ERP modernization, and dedicated engineering pods.",
  alternates: { canonical: "https://santoge.com/services" },
  robots: { index: false, follow: true },
}

export default function InternshipsLayout({ children }: { children: React.ReactNode }) {
  return children
}
