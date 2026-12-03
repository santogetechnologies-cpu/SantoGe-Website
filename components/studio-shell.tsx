"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react"
import "@/app/studio.css"
import NonHomeStickyBar from "@/components/non-home-sticky-bar"
import NonHomeAnalytics from "@/components/non-home-analytics"
import { trackConversionEvent } from "@/lib/analytics"

export function StudioPage({
  watermark,
  children,
}: {
  watermark: string
  children: React.ReactNode
}) {
  return (
    <div className="sg-page pb-16 md:pb-0">
      <NonHomeAnalytics />
      <div className="sg-backdrop" aria-hidden="true" />
      <div
        className="sg-watermark"
        aria-hidden="true"
        style={{ "--n": Math.max(4, watermark.length) } as React.CSSProperties}
      >
        {watermark}
      </div>
      <div className="relative z-10 pt-20 md:pt-20">
        {/* Non-Home Conversion Availability Bar (Never renders on /) */}
        <div className="w-full bg-[#111111] text-[#FAFAF7] border-b border-black/15 px-4 py-2 text-center text-[11px] sm:text-xs tracking-wide">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-[#e01e1e] animate-pulse" aria-hidden="true" />
              UK-Registered · 80+ In-House Engineers in India
            </span>
            <span className="text-white/50 hidden sm:inline">|</span>
            <span className="text-white/85 hidden sm:inline">Serving USA, UK, AU, CA, UAE &amp; Europe under Mutual NDA</span>
            <Link
              href="/free-architecture-audit"
              className="text-[#ff6b8b] hover:text-white font-semibold underline underline-offset-2"
            >
              Claim Free Architecture Audit →
            </Link>
          </div>
        </div>

        <div className="pt-8 md:pt-14">{children}</div>
      </div>
      <StudioFooter />
      <NonHomeStickyBar />
    </div>
  )
}

export function StudioEyebrow({ children }: { children: React.ReactNode }) {
  return <span className="sg-eyebrow">{children}</span>
}

export function StudioReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true)
          obs.disconnect()
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" },
    )
    obs.observe(el)
    const fallback = window.setTimeout(() => setShown(true), 600)
    return () => {
      obs.disconnect()
      window.clearTimeout(fallback)
    }
  }, [])

  return (
    <div
      ref={ref}
      className={`sg-reveal ${shown ? "is-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export function StudioFooter() {
  return (
    <footer className="sg-footer mt-24 border-t border-black/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-black/10">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <span
                className="w-4 h-4 rounded-full inline-block"
                style={{
                  background: "conic-gradient(from 200deg, #E01E1E, #111111, #E01E1E)",
                  boxShadow: "inset 0 0 0 3px #FAFAF7, 0 0 0 1px #111111",
                }}
                aria-hidden="true"
              />
              <span className="font-semibold text-base tracking-tight text-[#111111]">
                SantoGe Technologies
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#4a4a4a] max-w-md">
              UK-registered software engineering company with an 80+ person delivery centre in India. Serving clients
              in the USA, UK, Australia, Canada, UAE, and Europe.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="sg-tag">UK-Registered</span>
              <span className="sg-tag">80+ Engineers (India)</span>
              <span className="sg-tag sg-tag-accent">100% IP Ownership</span>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <p className="sg-mono mb-4">Core Services</p>
              <ul className="space-y-2 text-xs sm:text-sm">
                {[
                  { label: "Custom Software", href: "/services/custom-software-development" },
                  { label: "AI Integration", href: "/services/ai-integration" },
                  { label: "Custom AI & Agents", href: "/services/custom-ai-development" },
                  { label: "ERP Development", href: "/services/erp-development" },
                  { label: "SaaS & MVP", href: "/services/saas-mvp-development" },
                  { label: "Cloud & DevOps", href: "/services/cloud-devops" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-[#4a4a4a] hover:text-[#e01e1e] transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="sg-mono mb-4">Niches &amp; CET Regions</p>
              <ul className="space-y-2 text-xs sm:text-sm">
                {[
                  { label: "Specialist Niches Hub", href: "/niches" },
                  { label: "Hire Developers Hub", href: "/hire-developers" },
                  { label: "Solutions Directory", href: "/solutions" },
                  { label: "DACH (DE / AT / CH · CET)", href: "/eu-dach" },
                  { label: "Nordics & Benelux (CET)", href: "/eu-nordics" },
                  { label: "UK · US · AU · CA · UAE", href: "/uk" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-[#4a4a4a] hover:text-[#e01e1e] transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="sg-mono mb-4">Tools &amp; Proof</p>
              <ul className="space-y-2 text-xs sm:text-sm">
                {[
                  { label: "Cost Estimator", href: "/cost-estimator" },
                  { label: "ROI Calculator", href: "/roi-calculator" },
                  { label: "RFP Scope Generator", href: "/rfp-scope-generator" },
                  { label: "Free Architecture Audit", href: "/free-architecture-audit" },
                  { label: "Tech Stack Practices", href: "/tech" },
                  { label: "Case Studies", href: "/case-studies" },
                  { label: "Pricing & Buyer Guides", href: "/pricing" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-[#4a4a4a] hover:text-[#e01e1e] transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="sg-mono mb-4">Direct Contact</p>
              <ul className="space-y-3 text-xs sm:text-sm text-[#4a4a4a]">
                <li className="flex items-start gap-2">
                  <Mail className="w-4 h-4 text-[#e01e1e] mt-0.5 shrink-0" />
                  <a href="mailto:hello@santoge.com" className="hover:text-[#e01e1e] transition-colors">
                    hello@santoge.com
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-[#e01e1e] mt-0.5 shrink-0" />
                  <a
                    href="tel:+917708807942"
                    onClick={() => trackConversionEvent("click_phone", { placement: "footer" })}
                    className="hover:text-[#e01e1e] transition-colors"
                  >
                    +91 7708807942
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#e01e1e] mt-0.5 shrink-0" />
                  <span className="text-xs leading-relaxed">
                    Delivery Centre: Capital Towers, Statue, Palayam, Thiruvananthapuram, India 695001
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="sg-mono">
            © {new Date().getFullYear()} SantoGe Technologies · UK-Registered · Delivery Centre in India
          </p>
          <div className="flex items-center gap-5">
            <Link href="/careers" className="sg-mono hover:text-[#e01e1e]">
              Careers
            </Link>
            <Link
              href="/contact#estimate"
              className="sg-mono text-[#e01e1e] hover:underline inline-flex items-center gap-1"
            >
              Get a Free Estimate <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
