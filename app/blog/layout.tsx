import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "SantoGe Journal: Software, AI & ERP Buyer Guides" },
  description:
    "2027 engineering cost breakdowns, build-vs-buy ERP guides, AI integration patterns & outsourcing trade-offs written for CTOs and founders.",
  alternates: { canonical: "https://santoge.com/blog" },
  openGraph: {
    title: "B2B Engineering & Buyer Guides | SantoGe Technologies",
    description: "Practical software cost, AI ROI, and outsourcing strategy guides.",
    url: "https://santoge.com/blog",
    type: "website",
  },
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children
}
