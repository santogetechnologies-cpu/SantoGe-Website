"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2, Lock, ShieldCheck } from "lucide-react"
import { StudioEyebrow, StudioPage } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import ProductPreview from "@/components/product-preview"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import FaqSection from "@/components/faq-section"
import { ArchitecturePipelineSvg } from "@/components/animated-visuals"
import { securityFaqs } from "@/lib/faq-data"

const controls = [
  {
    title: "UK-Registered IP & Mutual NDA Governance",
    points: [
      "Enforceable UK contractual IP ownership assigning every repository commit to your organization",
      "Standard mutual NDA executed prior to sharing sensitive briefs or repositories",
      "Direct ownership inside your GitHub/GitLab, AWS, Azure, and GCP accounts from Day 1",
    ],
  },
  {
    title: "Application & Database Isolation (SOC 2 / GDPR Conscious)",
    points: [
      "PostgreSQL Row-Level Security (RLS) preventing cross-tenant data access",
      "SAML 2.0 / OIDC Enterprise SSO (Okta, Microsoft Entra ID) & RBAC permission gates",
      "Encrypted secrets management, TLS 1.3 in transit, KMS encryption at rest & audit trails",
    ],
  },
  {
    title: "Private VPC AI & Zero Model Training",
    points: [
      "Azure OpenAI regional EU/UK/US or AWS Bedrock VPC endpoints with zero training retention",
      "Automated PII detection & redaction prior to external LLM prompting",
      "Document ACL permission verification at vector retrieval time before context enters prompts",
    ],
  },
  {
    title: "Secure SDLC, Automated QA & CI/CD",
    points: [
      "Mandatory pull-request peer review across our 80+ engineering team — zero unreviewed deploys",
      "Automated dependency CVE scanning, parameterized queries & OWASP API checks",
      "Terraform Infrastructure-as-Code with staging-to-production release parity",
    ],
  },
]

export default function SecurityCompliancePage() {
  return (
    <StudioPage watermark="SECURITY">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          <div className="lg:col-span-7 space-y-6">
            <StudioEyebrow>Enterprise Security &amp; Legal Trust</StudioEyebrow>
            <h1 className="text-3xl sm:text-5xl font-semibold leading-[1.03] tracking-tight">
              Security, GDPR Residency &amp; 100% Code Ownership Standards.
            </h1>
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-black/10 text-sm sm:text-base text-[#3a3a3a] leading-relaxed">
              <strong className="text-[#111111] block mb-1">Answer-First Governance Overview</strong>
              Enterprise legal, DPO, and CTO teams partner with SantoGe because all IP commits stay inside your repos,
              regional EU/UK/US cloud deployments keep data strictly pinned to local borders, and UK-registered corporate
              terms enforce clean NDA and IP assignment.
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/niches/iso-27001-soc2-multi-tenant-saas-remediation" className="sg-pill-btn">
                SOC 2 / ISO Hardening Service <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/free-architecture-audit" className="sg-pill-btn-outline">
                Request Security &amp; Cloud Audit
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <MultiStepEnquiryForm compact sourceLabel="hero_security_compliance" />
          </div>
        </div>

        <TrustStrip />

        <ProductPreview
          kind={"compliance"}
          title={"Continuous security, visible in real time"}
          intro={"Controls are monitored continuously, not checked once a year, and every change leaves an audit trail."}
          points={["MFA, encryption and audit logs enforced by default", "Data residency pinned to your region", "Evidence ready for SOC 2, GDPR and HIPAA reviews", "Security scanning on every release"]}
        />

        <div className="mb-14">
          <ArchitecturePipelineSvg countryShort="VPC" cloudRegion="EU / UK / US / UAE Sovereign VPC" compliance="GDPR · HIPAA · SOC 2 · NDA" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {controls.map((c) => (
            <div key={c.title} className="sg-glass p-7 space-y-4">
              <div className="flex items-center gap-2 text-[#e01e1e]">
                <Lock className="w-4 h-4" />
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h2 className="text-xl font-semibold text-[#111111]">{c.title}</h2>
              <ul className="space-y-2.5">
                {c.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-[#3a3a3a]">
                    <CheckCircle2 className="w-4 h-4 text-[#e01e1e] mt-0.5 shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <FaqSection eyebrow="Security FAQs" heading="Procurement & DPO Questions" items={securityFaqs} />

        <MultiStepEnquiryForm sourceLabel="security_compliance_bottom" />
      </div>
    </StudioPage>
  )
}
