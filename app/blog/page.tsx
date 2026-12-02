"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Calendar, Search, User } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"

const categories = [
  "All",
  "AI Technology",
  "Digital Transformation",
  "Machine Learning",
  "Business Intelligence",
  "Software",
  "Data Analysis",
]

const blogPosts = [
  {
    id: 1,
    title: "The Future of AI in Business Automation",
    slug: "future-ai-business-automation",
    author: "Sneakha SR",
    date: "2024-01-15",
    category: "AI Technology",
    image: "/images/blog-ai-automation.jpg",
    summary:
      "Explore how artificial intelligence is revolutionizing business processes and creating new opportunities for growth and efficiency.",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Machine Learning Models for Predictive Analytics",
    slug: "ml-models-predictive-analytics",
    author: "Sneakha SR",
    date: "2024-01-12",
    category: "Machine Learning",
    image: "/images/blog-ml-analytics.avif",
    summary:
      "Discover how advanced machine learning techniques transform raw data into actionable insights, enabling businesses to predict trends and optimize operations.",
    readTime: "7 min read",
  },
  {
    id: 3,
    title: "Digital Transformation Success Stories",
    slug: "digital-transformation-success",
    author: "Sneakha SR",
    date: "2024-01-10",
    category: "Digital Transformation",
    image: "/images/blog-transformation.jpg",
    summary:
      "Learn from real-world examples of companies that have successfully leveraged digital transformation to achieve remarkable growth and competitive advantage.",
    readTime: "6 min read",
  },
  {
    id: 4,
    title: "Data Analysis in the AI Era",
    slug: "data-analysis-ai-era",
    author: "Sneakha SR",
    date: "2024-01-08",
    category: "Business Intelligence",
    image: "/images/blog-data-analysis.avif",
    summary:
      "Unlock the power of intelligent data analysis with AI-driven insights that transform complex datasets into strategic business decisions and competitive advantages.",
    readTime: "8 min read",
  },
  {
    id: 5,
    title: "Best Practices in Modern Software Development",
    slug: "modern-software-development-practices",
    author: "Sneakha SR",
    date: "2024-01-06",
    category: "Software",
    image: "/images/blog-software-development.jpg",
    summary:
      "Master the essential practices and methodologies that drive successful software development projects in today's fast-paced digital landscape.",
    readTime: "7 min read",
  },
  {
    id: 6,
    title: "Cloud-Native Development: Building for the Future",
    slug: "cloud-native-development-future",
    author: "Sneakha SR",
    date: "2024-01-04",
    category: "Software",
    image: "/images/blog-software-collaboration.jpg",
    summary:
      "Explore cloud-native architecture, containerization, and microservices to build scalable, resilient applications that meet modern business demands.",
    readTime: "8 min read",
  },
  {
    id: 7,
    title: "Advanced Data Analytics Techniques and Tools",
    slug: "advanced-data-analytics-techniques",
    author: "Sneakha SR",
    date: "2024-01-02",
    category: "Data Analysis",
    image: "/images/blog-data-analytics-team.jpg",
    summary:
      "Discover cutting-edge tools and techniques for extracting actionable insights from massive datasets and driving data-informed business strategies.",
    readTime: "9 min read",
  },
  {
    id: 8,
    title: "Big Data Analytics: From Collection to Insights",
    slug: "big-data-analytics-insights",
    author: "Sneakha SR",
    date: "2023-12-30",
    category: "Data Analysis",
    image: "/images/blog-business-analytics.jpg",
    summary:
      "Learn how organizations leverage big data analytics to uncover hidden patterns, predict trends, and make strategic decisions that drive competitive advantage.",
    readTime: "10 min read",
  },
]

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")
  const [newsletterEmail, setNewsletterEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <StudioPage watermark="JOURNAL">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-12">
        {/* Hero */}
        <StudioReveal>
          <div className="max-w-4xl space-y-6 mb-14">
            <StudioEyebrow>01 — Journal</StudioEyebrow>
            <h1 className="text-4xl sm:text-6xl font-semibold leading-[1.0] tracking-tight">
              Perspectives on AI &amp; engineered systems.
            </h1>
            <p className="text-lg text-[#4a4a4a] leading-relaxed max-w-2xl">
              Research notes, architecture patterns, and practical perspectives on AI automation, data intelligence, and
              modern software.
            </p>
          </div>
        </StudioReveal>

        {/* Search & Filter */}
        <StudioReveal delay={60}>
          <div className="sg-glass p-6 sm:p-7 mb-12 space-y-5">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6b6b6b] w-4 h-4" />
              <input
                type="text"
                placeholder="Search articles by topic or keyword..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="sg-input pl-11"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const active = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`sg-tag cursor-pointer transition-all ${
                      active
                        ? "bg-[#e01e1e] text-white shadow-md"
                        : "hover:border-[#e01e1e]/30 hover:text-[#e01e1e]"
                    }`}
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
          </div>
        </StudioReveal>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {filteredPosts.map((post, idx) => (
            <StudioReveal key={post.id} delay={Math.min(idx * 40, 200)}>
              <article className="group sg-glass sg-glass-hover overflow-hidden flex flex-col h-full">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="sg-tag bg-white/90 text-[#e01e1e]">{post.category}</span>
                  </div>
                </div>

                <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center gap-4 sg-mono">
                      <span className="inline-flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#e01e1e]" />
                        {post.author}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(post.date).toLocaleDateString()}
                      </span>
                    </div>

                    <h2 className="sg-card-title text-xl font-semibold group-hover:text-[#e01e1e] transition-colors">
                      {post.title}
                    </h2>

                    <p className="text-sm text-[#4a4a4a] leading-relaxed line-clamp-3">{post.summary}</p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-black/5">
                    <span className="sg-mono">{post.readTime}</span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center text-sm font-semibold text-[#e01e1e] group-hover:gap-2 transition-all"
                    >
                      Read Article
                      <ArrowRight className="ml-1.5 w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            </StudioReveal>
          ))}
        </div>

        {/* Newsletter */}
        <StudioReveal>
          <div className="sg-glass p-10 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <StudioEyebrow>02 — Dispatch</StudioEyebrow>
              <h2>Stay updated with our latest insights.</h2>
              <p className="text-sm sm:text-base text-[#4a4a4a]">
                Subscribe for concise engineering dispatches on AI trends, case studies, and automation architectures.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (!newsletterEmail.trim()) return
                setSubscribed(true)
                setNewsletterEmail("")
              }}
              className="w-full lg:w-auto flex flex-col sm:flex-row gap-3 min-w-0 lg:min-w-[400px]"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value)
                  if (subscribed) setSubscribed(false)
                }}
                placeholder="you@company.com"
                className="sg-input flex-1"
              />
              <button type="submit" className="sg-pill-btn shrink-0">
                {subscribed ? "Subscribed ✓" : "Subscribe"}
              </button>
            </form>
          </div>
        </StudioReveal>
      </div>
    </StudioPage>
  )
}
