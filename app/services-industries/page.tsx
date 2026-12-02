"use client"

import { useEffect, useRef } from "react"
import { ArrowRight, Zap, Brain, Cog, TrendingUp, Shield, BarChart3 } from "lucide-react"
import Link from "next/link"

export default function ServicesIndustriesPage() {
  const pageRef = useRef<HTMLDivElement>(null)
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([])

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

    sectionRefs.current.forEach((section) => {
      if (section) observer.observe(section)
    })

    return () => {
      if (pageRef.current) observer.unobserve(pageRef.current)
      sectionRefs.current.forEach((section) => {
        if (section) observer.unobserve(section)
      })
    }
  }, [])

  const services = [
    {
      icon: <Brain className="w-12 h-12 text-[#e01e1e]" />,
      title: "Custom AI and ML Solutions",
      description: "Intelligent websites and apps with integrated machine learning, adaptive automation, and intelligent user engagement.",
      features: ["ML Models", "Real-time Intelligence", "Automated Workflows", "Smart Interfaces"],
    },
    {
      icon: <Cog className="w-12 h-12 text-[#e01e1e]" />,
      title: "Custom Software Development",
      description: "Smart software, dashboards, and internal tools built with adaptive technology tailored to your business logic.",
      features: ["Custom Dashboards", "Business Logic Integration", "Process Automation", "Data Integration"],
    },
    {
      icon: <TrendingUp className="w-12 h-12 text-[#e01e1e]" />,
      title: "Advanced Data Analysis & Intelligence",
      description:
        "Transform raw data into strategic insights with AI-driven analytics, predictive modeling, and real-time dashboards.",
      features: ["Predictive Analytics", "Data Intelligence", "Real-time Dashboards", "Business Insights"],
    },
    {
      icon: <Zap className="w-12 h-12 text-[#e01e1e]" />,
      title: "Automated Marketing Engine",
      description:
        "AI-powered campaigns with auto-optimized funnels, lead generation, and performance tracking across all platforms.",
      features: ["Campaign Optimization", "Lead Generation", "Performance Analytics", "Multi-channel Automation"],
    },
    {
      icon: <Shield className="w-12 h-12 text-[#e01e1e]" />,
      title: "Business Process Automation Suite",
      description:
        "Streamline operations with intelligent automation for task scheduling, onboarding, workflow management, and process optimization.",
      features: ["Task Automation", "Workflow Orchestration", "Smart Scheduling", "Operation Optimization"],
    },
    {
      icon: <BarChart3 className="w-12 h-12 text-[#e01e1e]" />,
      title: "AI Insights And Analytics",
      description:
        "Real-time dashboards and automated intelligence for informed decisions and comprehensive performance optimization.",
      features: ["Real-time Reporting", "Predictive Models", "Performance Metrics", "Strategic Intelligence"],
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

  return (
    <div ref={pageRef} className="min-h-screen pt-24 md:pt-32 bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div
          ref={(el) => (sectionRefs.current[0] = el)}
          className="max-w-6xl mx-auto text-center opacity-0 transform translate-y-10 transition-all duration-1000 ease-out"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#e01e1e]/10 to-[#ff6b8b]/10 blur-3xl rounded-full"></div>
            <h1 className="relative text-4xl md:text-7xl font-bold mb-6 heading-font bg-gradient-to-r from-gray-900 via-[#e01e1e] to-gray-900 bg-clip-text text-transparent">
              Future-Ready <span className="gradient-text">Solutions</span>
            </h1>
          </div>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto body-font leading-relaxed">
            Transforming businesses with cutting-edge AI technology and industry-specific solutions that drive growth,
            efficiency, and innovation across every sector.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="/request-demo"
              className="group px-10 py-4 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-xl hover:shadow-[0_10px_30px_rgba(224,30,30,0.4)] transition-all duration-300 text-lg font-semibold flex items-center justify-center heading-font transform hover:scale-105"
            >
              Explore Solutions
              <ArrowRight className="ml-3 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="px-10 py-4 bg-white border-2 border-[#e01e1e] text-[#e01e1e] rounded-xl hover:shadow-[0_10px_30px_rgba(224,30,30,0.2)] transition-all duration-300 text-lg font-semibold flex items-center justify-center heading-font hover:bg-[#e01e1e] hover:text-white transform hover:scale-105"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div
            ref={(el) => (sectionRefs.current[1] = el)}
            className="max-w-7xl mx-auto opacity-0 transform translate-y-10 transition-all duration-1000 ease-out"
          >
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-bold mb-6 heading-font">
                Our <span className="gradient-text">Services</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto body-font">
                Comprehensive AI-powered solutions designed to revolutionize your business operations and drive
                unprecedented growth.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="group relative bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#e01e1e]/5 to-[#ff6b8b]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10">
                    <div className="mb-6 p-4 bg-gradient-to-br from-[#e01e1e]/10 to-[#ff6b8b]/10 rounded-xl w-fit group-hover:scale-110 transition-transform duration-300">
                      {service.icon}
                    </div>
                    <h3 className="text-2xl font-bold mb-4 heading-font group-hover:text-[#e01e1e] transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-6 body-font leading-relaxed">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-500">
                          <div className="w-2 h-2 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Industries Section */}
      <div className="py-20 md:py-32 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#e01e1e]/10 to-[#ff6b8b]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-[#e01e1e]/10 to-[#ff6b8b]/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div
            ref={(el) => (sectionRefs.current[2] = el)}
            className="max-w-7xl mx-auto opacity-0 transform translate-y-10 transition-all duration-1000 ease-out"
          >
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-bold mb-6 heading-font">
                Industries We{" "}
                <span className="gradient-text">Transform</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto body-font">
                Delivering specialized AI solutions across diverse industries, each tailored to meet unique challenges
                and opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {industries.map((industry, index) => (
                <div
                  key={index}
                  className="group relative bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#e01e1e]/5 to-[#ff6b8b]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10">
                    <div className="mb-6 h-40 rounded-xl overflow-hidden group-hover:scale-105 transition-transform duration-300">
                      <img 
                        src={industry.image} 
                        alt={industry.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-xl font-bold mb-3 heading-font group-hover:text-[#e01e1e] transition-colors duration-300">
                      {industry.title}
                    </h3>
                    <p className="text-gray-600 text-sm body-font leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                      {industry.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div
            ref={(el) => (sectionRefs.current[3] = el)}
            className="max-w-5xl mx-auto bg-gradient-to-br from-white to-gray-50 p-12 md:p-20 rounded-3xl shadow-2xl border border-gray-100 opacity-0 transform translate-y-10 transition-all duration-1000 ease-out relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#e01e1e]/10 to-[#ff6b8b]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10 text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 heading-font">
                Ready to <span className="gradient-text">Transform</span> Your Business?
              </h2>
              <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto body-font">
                Join hundreds of forward-thinking companies that have revolutionized their operations with our
                AI-powered solutions. Let's build the future together.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link
                  href="/request-demo"
                  className="group px-10 py-4 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-xl hover:shadow-[0_10px_30px_rgba(224,30,30,0.4)] transition-all duration-300 text-lg font-semibold flex items-center justify-center heading-font transform hover:scale-105"
                >
                  Request Demo
                  <ArrowRight className="ml-3 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/contact"
                  className="px-10 py-4 bg-white border-2 border-[#e01e1e] text-[#e01e1e] rounded-xl hover:shadow-[0_10px_30px_rgba(224,30,30,0.2)] transition-all duration-300 text-lg font-semibold flex items-center justify-center heading-font hover:bg-[#e01e1e] hover:text-white transform hover:scale-105"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
