"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react"
import { usePathname } from "next/navigation"
import "@/app/studio.css"
import "@/app/scenes.css"
import { breadcrumbFor } from "@/lib/breadcrumb-names"
import { themeFor, themeStyle } from "@/lib/page-theme"
import NonHomeStickyBar from "@/components/non-home-sticky-bar"
import FastPages from "@/components/fast-pages"
import NonHomeAnalytics from "@/components/non-home-analytics"
import NonHomeGeoTopBar from "@/components/non-home-geo-topbar"
import { TechLogoCloud } from "@/components/tech-logo"
import { trackConversionEvent } from "@/lib/analytics"

export function StudioPage({
  watermark,
  children,
  themeSeed,
  clean = false,
}: {
  watermark: string
  children: React.ReactNode
  /** editorial layout: no backdrop, watermark, logo wall or pre-footer strip */
  clean?: boolean
  /** override the theme seed (defaults to the current pathname) */
  themeSeed?: string
}) {
  const pathname = usePathname() || "/"
  const theme = themeFor(themeSeed || pathname)
  const crumbs = breadcrumbFor(pathname)
  return (
    <div
      className={`sg-page pb-24 lg:pb-0 ${clean ? "is-clean" : ""}`}
      data-palette={theme.palette.name}
      data-pattern={theme.pattern}
      style={themeStyle(theme)}
    >
      <FastPages />
      {crumbs && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />}
      <NonHomeAnalytics />
      {!clean && (
        <>
      <div className="sg-backdrop" aria-hidden="true">
        <span className="sg-aurora a1" />
        <span className="sg-aurora a2" />
        <span className="sg-aurora a3" />
      </div>
      <div
        className="sg-watermark"
        aria-hidden="true"
        style={{ "--n": Math.max(4, watermark.length) } as React.CSSProperties}
      >
        {watermark}
      </div>
        </>
      )}
      <div className="relative z-10 pt-16 lg:pt-[69px]">
        {/* Non-Home Dynamic Geo Conversion Bar (Never renders on /) */}
        <NonHomeGeoTopBar />

        <div className={clean ? "" : "pt-8 md:pt-12"}>{children}</div>

        {!clean && (
          <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16">
            <TechLogoCloud />
          </div>
        )}

        {/* Pre-Footer 3-Path Conversion Strip (Excluded from /) */}
        {!clean && (
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pt-10" aria-label="Next Step Options">
          <div className="sg-glass p-6 sm:p-8 border-[#e01e1e]/20 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <span className="sg-mono text-[#e01e1e] block">UK & India · 80+ In-House Engineers</span>
              <h2 className="text-xl sm:text-2xl font-semibold text-[#111111]">
                Need budget numbers, an audit, or engineers this quarter?
              </h2>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link href="/cost-estimator" className="sg-pill-btn text-xs py-3 px-5">
                60s Cost Estimator
              </Link>
              <Link href="/project-readiness-quiz" className="sg-pill-btn-outline text-xs py-3 px-5">
                Readiness Quiz
              </Link>
              <Link href="/free-architecture-audit" className="sg-pill-btn-outline text-xs py-3 px-5">
                Free 1-Page Audit
              </Link>
              <Link href="/contact#estimate" className="sg-pill-btn-outline text-xs py-3 px-5">
                Get NDA Quote
              </Link>
            </div>
          </div>
        </section>
        )}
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
                  background: "conic-gradient(from 200deg, var(--accent), var(--accent-2), var(--accent))",
                  boxShadow: "inset 0 0 0 3px #FAFAF7, 0 0 0 1px #111111",
                }}
                aria-hidden="true"
              />
              <span className="font-semibold text-base tracking-tight text-[#111111]">
                SantoGe Technologies
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#4a4a4a] max-w-md">
              Software engineering studio, operating in the UK and India, with an 80+ person
              delivery centre in India. Serving clients
              in the USA, UK, Australia, Canada, UAE, and Europe.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="sg-tag">UK & India</span>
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
                  { label: "All Services", href: "/services" },
                  { label: "Services by Sector", href: "/services-industries" },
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
                  { label: "United States", href: "/us" },
                  { label: "United Kingdom", href: "/uk" },
                  { label: "UAE", href: "/ae" },
                  { label: "Canada", href: "/ca" },
                  { label: "Australia", href: "/au" },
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
              <p className="sg-mono mb-4">Tools &amp; Trust</p>
              <ul className="space-y-2 text-xs sm:text-sm">
                {[
                  { label: "Cost Estimator", href: "/cost-estimator" },
                  { label: "ROI Calculator", href: "/roi-calculator" },
                  { label: "RFP Scope Generator", href: "/rfp-scope-generator" },
                  { label: "Free Architecture Audit", href: "/free-architecture-audit" },
                  { label: "Security & GDPR / IP", href: "/security-compliance" },
                  { label: "Why SantoGe (80+ Team)", href: "/why-santoge" },
                  { label: "Case Studies", href: "/case-studies" },
                  { label: "Buyer Guides", href: "/blog" },
                  { label: "Compare Options", href: "/compare" },
                  { label: "Readiness Quiz", href: "/project-readiness-quiz" },
                  { label: "Request a Demo", href: "/request-demo" },
                  { label: "All Free Tools", href: "/tools" },
                  { label: "2026 Cost Index", href: "/reports/global-it-outsourcing-cost-index-2026" },
                  { label: "Industries", href: "/industries" },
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
            © {new Date().getFullYear()} SantoGe Technologies · UK & India · Delivery Centre in India
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy" className="sg-mono hover:text-[#e01e1e]">
              Privacy
            </Link>
            <Link href="/terms" className="sg-mono hover:text-[#e01e1e]">
              Terms
            </Link>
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
