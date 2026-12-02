"use client"

import Link from "next/link"
import { ArrowRight, BarChart3, Brain, Cog, Shield, TrendingUp, Zap } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"

const services = [
  {
    code: "01",
    icon: Brain,
    title: "Custom AI and ML Solutions",
    description:
      "Intelligent websites and apps with integrated machine learning, adaptive automation, and intelligent user engagement.",
    features: ["ML Models", "Real-time Intelligence", "Automated Workflows", "Smart Interfaces"],
  },
  {
    code: "02",
    icon: Cog,
    title: "Custom Software Development",
    description:
      "Smart software, dashboards, and internal tools built with adaptive technology tailored to your business logic.",
    features: ["Custom Dashboards", "Business Logic", "Process Automation", "Data Integration"],
  },
  {
    code: "03",
    icon: TrendingUp,
    title: "Advanced Data Analysis & Intelligence",
    description:
      "Transform raw data into strategic insights with AI-driven analytics, predictive modeling, and real-time dashboards.",
    features: ["Predictive Analytics", "Data Intelligence", "Live Dashboards", "Business Insights"],
  },
  {
    code: "04",
    icon: Zap,
    title: "Automated Marketing Engine",
    description:
      "AI-powered campaigns with auto-optimized funnels, lead generation, and performance tracking across all platforms.",
    features: ["Campaign Optimization", "Lead Generation", "Performance Analytics", "Multi-channel"],
  },
  {
    code: "05",
    icon: Shield,
    title: "Business Process Automation Suite",
    description:
      "Streamline operations with intelligent automation for task scheduling, onboarding, workflow management, and process optimization.",
    features: ["Task Automation", "Workflow Orchestration", "Smart Scheduling", "Operations"],
  },
  {
    code: "06",
    icon: BarChart3,
    title: "AI Insights And Analytics",
    description:
      "Real-time dashboards and automated intelligence for informed decisions and comprehensive performance optimization.",
    features: ["Real-time Reporting", "Predictive Models", "Performance Metrics", "Strategy"],
  },
]

const industries = [
  {
    title: "Healthcare & Medical",
    description: "AI-powered solutions for patient management, diagnostics, and healthcare automation.",
    image: "/images/industry-healthcare.jpg",
  },
  {
    title: "E-commerce & Retail",
    description: "Smart inventory management, personalized shopping experiences, and sales optimization.",
    image: "/images/blog-retail.avif",
  },
  {
    title: "Financial Services",
    description: "Automated trading systems, risk assessment, and intelligent financial planning tools.",
    image: "/images/industry-finance.jpg",
  },
  {
    title: "Manufacturing",
    description: "IoT integration, predictive maintenance, and smart factory automation solutions.",
    image: "/images/industry-manufacturing.jpg",
  },
  {
    title: "Education & Training",
    description: "Personalized learning platforms, student management, and AI-powered educational tools.",
    image: "/images/industry-education.jpg",
  },
  {
    title: "Real Estate",
    description: "Property management systems, market analysis, and automated client relationship tools.",
    image: "/images/industry-real-estate.jpg",
  },
  {
    title: "Automotive",
    description: "Connected vehicle systems, fleet management, and autonomous driving technologies.",
    image: "/images/industry-automotive.png",
  },
  {
    title: "Travel & Hospitality",
    description: "Booking automation, customer service bots, and personalized travel recommendations.",
    image: "/images/industry-travel.png",
  },
]

export default function ServicesIndustriesPage() {
  return (
    <StudioPage watermark="SYSTEMS">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-12">
        {/* Hero */}
        <StudioReveal>
          <div className="max-w-4xl space-y-6 mb-20">
            <StudioEyebrow>01 — Capabilities</StudioEyebrow>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[0.98] tracking-tight">
              Future-ready systems, shaped to how you operate.
            </h1>
            <p className="text-lg sm:text-xl text-[#4a4a4a] leading-relaxed max-w-2xl">
              Transforming businesses with precision-engineered software, AI infrastructure, and domain-specific
              automation across every sector.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/request-demo" className="sg-pill-btn">
                Explore Solutions
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="sg-pill-btn-outline">
                Get Started
              </Link>
            </div>
          </div>
        </StudioReveal>

        {/* Services Grid */}
        <StudioReveal delay={80}>
          <div className="mb-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="space-y-3">
                <StudioEyebrow>02 — Services</StudioEyebrow>
                <h2>Core Engineering Stack</h2>
              </div>
              <p className="text-sm sm:text-base text-[#4a4a4a] max-w-md">
                Comprehensive AI-powered solutions designed to elevate operations and drive measurable growth.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => {
                const Icon = service.icon
                return (
                  <div
                    key={service.code}
                    className="group sg-glass sg-glass-hover p-8 flex flex-col justify-between space-y-6"
                  >
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        <span className="sg-mono">{service.code} — Module</span>
                        <div className="w-11 h-11 rounded-2xl bg-[#e01e1e]/10 flex items-center justify-center group-hover:bg-[#e01e1e] transition-colors duration-300">
                          <Icon className="w-5 h-5 text-[#e01e1e] group-hover:text-white transition-colors duration-300" />
                        </div>
                      </div>
                      <h3 className="text-xl font-semibold group-hover:text-[#e01e1e] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#4a4a4a] leading-relaxed">{service.description}</p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {service.features.map((feature) => (
                        <span key={feature} className="sg-tag">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </StudioReveal>

        {/* Industries Grid */}
        <StudioReveal delay={120}>
          <div className="mb-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="space-y-3">
                <StudioEyebrow>03 — Industries</StudioEyebrow>
                <h2>Sectors We Transform</h2>
              </div>
              <p className="text-sm sm:text-base text-[#4a4a4a] max-w-md">
                Specialized AI systems calibrated for compliance, velocity, and real-world domain demands.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {industries.map((industry, index) => (
                <div
                  key={industry.title}
                  className="group sg-glass sg-glass-hover overflow-hidden flex flex-col"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={industry.image}
                      alt={industry.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="sg-tag bg-white/90">0{index + 1}</span>
                    </div>
                  </div>
                  <div className="p-6 space-y-2.5 flex-1">
                    <h3 className="text-lg font-semibold group-hover:text-[#e01e1e] transition-colors">
                      {industry.title}
                    </h3>
                    <p className="text-sm text-[#4a4a4a] leading-relaxed">{industry.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </StudioReveal>

        {/* CTA */}
        <StudioReveal delay={160}>
          <div className="sg-glass p-10 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <StudioEyebrow>04 — Next Step</StudioEyebrow>
              <h2>Ready to transform your business?</h2>
              <p className="text-[#4a4a4a] leading-relaxed">
                Join forward-thinking teams running their operations on SantoGe AI-powered software. Let&apos;s architect
                your next system.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <Link href="/request-demo" className="sg-pill-btn">
                Request Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="sg-pill-btn-outline">
                Contact Us
              </Link>
            </div>
          </div>
        </StudioReveal>
      </div>
    </StudioPage>
  )
}
