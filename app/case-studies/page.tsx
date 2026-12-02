"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ArrowRight, BarChart3, Bot, Brain, Target, TrendingUp, Zap } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"

const caseStudies = [
  {
    id: 1,
    title: "AI-Powered E-commerce Transformation",
    client: "TechMart Solutions",
    industry: "E-commerce",
    image: "/images/ecommerce-growth.png",
    icon: Bot,
    challenge: "Manual inventory management and customer service bottlenecks",
    results: [
      "340% increase in conversion rates",
      "85% reduction in customer response time",
      "24/7 automated customer support",
      "Real-time inventory optimization",
    ],
    technologies: ["AI Chatbots", "Machine Learning", "Predictive Analytics", "Process Automation"],
    duration: "3 months",
    slug: "ai-ecommerce-transformation",
  },
  {
    id: 2,
    title: "MCP-Based Marketing Automation",
    client: "GrowthLab Digital",
    industry: "Digital Marketing",
    image: "/images/digital-marketing.png",
    icon: TrendingUp,
    challenge: "Fragmented marketing campaigns and poor lead qualification",
    results: [
      "450% ROI improvement",
      "75% better lead qualification",
      "Automated funnel optimization",
      "Cross-platform campaign sync",
    ],
    technologies: ["MCP Systems", "AI Analytics", "Marketing Automation", "Lead Scoring"],
    duration: "4 months",
    slug: "mcp-marketing-automation",
  },
  {
    id: 3,
    title: "Business Process Automation Suite",
    client: "OptiFlow Enterprises",
    industry: "Manufacturing",
    image: "/images/analytics-network.png",
    icon: Zap,
    challenge: "Manual workflows causing delays and human errors",
    results: [
      "200% efficiency improvement",
      "90% reduction in manual tasks",
      "Automated employee onboarding",
      "Smart task scheduling",
    ],
    technologies: ["Process Automation", "AI Scheduling", "Workflow Management", "Notifications"],
    duration: "5 months",
    slug: "business-process-automation",
  },
  {
    id: 4,
    title: "AI Analytics & Insights Platform",
    client: "DataDriven Corp",
    industry: "Analytics",
    image: "/images/seo-growth.png",
    icon: BarChart3,
    challenge: "Scattered data sources and delayed reporting",
    results: [
      "Real-time data processing",
      "300% faster decision making",
      "Automated report generation",
      "Predictive trend analysis",
    ],
    technologies: ["AI Analytics", "Real-time Dashboards", "Data Integration", "Modeling"],
    duration: "6 months",
    slug: "ai-analytics-platform",
  },
  {
    id: 5,
    title: "Custom AI Software Development",
    client: "InnovateTech Solutions",
    industry: "Technology",
    image: "/images/responsive-design.png",
    icon: Brain,
    challenge: "Legacy systems unable to adapt to changing business needs",
    results: [
      "Adaptive business logic",
      "50% faster development cycles",
      "Self-optimizing algorithms",
      "Intelligent error handling",
    ],
    technologies: ["Custom AI", "Adaptive Algorithms", "Intelligent Systems", "APIs"],
    duration: "8 months",
    slug: "custom-ai-software",
  },
  {
    id: 6,
    title: "AI-Powered Web System Integration",
    client: "WebFlow Dynamics",
    industry: "Web Services",
    image: "/images/digital-marketing.png",
    icon: Target,
    challenge: "Static websites with poor user engagement",
    results: [
      "500% increase in user engagement",
      "24/7 intelligent customer support",
      "Personalized user experiences",
      "Automated content optimization",
    ],
    technologies: ["AI Web Systems", "Chatbot Integration", "User Analytics", "Automation"],
    duration: "4 months",
    slug: "ai-web-system-integration",
  },
]

const categories = [
  "All",
  "E-commerce",
  "Digital Marketing",
  "Manufacturing",
  "Analytics",
  "Technology",
  "Web Services",
]

