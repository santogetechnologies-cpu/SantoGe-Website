"use client"

import Link from "next/link"
import { ArrowRight, Banknote, Building2, Car, Factory, GraduationCap, Heart, Plane, ShoppingCart } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import CinematicBand from "@/components/cinematic-band"
import ProductPreview from "@/components/product-preview"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { HeroOrbitalVisualSvg } from "@/components/animated-visuals"

const industries = [
  {
    id: 1,
    title: "Healthcare & Medical",
    description: "Patient portals, clinical triage assistants, HL7/FHIR API integrations, and healthcare operations software aligned with privacy standards.",
    icon: Heart,
    solutions: ["Patient & Scheduling Portals", "Document & Clinical RAG", "EHR / Billing Integrations"],
    href: "/services/custom-software-development",
  },
  {
    id: 2,
    title: "E-commerce & Retail",
    description: "Multi-warehouse inventory ERP connectors, AI semantic product search, pricing workflows, and omnichannel customer portals.",
    icon: ShoppingCart,
    solutions: ["Inventory & Order Sync", "AI Catalog Search", "Custom Checkout Portals"],
    href: "/services/erp-development",
  },
  {
    id: 3,
    title: "Financial Services & FinTech",
    description: "Audit-logged B2B SaaS platforms, KYC/AML workflow automation, anomaly alerting, and secure banking/payment integrations.",
    icon: Banknote,
    solutions: ["Transaction Anomaly ML", "KYC Document Automation", "SOC 2 Ready Architecture"],
    href: "/services/custom-ai-development",
  },
  {
    id: 4,
    title: "Manufacturing & Logistics",
    description: "Custom procurement ERPs, vendor portals, IoT telemetry ingestion, and predictive maintenance dashboards.",
    icon: Factory,
    solutions: ["Custom Supply-Chain ERP", "Maintenance Forecasting", "Warehouse Mobile Apps"],
    href: "/services/erp-development",
  },
  {
    id: 5,
    title: "Education & EdTech",
    description: "Multi-tenant LMS web platforms, student administration ERPs, and adaptive learning assistants.",
    icon: GraduationCap,
    solutions: ["Multi-Tenant LMS Platforms", "Administration ERPs", "AI Study Copilots"],
    href: "/services/saas-mvp-development",
  },
  {
    id: 6,
    title: "Real Estate & PropTech",
    description: "Property management portals, lease automation, investor reporting dashboards, and field inspection mobile apps.",
    icon: Building2,
    solutions: ["Property Management Portals", "Tenant & Lease Automation", "Market BI Dashboards"],
    href: "/services/web-app-development",
  },
  {
    id: 7,
    title: "Automotive & Fleet",
    description: "Fleet dispatch software, driver Flutter apps with offline mode, and telematics data pipelines.",
    icon: Car,
    solutions: ["Fleet Dispatch Portals", "Offline Driver Mobile Apps", "Route & Service Alerts"],
    href: "/services/mobile-app-development",
  },
  {
    id: 8,
    title: "Travel & Hospitality",
    description: "Custom booking engines, GDS/OTA API integrations, dynamic packaging portals, and multilingual AI support.",
    icon: Plane,
    solutions: ["Booking & GDS Integrations", "24/7 Multilingual AI Agents", "Revenue & Ops Portals"],
    href: "/services/ai-integration",
  },
]

export default function IndustriesPage() {
  return (
    <StudioPage watermark="INDUSTRIES">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <StudioReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14 sg-hero-spotlight">
            <div className="lg:col-span-7 space-y-6">
              <StudioEyebrow>01 — Regulated &amp; Commercial Sectors</StudioEyebrow>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-tight">
                Industry-calibrated software &amp; AI systems built for global compliance.
              </h1>
              <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed">
                <strong>Answer-first overview:</strong> Our UK-registered, 80-person India engineering centre delivers
                bespoke software, AI integration, and ERP modernization tailored to operational workflows across
                healthcare, fintech, retail, manufacturing, logistics, and SaaS.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#estimate" className="sg-pill-btn">
                  Get Industry Estimate <ArrowRight className="w-4 h-4" />
                </a>
                <Link href="/case-studies" className="sg-pill-btn-outline">
                  Explore Case Studies
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <HeroOrbitalVisualSvg
                eyebrow="Multi-Industry Delivery"
                title="Healthcare, FinTech, ERP & Fleet Systems"
                nodes={["Healthcare EHR", "FinTech Ledgers", "Logistics ERP", "Multi-Tenant SaaS"]}
                footerLeft="Strict Data Residency"
                footerRight="US · UK · UAE · CA · AU · EU"
              />
            </div>
          </div>
        </StudioReveal>

        <TrustStrip />

        <CinematicBand
          kicker="Industries"
          headline="Regulated by default. Fast by design."
          sub="Healthcare, finance, retail and logistics platforms shipped with audit logs, encryption and residency built in."
          backdrop="SECTORS"
          tone="dark"
          stats={[{ value: "GDPR", label: "ready" }, { value: "HIPAA", label: "aligned" }, { value: "SOC 2", label: "evidence" }]}
        />

        <ProductPreview
          kind={"compliance"}
          title={"Compliance you can see, not just read about"}
          intro={"Regulated platforms ship with continuous control monitoring, audit logging and data-residency checks built in."}
          points={["MFA, encryption and audit logs enforced by default", "Data residency pinned to your region", "Evidence ready for SOC 2, GDPR and HIPAA reviews", "Security scanning on every release"]}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {industries.map((industry, idx) => {
            const Icon = industry.icon
            return (
              <div key={industry.id} className="group sg-glass sg-glass-hover p-7 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="sg-mono">0{idx + 1}</span>
                    <div className="w-10 h-10 rounded-xl bg-[#e01e1e]/10 flex items-center justify-center group-hover:bg-[#e01e1e] transition-colors">
                      <Icon className="w-5 h-5 text-[#e01e1e] group-hover:text-white transition-colors" />
                    </div>
                  </div>
                  <h2 className="sg-card-title text-lg font-semibold group-hover:text-[#e01e1e] transition-colors">
                    {industry.title}
                  </h2>
                  <p className="text-sm text-[#4a4a4a] leading-relaxed">{industry.description}</p>
                </div>

                <div className="space-y-4 pt-3 border-t border-black/5">
                  <ul className="space-y-1.5">
                    {industry.solutions.map((solution) => (
                      <li key={solution} className="flex items-center text-xs text-[#4a4a4a]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#e01e1e] mr-2 shrink-0" />
                        {solution}
                      </li>
                    ))}
                  </ul>
                  <Link href={industry.href} className="inline-flex items-center text-xs font-semibold text-[#e01e1e] sg-mono">
                    Explore Solution <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>

        <MultiStepEnquiryForm sourceLabel="industries_page" />
      </div>
    </StudioPage>
  )
}
