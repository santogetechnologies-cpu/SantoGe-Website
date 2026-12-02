"use client"

import type React from "react"
import Link from "next/link"
import { ArrowRight, Bot, Brain, Gauge, Share2, Sparkles, Workflow } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"

type Service = {
  code: string
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  tags: string[]
}

const services: Service[] = [
  {
    code: "01",
    title: "AI-Powered Web Systems",
    description: "Responsive websites and apps with integrated AI chat, automation, and real-time user engagement.",
    icon: Bot,
    tags: ["React", "Next.js", "AI Chat"],
  },
  {
    code: "02",
    title: "AI Custom Software Development",
    description: "Smart software, dashboards, and internal tools built with adaptive AI tailored to business logic.",
    icon: Brain,
    tags: ["Custom Logic", "Dashboards", "APIs"],
  },
  {
    code: "03",
    title: "Advanced Data Analysis & Intelligence",
    description:
      "Transform raw data into strategic insights with AI-driven analytics, predictive modeling, and real-time reporting dashboards.",
    icon: Share2,
    tags: ["Predictive ML", "BI", "Live Metrics"],
  },
  {
    code: "04",
    title: "Automated Marketing Engine",
    description:
      "AI-powered campaigns with auto-optimized funnels, lead generation, and performance across platforms like Google.",
    icon: Gauge,
    tags: ["Funnels", "Lead Gen", "Optimization"],
  },
  {
    code: "05",
    title: "Business Process Automation Suite",
    description:
      "Streamline operations with AI-based task scheduling, onboarding, reminders, and system-wide workflow automation.",
    icon: Workflow,
    tags: ["Orchestration", "Scheduling", "Workflows"],
  },
]

const industries = [
  "Healthcare & Medical",
  "E-commerce & Retail",
  "Financial Services",
  "Manufacturing",
  "Education & Training",
  "Real Estate",
  "Automotive",
  "Travel & Hospitality",
]

export default function ServicesPage() {
  return (
    <StudioPage watermark="SERVICES">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-12">
        <StudioReveal>
          <div className="max-w-4xl space-y-6 mb-20">
            <div className="inline-flex items-center gap-2 sg-tag sg-tag-accent">
              <Sparkles className="w-3.5 h-3.5" />
              Future-Ready AI Stack
            </div>
            <h1 className="text-4xl sm:text-6xl font-semibold leading-[1.0] tracking-tight">
              Solutions that scale with intelligence.
            </h1>
            <p className="text-lg text-[#4a4a4a] leading-relaxed max-w-2xl">
              Precision software, AI workflows, and connected infrastructure designed around measurable operational
              outcomes.
            </p>
          </div>
        </StudioReveal>

        <StudioReveal delay={80}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <div
                  key={service.title}
                  className="group sg-glass sg-glass-hover p-8 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="sg-mono">{service.code} — Service</span>
                      <div className="w-11 h-11 rounded-2xl bg-[#e01e1e]/10 flex items-center justify-center group-hover:bg-[#e01e1e] transition-colors duration-300">
                        <Icon className="w-5 h-5 text-[#e01e1e] group-hover:text-white transition-colors duration-300" />
                      </div>
                    </div>
                    <h2 className="sg-card-title text-xl font-semibold group-hover:text-[#e01e1e] transition-colors">
                      {service.title}
                    </h2>
                    <p className="text-sm text-[#4a4a4a] leading-relaxed">{service.description}</p>
                  </div>

                  <div className="space-y-5">
                    <div className="flex flex-wrap gap-2">
                      {service.tags.map((t) => (
                        <span key={t} className="sg-tag">
                          {t}
                        </span>
                      ))}
                    </div>
                    <Link
                      href="/contact"
                      className="inline-flex items-center text-sm font-semibold text-[#e01e1e] hover:gap-2 transition-all"
                    >
                      Start a Project
                      <ArrowRight className="ml-1.5 w-4 h-4" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </StudioReveal>

        <StudioReveal delay={120}>
          <div className="space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-3">
                <StudioEyebrow>02 — Industries We Serve</StudioEyebrow>
                <h2>AI that adapts to your domain.</h2>
              </div>
              <Link href="/contact" className="sg-pill-btn">
                Talk to an AI Specialist
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {industries.map((name, i) => (
                <div key={name} className="sg-step-row p-5 pl-6 flex flex-col gap-2">
                  <span className="sg-mono text-[#e01e1e]">0{i + 1}</span>
                  <span className="text-sm font-semibold text-[#111111]">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </StudioReveal>
      </div>
    </StudioPage>
  )
}
