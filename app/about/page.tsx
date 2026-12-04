"use client"

import Link from "next/link"
import { ArrowRight, Brain, CheckCircle2, Globe2, Mail, MapPin, Phone, ShieldCheck, Users } from "lucide-react"
import KineticBloom from "@/components/kinetic-bloom"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"
import { AnnotatedBlueprintSvg, LiveOverlapTimelineSvg } from "@/components/animated-visuals"
import TrustStrip from "@/components/trust-strip"
import CinematicBand from "@/components/cinematic-band"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"

const teamBreakdown = [
  { role: "Full Stack, Web & Mobile Engineers", detail: "React, Next.js, Node.js, Python, Flutter & Cloud APIs" },
  { role: "AI / ML Engineers", detail: "LLM agents, RAG knowledge assistants, computer vision & ML pipelines" },
  { role: "UI/UX Designers & Business Analysts", detail: "Figma product systems, ERP discovery & domain architecture" },
  { role: "QA Automation & DevOps Engineers", detail: "Playwright end-to-end QA, AWS/Azure/GCP CI/CD & SLA monitoring" },
  { role: "Dedicated Project Managers", detail: "Agile sprint governance overlapping US, UK, AU, CA, UAE & EU hours" },
]

const leadershipSlots = [
  { name: "UK Governance & Commercial Lead", title: "Contracting, Client Governance & NDA Oversight", roleTag: "United Kingdom Entity" },
  { name: "Principal Architecture & AI Lead", title: "System Architecture, Custom AI, RAG & MCP Engineering", roleTag: "Engineering Leadership" },
  { name: "Head of Delivery & QA/DevOps", title: "80-Person India Centre, Sprints & SLA Operations", roleTag: "Thiruvananthapuram Hub" },
]

