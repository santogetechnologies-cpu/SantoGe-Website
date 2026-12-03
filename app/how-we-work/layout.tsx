import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "How We Work | 80+ India Engineers, UK-Registered Governance",
  description:
    "Inside SantoGe's 4-stage software and AI delivery process: mutual NDA, architecture sprint, weekly demos, automated QA, DevOps CI/CD, and timezone overlap.",
  alternates: { canonical: "https://santoge.com/how-we-work" },
  openGraph: {
    title: "How We Deliver International Projects | SantoGe Technologies",
    description: "Explore how our UK-registered management and 80-person India delivery team run risk-free sprints.",
    url: "https://santoge.com/how-we-work",
    type: "website",
  },
}

export default function HowWeWorkLayout({ children }: { children: React.ReactNode }) {
  return children
}
