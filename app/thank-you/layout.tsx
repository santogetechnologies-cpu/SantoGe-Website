import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Thank You — Book Your Discovery Call",
  description: "Your project enquiry has been received by SantoGe Technologies.",
  robots: { index: false, follow: false },
}

export default function ThankYouLayout({ children }: { children: React.ReactNode }) {
  return children
}
