import type { Metadata } from "next"
import { notFound } from "next/navigation"

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } }

/** Any address no other route matches: answers 404 with the branded page beside this file. */
export default function MissingPage() {
  notFound()
}
