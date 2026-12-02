"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ArrowRight, Bot, TrendingUp, Zap, BarChart3, Brain, Target } from "lucide-react"

const caseStudies = [
  {
    id: 1,
    title: "AI-Powered E-commerce Transformation",
    client: "TechMart Solutions",
    industry: "E-commerce",
    image: "/images/ecommerce-growth.png",
    icon: Bot,
    gradient: "from-blue-500 to-cyan-500",
    challenge: "Manual inventory management and customer service bottlenecks",
    solution: "Implemented AI chatbots, automated inventory systems, and predictive analytics",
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
    gradient: "from-orange-500 to-red-500",
    challenge: "Fragmented marketing campaigns and poor lead qualification",
    solution: "Built MCP-based AI system for unified campaign management and smart lead scoring",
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
    gradient: "from-green-500 to-emerald-500",
    challenge: "Manual workflows causing delays and human errors",
    solution: "Deployed comprehensive AI automation for scheduling, onboarding, and workflows",
    results: [
      "200% efficiency improvement",
      "90% reduction in manual tasks",
      "Automated employee onboarding",
      "Smart task scheduling",
    ],
    technologies: ["Process Automation", "AI Scheduling", "Workflow Management", "Smart Notifications"],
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
    gradient: "from-purple-500 to-pink-500",
    challenge: "Scattered data sources and delayed reporting",
    solution: "Created unified AI analytics platform with real-time dashboards and automated insights",
    results: [
      "Real-time data processing",
      "300% faster decision making",
      "Automated report generation",
      "Predictive trend analysis",
    ],
    technologies: ["AI Analytics", "Real-time Dashboards", "Data Integration", "Predictive Modeling"],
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
    gradient: "from-indigo-500 to-purple-500",
    challenge: "Legacy systems unable to adapt to changing business needs",
    solution: "Built adaptive AI software with intelligent decision-making capabilities",
    results: [
      "Adaptive business logic",
      "50% faster development cycles",
      "Self-optimizing algorithms",
      "Intelligent error handling",
    ],
    technologies: ["Custom AI Development", "Adaptive Algorithms", "Intelligent Systems", "API Integration"],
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
    gradient: "from-yellow-500 to-orange-500",
    challenge: "Static websites with poor user engagement",
    solution: "Integrated AI chat, automation, and real-time user engagement systems",
    results: [
      "500% increase in user engagement",
      "24/7 intelligent customer support",
      "Personalized user experiences",
      "Automated content optimization",
    ],
    technologies: ["AI Web Systems", "Chatbot Integration", "User Analytics", "Content Automation"],
    duration: "4 months",
    slug: "ai-web-system-integration",
  },
]

