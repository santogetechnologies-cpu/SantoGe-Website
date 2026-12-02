"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, Building2, ShoppingCart, Heart, GraduationCap, Car, Factory, Banknote, Plane } from "lucide-react"

const industries = [
  {
    id: 1,
    title: "Healthcare & Medical",
    description: "AI-driven solutions for patient care, diagnostics, and medical research optimization.",
    icon: Heart,
    solutions: ["Patient Management", "Diagnostic AI", "Treatment Planning", "Medical Analytics"],
    gradient: "from-blue-500 to-cyan-500",
    stats: "95% accuracy improvement",
  },
  {
    id: 2,
    title: "E-commerce & Retail",
    description: "Intelligent systems for inventory management, customer experience, and sales optimization.",
    icon: ShoppingCart,
    solutions: ["Inventory Automation", "Customer Analytics", "Price Optimization", "Recommendation Engines"],
    gradient: "from-green-500 to-emerald-500",
    stats: "340% sales increase",
  },
  {
    id: 3,
    title: "Financial Services",
    description: "Secure AI solutions for fraud detection, risk assessment, and automated trading.",
    icon: Banknote,
    solutions: ["Fraud Detection", "Risk Analysis", "Automated Trading", "Compliance Monitoring"],
    gradient: "from-yellow-500 to-orange-500",
    stats: "85% fraud reduction",
  },
  {
    id: 4,
    title: "Manufacturing",
    description: "Smart factory solutions with predictive maintenance and quality control systems.",
    icon: Factory,
    solutions: ["Predictive Maintenance", "Quality Control", "Supply Chain", "Production Optimization"],
    gradient: "from-purple-500 to-pink-500",
    stats: "60% efficiency gain",
  },
  {
    id: 5,
    title: "Education & Training",
    description: "Personalized learning platforms and intelligent educational management systems.",
    icon: GraduationCap,
    solutions: ["Personalized Learning", "Student Analytics", "Course Optimization", "Performance Tracking"],
    gradient: "from-indigo-500 to-purple-500",
    stats: "75% learning improvement",
  },
  {
    id: 6,
    title: "Real Estate",
    description: "Property valuation, market analysis, and automated property management solutions.",
    icon: Building2,
    solutions: ["Property Valuation", "Market Analysis", "Tenant Management", "Investment Analytics"],
    gradient: "from-red-500 to-pink-500",
    stats: "50% faster transactions",
  },
  {
    id: 7,
    title: "Automotive",
    description: "Connected vehicle systems, autonomous driving support, and fleet management.",
    icon: Car,
    solutions: ["Fleet Management", "Predictive Maintenance", "Route Optimization", "Safety Systems"],
    gradient: "from-teal-500 to-blue-500",
    stats: "40% cost reduction",
  },
  {
    id: 8,
    title: "Travel & Hospitality",
    description: "Intelligent booking systems, customer service automation, and experience optimization.",
    icon: Plane,
    solutions: ["Booking Optimization", "Customer Service", "Revenue Management", "Experience Analytics"],
    gradient: "from-orange-500 to-red-500",
    stats: "200% booking increase",
  },
]

export default function IndustriesPage() {
  const [isVisible, setIsVisible] = useState(false)
  const pageRef = useRef<HTMLDivElement>(null)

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

    if (pageRef.current) {
      observer.observe(pageRef.current)
    }

    return () => {
      if (pageRef.current) {
        observer.unobserve(pageRef.current)
      }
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
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 heading-font">
              Industries We <span className="gradient-text">Serve</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto body-font">
              Delivering specialized AI solutions across diverse industries to drive innovation and operational
              excellence.
            </p>
          </div>

          {/* Industries Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {industries.map((industry, index) => (
              <div
                key={industry.id}
                className="group relative bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="p-6">
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${industry.gradient} rounded-xl flex items-center justify-center mb-4`}
                  >
                    <industry.icon className="w-6 h-6 text-white" />
                  </div>

                  <h3 className="text-lg font-bold mb-3 heading-font group-hover:text-[#e01e1e] transition-colors duration-300">
                    {industry.title}
                  </h3>

                  <p className="text-gray-600 body-font mb-4 text-sm leading-relaxed">{industry.description}</p>

                  <div className="mb-4">
                    <div
                      className={`text-sm font-bold bg-gradient-to-r ${industry.gradient} bg-clip-text text-transparent`}
                    >
                      {industry.stats}
                    </div>
                  </div>

                  <ul className="space-y-1 mb-4">
                    {industry.solutions.slice(0, 3).map((solution, idx) => (
                      <li key={idx} className="flex items-center text-xs text-gray-600 body-font">
                        <div className="w-1.5 h-1.5 bg-[#e01e1e] rounded-full mr-2"></div>
                        {solution}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className="inline-flex items-center text-[#e01e1e] hover:text-[#c01818] font-medium transition-colors duration-300 heading-font text-sm"
                  >
                    Learn More
                    <ArrowRight className="ml-1 w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-gray-50 to-white p-8 md:p-12 rounded-2xl shadow-lg border border-gray-100">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 heading-font">Don't See Your Industry?</h2>
              <p className="text-gray-600 body-font mb-8 max-w-2xl mx-auto">
                We create custom AI solutions for any industry. Let's discuss how we can transform your specific
                business needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-lg hover:shadow-lg transition-all duration-300 font-medium heading-font"
                >
                  Discuss Your Needs
                </Link>
                <Link
                  href="/case-studies"
                  className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-[#e01e1e] hover:text-[#e01e1e] transition-all duration-300 font-medium heading-font"
                >
                  View Case Studies
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
