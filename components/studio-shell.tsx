"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react"
import "@/app/studio.css"

export function StudioPage({
  watermark,
  children,
}: {
  watermark: string
  children: React.ReactNode
}) {
  return (
    <div className="sg-page">
      <div className="sg-backdrop" aria-hidden="true" />
      <div
        className="sg-watermark"
        aria-hidden="true"
        style={{ "--n": Math.max(4, watermark.length) } as React.CSSProperties}
      >
        {watermark}
      </div>
      <div className="relative z-10 pt-28 md:pt-36">{children}</div>
      <StudioFooter />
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
          <div className="lg:col-span-5 space-y-4">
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
              We design and engineer web applications, custom software, and intelligent automation systems with architectural precision.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="sg-tag">Thiruvananthapuram</span>
              <span className="sg-tag">United Kingdom</span>
              <span className="sg-tag sg-tag-accent">24/7 Operations</span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <p className="sg-mono mb-4">Navigation</p>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: "Home", href: "/" },
                  { label: "About", href: "/about" },
                  { label: "Services & Industries", href: "/services-industries" },
                  { label: "Case Studies", href: "/case-studies" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[#4a4a4a] hover:text-[#e01e1e] transition-colors inline-flex items-center gap-1"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="sg-mono mb-4">Programs & Journal</p>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: "Blog", href: "/blog" },
                  { label: "Internships", href: "/internships" },
                  { label: "Careers", href: "/careers" },
                  { label: "Request a Demo", href: "/request-demo" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[#4a4a4a] hover:text-[#e01e1e] transition-colors inline-flex items-center gap-1"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="sg-mono mb-4">Direct Contact</p>
              <ul className="space-y-3 text-sm text-[#4a4a4a]">
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#e01e1e] mt-0.5 shrink-0" />
                  <a href="mailto:hello@santoge.com" className="hover:text-[#e01e1e] transition-colors">
                    hello@santoge.com
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#e01e1e] mt-0.5 shrink-0" />
                  <a href="tel:+917708807942" className="hover:text-[#e01e1e] transition-colors">
                    +91 7708807942
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#e01e1e] mt-0.5 shrink-0" />
                  <span className="text-xs leading-relaxed">
                    4th Floor, Capital Towers, Statue, Palayam, Thiruvananthapuram, Kerala 695001
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="sg-mono">
            © {new Date().getFullYear()} SantoGe Technologies — Engineered with precision
          </p>
          <Link
            href="/contact"
            className="sg-mono text-[#e01e1e] hover:underline inline-flex items-center gap-1"
          >
            Start a project <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  )
}