export default function CaseStudiesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [currentPage, setCurrentPage] = useState(1)
  const pageRef = useRef<HTMLDivElement>(null)
  const studiesPerPage = 3

  const categories = [
    "All",
    "E-commerce",
    "Digital Marketing",
    "Manufacturing",
    "Analytics",
    "Technology",
    "Web Services",
  ]

  const filteredStudies =
    selectedCategory === "All" ? caseStudies : caseStudies.filter((study) => study.industry === selectedCategory)

  const totalPages = Math.ceil(filteredStudies.length / studiesPerPage)
  const startIndex = (currentPage - 1) * studiesPerPage
  const currentStudies = filteredStudies.slice(startIndex, startIndex + studiesPerPage)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in")
          }
        })
      },
      { threshold: 0.1 },
    )

    if (pageRef.current) observer.observe(pageRef.current)

    return () => {
      if (pageRef.current) observer.unobserve(pageRef.current)
    }
  }, [])

  return (
    <div ref={pageRef} className="min-h-screen bg-white pt-32 md:pt-40">
      {/* Background elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#ff6b8b]/10 to-[#e01e1e]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#e01e1e]/5 to-[#ff6b8b]/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        {/* Back button */}
        <Link
          href="/"
          className="inline-flex items-center text-gray-600 hover:text-[#e01e1e] transition-colors duration-300 mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 opacity-0 transform translate-y-10 transition-all duration-1000 ease-out animate-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 heading-font">
              AI Success <span className="gradient-text">Case Studies</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto body-font">
              Discover how we've transformed businesses with cutting-edge AI infrastructure and intelligent automation
              solutions.
            </p>
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-12 opacity-0 transform translate-y-10 transition-all duration-1000 ease-out delay-100 animate-in">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category)
                  setCurrentPage(1)
                }}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 heading-font ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Case studies grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-12">
            {currentStudies.map((study, index) => (
              <div
                key={study.id}
                className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 opacity-0 transform translate-y-10 animate-in"
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={study.image || "/placeholder.svg"}
                    alt={study.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div
                    className={`absolute top-4 left-4 w-12 h-12 bg-gradient-to-br ${study.gradient} rounded-xl flex items-center justify-center`}
                  >
                    <study.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`px-3 py-1 bg-gradient-to-r ${study.gradient} text-white text-xs font-medium rounded-full`}
                    >
                      {study.industry}
                    </span>
                    <span className="text-sm text-gray-500 body-font">{study.duration}</span>
                  </div>

                  <h3 className="text-xl font-bold mb-2 heading-font group-hover:text-[#e01e1e] transition-colors duration-300">
                    {study.title}
                  </h3>

                  <p className="text-gray-600 body-font mb-4">
                    <strong>Client:</strong> {study.client}
                  </p>

                  <p className="text-gray-600 body-font text-sm mb-4 line-clamp-2">{study.challenge}</p>

                  {/* Key results */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2 heading-font">Key Results:</h4>
                    <ul className="space-y-1">
                      {study.results.slice(0, 2).map((result, idx) => (
                        <li key={idx} className="text-sm text-gray-600 body-font flex items-center">
                          <div className="w-1.5 h-1.5 bg-[#e01e1e] rounded-full mr-2"></div>
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {study.technologies.slice(0, 2).map((tech, idx) => (
                      <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded body-font">
                        {tech}
                      </span>
                    ))}
                    {study.technologies.length > 2 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded body-font">
                        +{study.technologies.length - 2} more
                      </span>
                    )}
                  </div>

                  <Link
                    href={`/case-studies/${study.slug}`}
                    className="inline-flex items-center text-[#e01e1e] hover:text-[#c01818] font-medium transition-colors duration-300 heading-font"
                  >
                    View Full Case Study
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center space-x-4 opacity-0 transform translate-y-10 transition-all duration-1000 ease-out delay-500 animate-in">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors duration-300"
              >
                Previous
              </button>

              <div className="flex space-x-2">
                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(index + 1)}
                    className={`w-10 h-10 rounded-lg font-medium transition-colors duration-300 ${
                      currentPage === index + 1
                        ? "bg-[#e01e1e] text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors duration-300"
              >
                Next
              </button>
            </div>
          )}

          {/* CTA Section */}
          <div className="mt-20 text-center opacity-0 transform translate-y-10 transition-all duration-1000 ease-out delay-600 animate-in">
            <div className="bg-gradient-to-r from-gray-50 to-white p-8 md:p-12 rounded-2xl shadow-lg border border-gray-100">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 heading-font">
                Ready to Transform Your Business with AI?
              </h2>
              <p className="text-gray-600 body-font mb-8 max-w-2xl mx-auto">
                Join the growing list of businesses that have revolutionized their operations with our AI-powered
                solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-lg hover:shadow-lg transition-all duration-300 font-medium heading-font"
                >
                  Start Your AI Journey
                </Link>
                <Link
                  href="/request-demo"
                  className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-[#e01e1e] hover:text-[#e01e1e] transition-all duration-300 font-medium heading-font"
                >
                  Request Demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
