"use client"

import { useState } from "react"
import Link from "next/link"
import { CheckSquare, ShieldCheck, Square } from "lucide-react"
import { StudioEyebrow, StudioPage } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { AnnotatedBlueprintSvg } from "@/components/animated-visuals"

const CONTROLS = [
  "Customer data stored solely inside sovereign regional VPC (AWS us-east-1, London eu-west-2, Dubai me-central-1, etc.)",
  "Private LLM inference zero-data-retention contracts enabled (no model training on client inputs)",
  "PostgreSQL Row-Level Security (RLS) separating multi-tenant workspaces cleanly",
  "SAML 2.0 / OIDC SSO + MFA enforced for enterprise admin roles",
  "Immutable write-once audit logs capturing every PII/PHI/ledger mutation",
  "Automated Playwright regression & security header checks running on every PR",
  "Signed mutual NDA + BAA / DPA + 100% client GitHub IP assignment in place",
  "Encrypted backups verified via periodic restore drills inside separate availability zones",
]

export default function ComplianceChecklistPage() {
  const [checked, setChecked] = useState<number[]>([0, 6])

  const toggle = (idx: number) => {
    setChecked((prev) => (prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]))
  }

  const score = Math.round((checked.length / CONTROLS.length) * 100)

  return (
    <StudioPage watermark="COMPLIANCE">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-16 space-y-10">
        <div className="space-y-3">
          <StudioEyebrow>Free Regulated Engineering Tool</StudioEyebrow>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight">
            GDPR, HIPAA, FINRA, FCA &amp; DIFC Technical Compliance Checklist
          </h1>
          <p className="text-sm sm:text-base text-[#4a4a4a] max-w-3xl">
            Audit your current SaaS, fintech, or telehealth stack against 8 mandatory enterprise procurement &amp; regulator engineering controls.
          </p>
        </div>

        <div className="sg-glass p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-4">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-6 h-6 text-[#e01e1e]" />
              <strong className="text-xl font-semibold">Readiness Score: {score}%</strong>
            </div>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-black/5">
              {checked.length} of {CONTROLS.length} Controls Verified
            </span>
          </div>

          <div className="space-y-2.5">
            {CONTROLS.map((ctrl, idx) => {
              const ok = checked.includes(idx)
              return (
                <button
                  key={ctrl}
                  type="button"
                  onClick={() => toggle(idx)}
                  className={`w-full p-4 rounded-2xl border text-left flex items-start gap-3 transition-colors cursor-pointer ${
                    ok ? "border-[#e01e1e] bg-[#e01e1e]/[0.04]" : "border-black/10 bg-white/80 hover:border-black/30"
                  }`}
                >
                  {ok ? <CheckSquare className="w-5 h-5 text-[#e01e1e] shrink-0 mt-0.5" /> : <Square className="w-5 h-5 text-black/30 shrink-0 mt-0.5" />}
                  <span className="text-sm text-[#111111]">{ctrl}</span>
                </button>
              )
            })}
          </div>

          <div className="flex flex-wrap gap-3 pt-3">
            <Link href="/us/hipaa-compliant-telehealth-app-development" className="sg-pill-btn text-xs">
              US HIPAA Engineering
            </Link>
            <Link href="/uk/fca-fintech-software-agency" className="sg-pill-btn-outline text-xs">
              UK FCA &amp; GDPR Systems
            </Link>
            <Link href="/ae/difc-fintech-app-development" className="sg-pill-btn-outline text-xs">
              UAE DIFC Engineering
            </Link>
            <Link href="/free-architecture-audit" className="sg-pill-btn-outline text-xs">
              Request 48h Security Audit
            </Link>
          </div>
        </div>

        <TrustStrip />

        <AnnotatedBlueprintSvg
          eyebrow="Regulated Security Blueprint"
          title="SOC 2, UK/EU GDPR, HIPAA & UAE PDPL Multi-Tenant Isolation"
          layers={[
            "SAML SSO & Strict MFA",
            "Zero-Retention Private AI",
            "PostgreSQL Tenant RLS",
            "Immutable Audit & CI Checks",
          ]}
          imageSrc="/images/case-ecommerce.svg"
        />

        <MultiStepEnquiryForm compact sourceLabel="tool_compliance" />
      </div>
    </StudioPage>
  )
}