export default function AboutPage() {
  return (
    <StudioPage watermark="ABOUT">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        {/* Hero */}
        <StudioReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            <div className="lg:col-span-7 space-y-6">
              <StudioEyebrow>01 — Company &amp; Structure</StudioEyebrow>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-tight">
                UK-Registered Software Engineering Company — 80+ People in India.
              </h1>
              <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed max-w-2xl">
                <strong>Answer-first overview:</strong> SantoGe Technologies is legally registered in the United
                Kingdom with an 80-person in-house delivery centre in Thiruvananthapuram, India. We build custom
                software, AI systems, and ERPs for businesses in the USA, UK, Australia, Canada, UAE, and Europe under
                strict NDA and 100% code ownership.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a href="#estimate" className="sg-pill-btn">
                  Get a Free Estimate
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link href="/hire-developers" className="sg-pill-btn-outline">
                  Hire Developers (80+ Pool)
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="sg-glass p-6 sm:p-8 flex flex-col items-center justify-center">
                <div className="w-full flex items-center justify-between mb-2">
                  <span className="sg-mono">80+ Engineers · UK-Registered</span>
                  <span className="sg-tag sg-tag-accent">India Delivery Hub</span>
                </div>
                <KineticBloom />
              </div>
            </div>
          </div>
        </StudioReveal>

        <TrustStrip />

        <CinematicBand
          kicker="About SantoGe"
          headline="A permanent team, engineering software that lasts."
          sub="Eighty-plus in-house engineers, designers and architects, contracted through a UK-registered company and accountable for every release."
          backdrop="TEAM"
          tone="light"
          stats={[{ value: "80+", label: "in-house engineers" }, { value: "6", label: "regions served" }, { value: "100%", label: "IP transferred" }]}
        />

        {/* Honest 80-Person Team Makeup */}
        <StudioReveal delay={80}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
            <div className="lg:col-span-7 sg-glass p-8 sm:p-10 space-y-6">
              <StudioEyebrow>02 — In-House Engineering Bench</StudioEyebrow>
              <h2 className="text-2xl sm:text-3xl font-semibold">80 specialists across every delivery discipline</h2>
              <p className="text-sm text-[#4a4a4a] leading-relaxed">
                Unlike brokerages that subcontract to anonymous freelancers, our 80-person permanent staff collaborates
                under shared engineering standards, automated QA pipelines, and dedicated solution architecture:
              </p>
              <div className="space-y-3">
                {teamBreakdown.map((item, idx) => (
                  <div key={item.role} className="sg-step-row px-5 py-4 pl-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="sg-mono text-[#e01e1e] mr-2">0{idx + 1}</span>
                      <strong className="text-sm sm:text-base font-semibold text-[#111111]">{item.role}</strong>
                    </div>
                    <span className="text-xs text-[#4a4a4a]">{item.detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Legal Structure & Verified Contact */}
            <div className="lg:col-span-5 sg-glass p-8 sm:p-10 space-y-6">
              <StudioEyebrow>03 — Legal &amp; Operations</StudioEyebrow>
              <h2 className="text-2xl font-semibold">Honest corporate structure</h2>
              <div className="space-y-4 text-sm text-[#4a4a4a] leading-relaxed">
                <div className="p-4 rounded-2xl bg-black/[0.03] border border-black/10 space-y-1">
                  <div className="flex items-center gap-2 font-semibold text-[#111111]">
                    <ShieldCheck className="w-4 h-4 text-[#e01e1e]" />
                    UK-Registered Entity
                  </div>
                  <p className="text-xs">
                    UK-registered company governance and international billing in GBP, USD, AUD, CAD, EUR &amp; AED.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-black/[0.03] border border-black/10 space-y-1">
                  <div className="flex items-center gap-2 font-semibold text-[#111111]">
                    <Globe2 className="w-4 h-4 text-[#e01e1e]" />
                    India Delivery Centre (80+ Staff)
                  </div>
                  <p className="text-xs flex items-start gap-1.5 pt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#e01e1e] mt-0.5 shrink-0" />
                    4th Floor, Capital Towers, Statue, Palayam, Thiruvananthapuram, Kerala 695001, India
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-black/[0.03] border border-black/10 space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    <Phone className="w-3.5 h-3.5 text-[#e01e1e]" />
                    <a href="tel:+917708807942" className="font-semibold text-[#111111] hover:text-[#e01e1e]">
                      +91 7708807942
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Mail className="w-3.5 h-3.5 text-[#e01e1e]" />
                    <a href="mailto:hello@santoge.com" className="font-semibold text-[#111111] hover:text-[#e01e1e]">
                      hello@santoge.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link href="/how-we-work" className="sg-pill-btn text-xs">
                  Our Delivery Process <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link href="/pricing" className="sg-pill-btn-outline text-xs">
                  Pricing Models
                </Link>
              </div>
            </div>
          </div>
        </StudioReveal>

        {/* Leadership Placeholders (Rule #2 compliance) */}
        <StudioReveal delay={120}>
          <div className="mb-20 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <StudioEyebrow>04 — Leadership</StudioEyebrow>
                <h2 className="text-2xl sm:text-3xl font-semibold">Named leadership accountable for every build</h2>
              </div>
              <Link href="/case-studies" className="sg-mono text-[#e01e1e] hover:underline">
                View Case Studies →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {leadershipSlots.map((leader) => (
                <div key={leader.name} className="sg-glass p-6 space-y-3">
                  <span className="sg-tag sg-tag-accent text-[11px]">{leader.roleTag}</span>
                  <h3 className="text-lg font-semibold text-[#111111]">{leader.name}</h3>
                  <p className="text-xs text-[#4a4a4a]">{leader.title}</p>
                </div>
              ))}
            </div>
          </div>
        </StudioReveal>

        <div className="space-y-6 mb-16">
          <LiveOverlapTimelineSvg />
          <AnnotatedBlueprintSvg
            eyebrow="UK Legal Entity + 80+ India Hub"
            title="One Unified Engineering Spine Across Global Timezones"
            layers={[
              "UK Contract & IP Ownership",
              "80+ In-House Senior Devs",
              "Zero Freelance Outsourcing",
              "SOC 2 & GDPR CI Controls",
            ]}
            imageSrc="/images/blog-transformation.svg"
          />
        </div>

        {/* Internal Links Hub + MultiStep Form */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
          {[
            { title: "Custom Software & AI Services", href: "/services", desc: "Explore all 11 specialized engineering offerings." },
            { title: "Interactive Cost Estimator", href: "/cost-estimator", desc: "Check indicative budget & delivery weeks in 60s." },
            { title: "Hire Pre-Vetted Developers", href: "/hire-developers", desc: "Scale with AI/ML, Python, React, Node.js & Flutter talent." },
          ].map((box) => (
            <Link key={box.href} href={box.href} className="sg-glass sg-glass-hover p-6 space-y-2">
              <div className="flex items-center justify-between text-[#e01e1e]">
                <Brain className="w-4 h-4" />
                <ArrowRight className="w-4 h-4" />
              </div>
              <h3 className="text-base font-semibold text-[#111111]">{box.title}</h3>
              <p className="text-xs text-[#4a4a4a]">{box.desc}</p>
            </Link>
          ))}
        </div>

        <MultiStepEnquiryForm sourceLabel="about_page" />
      </div>
    </StudioPage>
  )
}
