import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Enterprise Software & AI Technology Stacks | SantoGe",
  description:
    "Explore our production practices across Next.js/React, Python/FastAPI/Django, Node.js/TypeScript, Flutter & AWS/Azure/Terraform. 80+ India team.",
  alternates: { canonical: "https://santoge.com/tech" },
}

export default function TechHubLayout({ children }: { children: React.ReactNode }) {
  return children
}
