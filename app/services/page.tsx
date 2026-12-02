"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, Sparkles, Bot, Brain, Share2, Gauge, Workflow } from "lucide-react"

type Service = {
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  gradient: string
}

const services: Service[] = [
  {
    title: "AI-Powered Web Systems",
    description: "Responsive websites and apps with integrated AI chat, automation, and real-time user engagement.",
    icon: Bot,
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    title: "AI Custom Software Development",
    description: "Smart software, dashboards, and internal tools built with adaptive AI tailored to business logic.",
    icon: Brain,
    gradient: "from-violet-500 to-fuchsia-500",
  },
  {
    title: "Advanced Data Analysis & Intelligence",
    description:
      "Transform raw data into strategic insights with AI-driven analytics, predictive modeling, and real-time reporting dashboards.",
    icon: Share2,
    gradient: "from-amber-500 to-orange-500",
  },
  {
    title: "Automated Marketing Engine",
    description:
      "AI-powered campaigns with auto-optimized funnels, lead generation, and performance across platforms like Google.",
    icon: Gauge,
    gradient: "from-rose-500 to-pink-500",
  },
  {
    title: "Business Process Automation Suite",
    description:
      "Streamline operations with AI-based task scheduling, onboarding, reminders, and system-wide workflow automation.",
    icon: Workflow,
    gradient: "from-emerald-500 to-green-500",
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
  const [isVisible, setIsVisible] = useState(false)
  const pageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setIsVisible(true)),
      { threshold: 0.1 },
    )
    if (pageRef.current) observer.observe(pageRef.current)
    return () => {
      if (pageRef.current) observer.unobserve(pageRef.current)
    }
  }, [])

  return (
    <div ref={pageRef} className="min-h-screen bg-white pt-28 md:pt-36">
      {/* Futuristic backdrop */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-10 right-0 w-[28rem] h-[28rem] bg-gradient-to-br from-[#ff6b8b]/10 to-[#e01e1e]/5 rounded-full blur-3xl translate-x-1/3" />
        <div className="absolute bottom-10 left-0 w-[28rem] h-[28rem] bg-gradient-to-tr from-[#e01e1e]/5 to-[#ff6b8b]/10 rounded-full blur-3xl -translate-x-1/3" />
      </div>

      <div className="container mx-auto px-4 py-14 relative z-10">
        {/* Hero */}
        <div
          className={`max-w-5xl mx-auto text-center transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#e01e1e]" />
            Future-Ready AI Stack
          </div>
          <h1 className="text-4xl md:text-6xl font-bold heading-font">
            Solutions that <span className="gradient-text">Scale with Intelligence</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mt-4 body-font">
            A single, lightweight page showcasing our AI capabilities and the industries we empower — designed to match
            the high‑polish, futuristic feel of the homepage.
          </p>
        </div>

        {/* Services Grid */}
        <div className="max-w-7xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <div
              key={service.title}
              className="group relative rounded-2xl border border-gray-100 bg-white/70 backdrop-blur-sm shadow-sm hover:shadow-xl transition-all duration-300 p-6 overflow-hidden"
              style={{ transitionDelay: `${idx * 60}ms` }}
            >
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white mb-5`}
              >
                <service.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold heading-font group-hover:text-[#e01e1e] transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-gray-600 body-font mt-3 leading-relaxed">{service.description}</p>
              <div className="mt-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center text-[#e01e1e] hover:text-[#c01818] font-medium transition-colors duration-300 heading-font"
                >
                  Start a Project
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
              {/* Glow accent */}
              <div
                className={`pointer-events-none absolute -bottom-12 -right-12 w-40 h-40 bg-gradient-to-br ${service.gradient} opacity-20 blur-2xl rounded-full`}
              />
            </div>
          ))}
        </div>

        {/* Industries Section */}
        <div className="max-w-7xl mx-auto mt-20">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold heading-font">
              Industries We <span className="gradient-text">Serve</span>
            </h2>
            <p className="text-gray-600 body-font mt-3">
              AI that adapts to your domain — precise, compliant, and outcome‑driven.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {industries.map((name, i) => (
              <div
                key={name}
                className="rounded-xl border border-gray-100 bg-white/70 backdrop-blur-sm p-4 text-center shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <span className="text-sm font-semibold text-gray-800 heading-font">{name}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-3 rounded-lg bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white font-medium hover:shadow-lg transition-all duration-300 heading-font"
            >
              Talk to an AI Specialist
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
