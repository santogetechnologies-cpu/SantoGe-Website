import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "High-Demand Engineering Niches | Compliance, MCP, ERP & AI",
  description:
    "Specialized low-supply engineering blueprints: EU AI Act RAG, enterprise MCP servers, Excel-to-Cloud ERPs, SOC 2 SaaS hardening & FHIR integrations.",
  alternates: { canonical: "https://santoge.com/niches" },
}

export default function NichesLayout({ children }: { children: React.ReactNode }) {
  return children
}
