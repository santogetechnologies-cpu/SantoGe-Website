import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Free 1-Page Software, AI & Cloud Architecture Audit",
  description:
    "Request a free technical audit under mutual NDA: identify legacy bottlenecks, AI ROI workflows, cloud cost savings & realistic build timelines.",
  alternates: { canonical: "https://santoge.com/free-architecture-audit" },
  openGraph: {
    title: "Free Software, AI & Cloud Architecture Audit | SantoGe",
    description: "No-obligation 1-page technical blueprint & budget breakdown from our Principal Architects.",
    url: "https://santoge.com/free-architecture-audit",
    type: "website",
  },
}

export default function FreeAuditLayout({ children }: { children: React.ReactNode }) {
  return children
}
