"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, TrendingUp, Users } from "lucide-react"

const caseStudies = [
  {
    id: 1,
    title: "MCP-Based Marketing Automation",
    client: "GrowthLab Digital",
    challenge: "Fragmented marketing campaigns and poor lead qualification",
    results: ["450% ROI improvement", "75% better lead qualification"],
    technologies: ["MCP Systems", "AI Analytics", "+2 more"],
    image: "/images/digital-marketing.png",
    slug: "mcp-marketing-automation",
    category: "Marketing Automation",
  },
  {
    id: 2,
    title: "E-commerce AI Transformation",
    client: "RetailMax Solutions",
    challenge: "Manual inventory management and poor customer insights",
    results: ["340% sales increase", "85% inventory optimization"],
    technologies: ["Machine Learning", "Predictive Analytics", "+3 more"],
    image: "/images/ecommerce-growth.png",
    slug: "ecommerce-ai-transformation",
    category: "E-commerce",
  },
  {
    id: 3,
    title: "Healthcare Data Analytics",
    client: "MedTech Innovations",
    challenge: "Inefficient patient data processing and diagnosis delays",
    results: ["60% faster diagnosis", "95% accuracy improvement"],
    technologies: ["AI Diagnostics", "Data Processing", "+2 more"],
    image: "/images/analytics-network.png",
    slug: "healthcare-data-analytics",
    category: "Healthcare",
  },
]

export default function CaseStudies() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section ref={sectionRef} className="py-20 bg-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#ff6b8b]/5 to-[#e01e1e]/3 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#e01e1e]/3 to-[#ff6b8b]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 heading-font">
              Success <span className="gradient-text">Stories</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto body-font">
              Discover how we've transformed businesses across industries with our AI-powered solutions.
            </p>
          </div>

          {/* Case Studies Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {caseStudies.map((study, index) => (
              <div
                key={study.id}
                className={`group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={study.image || "/placeholder.svg"}
                    alt={study.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[#e01e1e] text-white text-xs font-medium rounded-full">
                      {study.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 heading-font group-hover:text-[#e01e1e] transition-colors duration-300">
                    {study.title}
                  </h3>

                  <div className="flex items-center text-sm text-gray-600 mb-3">
                    <Users className="w-4 h-4 mr-1" />
                    <span className="font-medium">{study.client}</span>
                  </div>

                  <p className="text-gray-600 body-font mb-4 text-sm leading-relaxed">{study.challenge}</p>

                  <div className="mb-4">
                    <h4 className="font-semibold text-sm mb-2 flex items-center">
                      <TrendingUp className="w-4 h-4 mr-1 text-green-600" />
                      Key Results:
                    </h4>
                    <ul className="space-y-1">
                      {study.results.map((result, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-center">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-sm mb-2">Technologies:</h4>
                    <div className="flex flex-wrap gap-1">
                      {study.technologies.map((tech, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                          {tech}
                        </span>
                      ))}
                    </div>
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

          {/* CTA */}
          <div
            className={`text-center transition-all duration-1000 delay-600 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <Link
              href="/case-studies"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-lg hover:shadow-lg transition-all duration-300 font-medium heading-font"
            >
              View All Case Studies
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
