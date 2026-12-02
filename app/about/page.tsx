"use client"

import Link from "next/link"
import { ArrowLeft, ArrowRight, Brain, Globe2, Mail, MapPin, Phone, Target } from "lucide-react"
import KineticBloom from "@/components/kinetic-bloom"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"

const stats = [
  { label: "Deployments", value: "500+", detail: "AI Systems Deployed" },
  { label: "Reliability", value: "99.9%", detail: "Uptime Achieved" },
  { label: "Operations", value: "24/7", detail: "AI Monitoring" },
  { label: "Impact", value: "300%", detail: "Avg ROI Increase" },
]

const pillars = [
  "24/7 AI-powered systems that never sleep",
  "Custom AI solutions tailored to your business",
  "Proven track record with 500+ deployments",
  "99.9% uptime guarantee with real-time monitoring",
  "Expert team specializing in AI infrastructure",
  "Comprehensive support and maintenance",
]

export default function AboutPage() {
  return (
    <StudioPage watermark="STUDIO">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 sg-mono hover:text-[#e01e1e] transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home
        </Link>

        {/* Hero */}
        <StudioReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
            <div className="lg:col-span-7 space-y-6">
              <StudioEyebrow>01 — About SantoGe</StudioEyebrow>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-tight">
                Engineering intelligent infrastructure for modern enterprises.
              </h1>
              <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed max-w-2xl">
                Pioneering the future of business automation with cutting-edge AI infrastructure and intelligent digital
                ecosystems from Thiruvananthapuram, Kerala to global markets.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/services-industries" className="sg-pill-btn">
                  Explore Capabilities
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/contact" className="sg-pill-btn-outline">
                  Start a Conversation
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="sg-glass p-6 sm:p-8 flex flex-col items-center justify-center relative overflow-hidden">
                <div className="w-full flex items-center justify-between mb-2">
                  <span className="sg-mono">Identity · Kinetic Emblem</span>
                  <span className="sg-tag sg-tag-accent">Live</span>
                </div>
                <KineticBloom />
              </div>
            </div>
          </div>
        </StudioReveal>

        {/* 4-cell Bento Spec Metrics */}
        <StudioReveal delay={80}>
          <div className="sg-spec-grid grid grid-cols-2 lg:grid-cols-4 mb-20">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`p-7 sm:p-8 flex flex-col gap-2 border-black/10 ${
                  idx < 3 ? "lg:border-r" : ""
                } ${idx % 2 === 0 ? "border-r lg:border-r" : ""} ${idx < 2 ? "border-b lg:border-b-0" : ""}`}
              >
                <span className="sg-mono">{stat.label}</span>
                <strong className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#e01e1e]">
                  {stat.value}
                </strong>
                <span className="text-sm text-[#4a4a4a]">{stat.detail}</span>
              </div>
            ))}
          </div>
        </StudioReveal>

        {/* Mission & Vision */}
        <StudioReveal delay={120}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-24">
            <div className="sg-glass sg-glass-hover p-8 sm:p-10 space-y-5">
              <div className="flex items-center justify-between">
                <span className="sg-mono">01 — Mission</span>
                <div className="w-11 h-11 rounded-full bg-[#e01e1e]/10 flex items-center justify-center">
                  <Target className="w-5 h-5 text-[#e01e1e]" />
                </div>
              </div>
              <h2 className="sg-card-title text-2xl sm:text-3xl font-semibold">Our Mission</h2>
              <p className="text-[#4a4a4a] leading-relaxed">
                To empower businesses with AI-driven digital infrastructure that automates processes, scales
                operations, and creates intelligent ecosystems that work 24/7. We believe every business deserves access
                to cutting-edge AI technology that transforms how they operate and grow.
              </p>
            </div>

            <div className="sg-glass sg-glass-hover p-8 sm:p-10 space-y-5">
              <div className="flex items-center justify-between">
                <span className="sg-mono">02 — Vision</span>
                <div className="w-11 h-11 rounded-full bg-black/5 flex items-center justify-center">
                  <Brain className="w-5 h-5 text-[#111111]" />
                </div>
              </div>
              <h2 className="sg-card-title text-2xl sm:text-3xl font-semibold">Our Vision</h2>
              <p className="text-[#4a4a4a] leading-relaxed">
                To be the leading provider of AI-powered digital ecosystems, creating a world where intelligent
                automation drives business success. We envision a future where every business process is optimized by
                AI, enabling unprecedented growth and efficiency.
              </p>
            </div>
          </div>
        </StudioReveal>

        {/* Global Presence */}
        <StudioReveal delay={160}>
          <div className="mb-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="space-y-3">
                <StudioEyebrow>02 — Global Excellence</StudioEyebrow>
                <h2>Registered across UK &amp; India.</h2>
              </div>
              <p className="text-sm sm:text-base text-[#4a4a4a] max-w-md">
                Registered in the United Kingdom and India with a dedicated 24/7 engineering delivery center in
                Thiruvananthapuram.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="sg-glass sg-glass-hover p-8 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="sg-mono">Region 01</span>
                  <div className="w-12 h-12 rounded-2xl bg-[#e01e1e]/10 flex items-center justify-center overflow-hidden p-2">
                    <svg className="w-8 h-8" viewBox="0 0 100 100" fill="none">
                      <image href="/images/uk-map.png" width="100" height="100" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-semibold">United Kingdom</h3>
                <p className="text-sm text-[#4a4a4a] leading-relaxed">
                  Officially registered and authorized to deliver world-class AI and digital solutions to international
                  markets.
                </p>
              </div>

              <div className="sg-glass sg-glass-hover p-8 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="sg-mono">Region 02</span>
                  <div className="w-12 h-12 rounded-2xl bg-[#e01e1e]/10 flex items-center justify-center overflow-hidden p-2">
                    <svg className="w-8 h-8" viewBox="0 0 100 100" fill="none">
                      <image href="/images/india-map.png" width="100" height="100" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-semibold">India</h3>
                <p className="text-sm text-[#4a4a4a] leading-relaxed">
                  Registered entity in India to serve the growing demand for AI-driven digital transformation across the
                  region.
                </p>
              </div>

              <div className="sg-glass sg-glass-hover p-8 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="sg-mono">Hub 03</span>
                  <div className="w-12 h-12 rounded-2xl bg-[#e01e1e] flex items-center justify-center text-white">
                    <Globe2 className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold">Delivery Center</h3>
                <p className="text-sm text-[#4a4a4a] leading-relaxed">
                  Thiruvananthapuram, Kerala serves as our strategic hub for development, innovation, and 24/7
                  operations.
                </p>
              </div>
            </div>
          </div>
        </StudioReveal>

        {/* Delivery Center + Why Choose Us */}
        <StudioReveal delay={200}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 sg-glass p-8 sm:p-10 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <StudioEyebrow>03 — Headquarters</StudioEyebrow>
                <h2 className="text-3xl font-semibold">Delivery Center</h2>
              </div>

              <div className="sg-spec-grid grid grid-cols-1 divide-y divide-black/10">
                <div className="p-5 flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#e01e1e] mt-1 shrink-0" />
                  <div>
                    <span className="sg-mono block mb-1">Thiruvananthapuram, Kerala</span>
                    <p className="text-sm text-[#3a3a3a] leading-relaxed">
                      4th Floor, Capital Towers, Statue, Palayam, Thiruvananthapuram, Kerala 695001
                    </p>
                  </div>
                </div>
                <div className="p-5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <Phone className="w-4 h-4 text-[#e01e1e] shrink-0" />
                    <div>
                      <span className="sg-mono block">Phone</span>
                      <span className="text-sm font-semibold">9965050878</span>
                    </div>
                  </div>
                </div>
                <div className="p-5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <Mail className="w-4 h-4 text-[#e01e1e] shrink-0" />
                    <div>
                      <span className="sg-mono block">Email</span>
                      <a href="mailto:hello@santoge.com" className="text-sm font-semibold hover:text-[#e01e1e]">
                        hello@santoge.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#6b6b6b] leading-relaxed border-l-2 border-[#e01e1e] pl-4">
                Operating 24/7 with a dedicated team focused on delivering excellence in AI-driven digital solutions.
              </p>
            </div>

            <div className="lg:col-span-7 sg-glass p-8 sm:p-10 space-y-6">
              <div className="space-y-3">
                <StudioEyebrow>04 — Standards</StudioEyebrow>
                <h2>Why Choose Us</h2>
              </div>

              <div className="grid gap-3">
                {pillars.map((item, index) => (
                  <div key={index} className="sg-step-row px-5 py-4 pl-6 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span className="sg-mono text-[#e01e1e]">0{index + 1}</span>
                      <span className="text-sm sm:text-base font-medium text-[#111111]">{item}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link href="/contact" className="sg-pill-btn">
                  Get Started Today
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </StudioReveal>
      </div>
    </StudioPage>
  )
}
