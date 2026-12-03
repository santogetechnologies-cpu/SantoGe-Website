import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "IT Internships & Training Programs | SantoGe Technologies",
  description:
    "Certification training and internship programs at SantoGe's India centre. Looking for enterprise IT services or custom software? Visit Services.",
  robots: { index: false, follow: true },
}

export default function InternshipsLayout({ children }: { children: React.ReactNode }) {
  return children
}
