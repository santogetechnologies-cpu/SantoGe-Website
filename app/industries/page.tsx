"use client"

import Link from "next/link"
import { ArrowRight, Banknote, Building2, Car, Factory, GraduationCap, Heart, Plane, ShoppingCart } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"

const industries = [
  {
    id: 1,
    title: "Healthcare & Medical",
    description: "AI-driven solutions for patient care, diagnostics, and medical research optimization.",
    icon: Heart,
    solutions: ["Patient Management", "Diagnostic AI", "Treatment Planning", "Medical Analytics"],
    stats: "95% accuracy improvement",
  },
  {
    id: 2,
    title: "E-commerce & Retail",
    description: "Intelligent systems for inventory management, customer experience, and sales optimization.",
    icon: ShoppingCart,
    solutions: ["Inventory Automation", "Customer Analytics", "Price Optimization", "Recommendations"],
    stats: "340% sales increase",
  },
  {
    id: 3,
    title: "Financial Services",
    description: "Secure AI solutions for fraud detection, risk assessment, and automated trading.",
    icon: Banknote,
    solutions: ["Fraud Detection", "Risk Analysis", "Automated Trading", "Compliance"],
    stats: "85% fraud reduction",
  },
  {
    id: 4,
    title: "Manufacturing",
    description: "Smart factory solutions with predictive maintenance and quality control systems.",
    icon: Factory,
    solutions: ["Predictive Maintenance", "Quality Control", "Supply Chain", "Production"],
    stats: "60% efficiency gain",
  },
  {
    id: 5,
    title: "Education & Training",
    description: "Personalized learning platforms and intelligent educational management systems.",
    icon: GraduationCap,
    solutions: ["Personalized Learning", "Student Analytics", "Course Optimization", "Tracking"],
    stats: "75% learning improvement",
  },
  {
    id: 6,
    title: "Real Estate",
    description: "Property valuation, market analysis, and automated property management solutions.",
    icon: Building2,
    solutions: ["Property Valuation", "Market Analysis", "Tenant Management", "Analytics"],
    stats: "50% faster transactions",
  },
  {
    id: 7,
    title: "Automotive",
    description: "Connected vehicle systems, autonomous driving support, and fleet management.",
    icon: Car,
    solutions: ["Fleet Management", "Predictive Maintenance", "Route Optimization", "Safety"],
    stats: "40% cost reduction",
  },
  {
    id: 8,
    title: "Travel & Hospitality",
    description: "Intelligent booking systems, customer service automation, and experience optimization.",
    icon: Plane,
    solutions: ["Booking Optimization", "Customer Service", "Revenue Management", "Analytics"],
    stats: "200% booking increase",
  },
]

export default function IndustriesPage() {
  return (
    <StudioPage watermark="SECTORS">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-12">
        <StudioReveal>
          <div className="max-w-4xl space-y-6 mb-20">
            <StudioEyebrow>01 — Industries</StudioEyebrow>
            <h1 className="text-4xl sm:text-6xl font-semibold leading-[1.0] tracking-tight">
              Industries we engineer for.
            </h1>
            <p className="text-lg text-[#4a4a4a] leading-relaxed max-w-2xl">
              Delivering specialized AI solutions across diverse industries to drive measurable innovation and operational
              excellence.
            </p>
          </div>
        </StudioReveal>

        <StudioReveal delay={80}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {industries.map((industry, idx) => {
              const Icon = industry.icon
              return (
                <div
                  key={industry.id}
                  className="group sg-glass sg-glass-hover p-7 flex flex-col justify-between space-y-6"
                >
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
                    <span className="sg-tag sg-tag-accent">{industry.stats}</span>
                  </div>

                  <div className="space-y-4 pt-2 border-t border-black/5">
                    <ul className="space-y-1.5">
                      {industry.solutions.slice(0, 3).map((solution) => (
                        <li key={solution} className="flex items-center text-xs text-[#4a4a4a]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#e01e1e] mr-2" />
                          {solution}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/contact"
                      className="inline-flex items-center text-xs font-semibold text-[#e01e1e] sg-mono"
                    >
                      Learn More <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </StudioReveal>

        <StudioReveal delay={120}>
          <div className="sg-glass p-10 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <StudioEyebrow>02 — Custom Scope</StudioEyebrow>
              <h2>Don&apos;t see your industry?</h2>
              <p className="text-[#4a4a4a] leading-relaxed">
                We architect custom software and AI systems for any vertical. Tell us how your operation works.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <Link href="/contact" className="sg-pill-btn">
                Discuss Your Needs
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/case-studies" className="sg-pill-btn-outline">
                View Case Studies
              </Link>
            </div>
          </div>
        </StudioReveal>
      </div>
    </StudioPage>
  )
}
