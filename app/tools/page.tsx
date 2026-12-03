import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Calculator, Code2, ShieldCheck } from "lucide-react"
import { StudioEyebrow, StudioPage } from "@/components/studio-shell"
import { HeroOrbitalVisualSvg } from "@/components/animated-visuals"

export const metadata: Metadata = {
  title: "Free Software Architecture & FinOps Tools for CTOs",
  description:
    "Free interactive browser tools for technical founders: JSON-LD Schema Generator, AWS vs. Azure Cost Estimator, and GDPR/HIPAA/FCA Compliance Checklist.",
  alternates: { canonical: "https://santoge.com/tools" },
  openGraph: {
    title: "Free Engineering & Architecture Tools | SantoGe Technologies",
    description:
      "Browser-based CTO tools for JSON-LD schema generation, AWS vs Azure monthly budgets, and SOC 2/GDPR compliance scoring.",
    url: "https://santoge.com/tools",
    type: "website",
  },
}

const TOOLS = [
  {
    href: "/tools/json-ld-schema-generator",
    icon: Code2,
    tag: "Technical SEO Tool",
    title: "Free JSON-LD Schema Generator (Service, PriceSpecification & FAQ)",
    desc: "Generate clean Google Rich Results & AI Overview structured data JSON-LD scripts in seconds with zero signup.",
  },
  {
    href: "/tools/aws-vs-azure-cost-estimator",
    icon: Calculator,
    tag: "Cloud FinOps Tool",
    title: "AWS vs. Azure Monthly Cloud & AI Cost Estimator",
    desc: "Compare EC2/ECS vs Azure App Service, PostgreSQL RDS vs Azure SQL, and LLM inference spend across US, UK, UAE, CA & AU regions.",
  },
  {
    href: "/tools/compliance-readiness-checklist",
    icon: ShieldCheck,
    tag: "Security & Privacy Tool",
    title: "GDPR, HIPAA, FINRA & DIFC Technical Compliance Checklist",
    desc: "Score your SaaS or healthcare architecture against 10 production security controls and export a prioritized remediation brief.",
  },
]

export default function ToolsHubPage() {
  return (
    <StudioPage watermark="TOOLS">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center sg-hero-spotlight">
          <div className="lg:col-span-7 space-y-4">
            <StudioEyebrow>Free Browser Micro-Tools</StudioEyebrow>
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight">
              Free Technical Calculators &amp; Architecture Checklists
            </h1>
            <p className="text-base text-[#4a4a4a] leading-relaxed">
              Built by SantoGe&apos;s 80-person engineering team for international CTOs, founders, and product leads evaluating builds in USA, UK, UAE, Canada &amp; Australia.
            </p>
          </div>
          <div className="lg:col-span-5">
            <HeroOrbitalVisualSvg
              eyebrow="Zero Signup Utilities"
              title="JSON-LD, AWS vs Azure FinOps & Security Checklists"
              nodes={["JSON-LD Generator", "AWS vs Azure", "Compliance Audit", "2026 Cost Index"]}
              footerLeft="100% Free Client-Side"
              footerRight="Built by SantoGe Architects"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TOOLS.map((tool) => {
            const Icon = tool.icon
            return (
              <Link
                key={tool.href}
                href={tool.href}
                className="sg-glass p-7 hover:border-[#e01e1e] transition-colors flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#e01e1e]/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#e01e1e]" />
                  </div>
                  <span className="block sg-mono text-[#e01e1e]">{tool.tag}</span>
                  <h2 className="text-xl font-semibold leading-snug">{tool.title}</h2>
                  <p className="text-sm text-[#4a4a4a] leading-relaxed">{tool.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#111111]">
                  Launch Free Tool <ArrowRight className="w-3.5 h-3.5 text-[#e01e1e]" />
                </span>
              </Link>
            )
          })}
        </div>

        <section className="sg-glass p-7 space-y-4">
          <StudioEyebrow>Country Engineering Directories</StudioEyebrow>
          <div className="flex flex-wrap gap-3">
            {[
              { href: "/us", label: "USA Engineering (USD)" },
              { href: "/uk", label: "UK Engineering (GBP)" },
              { href: "/ae", label: "UAE / Dubai Engineering (AED)" },
              { href: "/ca", label: "Canada Engineering (CAD)" },
              { href: "/au", label: "Australia Engineering (AUD)" },
              { href: "/reports/global-it-outsourcing-cost-index-2026", label: "2026 Global Cost Index Report" },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="sg-pill-btn-outline text-xs py-2.5 px-4">
                {item.label}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </StudioPage>
  )
}
