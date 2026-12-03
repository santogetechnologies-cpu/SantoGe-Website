import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Free Software & AI Readiness Quiz | Get Matched Roadmap",
  description:
    "Answer 5 quick questions to see whether Fixed-Price MVP, Dedicated Pod, or AI Integration fits best — and unlock a free custom roadmap.",
  alternates: { canonical: "https://santoge.com/project-readiness-quiz" },
  openGraph: {
    title: "Software & AI Architecture Readiness Quiz | SantoGe",
    description: "Match your budget, compliance & timeline to the safest delivery track in 60 seconds.",
    url: "https://santoge.com/project-readiness-quiz",
    type: "website",
  },
}

const quizJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "SantoGe Software & AI Project Readiness Quiz",
  url: "https://santoge.com/project-readiness-quiz",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
}

export default function QuizLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(quizJsonLd) }} />
      {children}
    </>
  )
}