export default function CaseStudiesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [currentPage, setCurrentPage] = useState(1)
  const studiesPerPage = 3

  const filteredStudies =
    selectedCategory === "All" ? caseStudies : caseStudies.filter((study) => study.industry === selectedCategory)

  const totalPages = Math.ceil(filteredStudies.length / studiesPerPage)
  const startIndex = (currentPage - 1) * studiesPerPage
  const currentStudies = filteredStudies.slice(startIndex, startIndex + studiesPerPage)

  return (
    <StudioPage watermark="IMPACT">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 sg-mono hover:text-[#e01e1e] transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home
        </Link>

        <StudioReveal>
          <div className="max-w-4xl space-y-6 mb-14">
            <StudioEyebrow>01 — Case Studies</StudioEyebrow>
            <h1 className="text-4xl sm:text-6xl font-semibold leading-[1.0] tracking-tight">
              AI infrastructure deployed at scale.
            </h1>
            <p className="text-lg text-[#4a4a4a] leading-relaxed max-w-2xl">
              Discover how we&apos;ve helped partner teams streamline operations, accelerate ROI, and automate critical
              workflows.
            </p>
          </div>
        </StudioReveal>

        {/* Category Filters */}
        <StudioReveal delay={60}>
          <div className="flex flex-wrap gap-2 mb-12">
            {categories.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category)
                    setCurrentPage(1)
                  }}
                  className="sg-tag cursor-pointer transition-all"
                  style={
                    active
                      ? { background: "#e01e1e", color: "#fff", boxShadow: "0 8px 20px -8px rgba(224,30,30,0.45)" }
                      : undefined
                  }
                >
                  {category}
                </button>
              )
            })}
          </div>
        </StudioReveal>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {currentStudies.map((study, idx) => {
            const Icon = study.icon
            return (
              <StudioReveal key={study.id} delay={idx * 60}>
                <div className="group sg-glass sg-glass-hover overflow-hidden flex flex-col h-full">
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={study.image || "/placeholder.svg"}
                      alt={study.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-white/90 backdrop-blur flex items-center justify-center shadow">
                      <Icon className="w-5 h-5 text-[#e01e1e]" />
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="sg-tag bg-white/90">{study.duration}</span>
                    </div>
                  </div>

                  <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <span className="sg-tag sg-tag-accent">{study.industry}</span>
                      <h2 className="sg-card-title text-xl font-semibold group-hover:text-[#e01e1e] transition-colors">
                        {study.title}
                      </h2>
                      <p className="sg-mono">Client: {study.client}</p>
                      <p className="text-sm text-[#4a4a4a] leading-relaxed">{study.challenge}</p>

                      <ul className="space-y-1.5 pt-2">
                        {study.results.slice(0, 2).map((result) => (
                          <li key={result} className="text-xs text-[#3a3a3a] flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#e01e1e] shrink-0" />
                            {result}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-black/5">
                      <div className="flex flex-wrap gap-1.5">
                        {study.technologies.slice(0, 2).map((tech) => (
                          <span key={tech} className="sg-tag">
                            {tech}
                          </span>
                        ))}
                        {study.technologies.length > 2 && (
                          <span className="sg-tag">+{study.technologies.length - 2} more</span>
                        )}
                      </div>

                      <Link
                        href={`/case-studies/${study.slug}`}
                        className="inline-flex items-center text-sm font-semibold text-[#e01e1e]"
                      >
                        View Case Study
                        <ArrowRight className="ml-1.5 w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </StudioReveal>
            )
          })}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-3 mb-20">
            <button
              type="button"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="sg-pill-btn-outline py-3 px-5 text-xs disabled:opacity-40"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentPage(index + 1)}
                className="w-10 h-10 rounded-full text-sm font-semibold transition-all"
                style={
                  currentPage === index + 1
                    ? { background: "#e01e1e", color: "#fff" }
                    : { background: "rgba(255,255,255,0.8)", boxShadow: "inset 0 0 0 1px rgba(17,17,17,0.1)" }
                }
              >
                {index + 1}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="sg-pill-btn-outline py-3 px-5 text-xs disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}

        {/* CTA */}
        <StudioReveal>
          <div className="sg-glass p-10 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <StudioEyebrow>02 — Start Building</StudioEyebrow>
              <h2>Ready to transform your operations?</h2>
              <p className="text-sm sm:text-base text-[#4a4a4a]">
                Tell us what you&apos;re building and we&apos;ll outline a clear architecture, team, and timeline.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <Link href="/contact" className="sg-pill-btn">
                Start Your AI Journey
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/request-demo" className="sg-pill-btn-outline">
                Request Demo
              </Link>
            </div>
          </div>
        </StudioReveal>
      </div>
    </StudioPage>
  )
}
