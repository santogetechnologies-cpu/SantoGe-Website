"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Calendar, Search, User } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { HeroOrbitalVisualSvg } from "@/components/animated-visuals"
import { blogCategories, buyerGuides } from "@/lib/blog-data"

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")

  const filteredPosts = buyerGuides.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <StudioPage watermark="GUIDES">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        <StudioReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14 sg-hero-spotlight">
            <div className="lg:col-span-7 space-y-6">
              <StudioEyebrow>01 — B2B Buyer &amp; Cost Guides</StudioEyebrow>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-tight">
                Software cost breakdowns, ERP trade-offs &amp; AI integration guides.
              </h1>
              <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed">
                Practical commercial engineering guides for founders, CTOs, and operations leaders comparing fixed-price
                builds, dedicated engineering pods, custom ERPs, and AI implementation costs.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#estimate" className="sg-pill-btn">
                  Get a Custom Estimate <ArrowRight className="w-4 h-4" />
                </a>
                <Link href="/cost-estimator" className="sg-pill-btn-outline">
                  Try 60s Cost Calculator
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <HeroOrbitalVisualSvg
                eyebrow="Bottom-of-Funnel Guides"
                title="2026 ERP Costs, Toptal Comparisons & Azure Migrations"
                nodes={["2026 ERP Costs", "Toptal vs Agency", "Healthcare SaaS", "Azure Migration"]}
                footerLeft="Updated for 2026"
                footerRight="USD · GBP · AED Benchmarks"
              />
            </div>
          </div>
        </StudioReveal>

        <TrustStrip />

        {/* Search & Filter */}
        <div className="sg-glass p-6 sm:p-7 mb-10 space-y-5">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6b6b6b] w-4 h-4" />
            <input
              type="text"
              placeholder="Search buyer guides (e.g. cost, ERP, AI agent, dedicated team)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="sg-input pl-11"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {blogCategories.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`sg-tag cursor-pointer transition-all ${
                    active ? "bg-[#e01e1e] text-white" : "hover:border-[#e01e1e]/30 hover:text-[#e01e1e]"
                  }`}
                  style={active ? { background: "#e01e1e", color: "#fff" } : undefined}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {/* Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {filteredPosts.map((post) => (
            <article key={post.slug} className="group sg-glass sg-glass-hover overflow-hidden flex flex-col h-full">
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-[#FAFAF7] via-white to-[#FFF5F6] border-b border-black/[0.06]">
                <Image
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  fill
                  className="object-contain p-3 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="sg-tag bg-white/95 text-[#e01e1e] text-[11px]">{post.category}</span>
                </div>
              </div>

              <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-4 sg-mono text-[11px]">
                    <span className="inline-flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#e01e1e]" />
                      {post.author}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <time dateTime={post.date}>{post.date}</time>
                    </span>
                  </div>

                  <h2 className="sg-card-title text-lg font-semibold group-hover:text-[#e01e1e] transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="text-xs sm:text-sm text-[#4a4a4a] leading-relaxed line-clamp-3">{post.summary}</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-black/5">
                  <span className="sg-mono">{post.readTime}</span>
                  <Link href={`/blog/${post.slug}`} className="inline-flex items-center text-sm font-semibold text-[#e01e1e]">
                    Read Guide <ArrowRight className="ml-1.5 w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <MultiStepEnquiryForm sourceLabel="blog_index" />
      </div>
    </StudioPage>
  )
}
