"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Bot, Brain, Zap, Target, Users, Award, ChevronRight } from "lucide-react"
import KineticBloom from "@/components/kinetic-bloom"

export default function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null)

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

        <div className="max-w-6xl mx-auto">
          {/* Hero section */}
          <div className="text-center mb-16 opacity-0 transform translate-y-10 transition-all duration-1000 ease-out animate-in">
            <KineticBloom />
            <h1 className="text-4xl md:text-6xl font-bold mb-6 heading-font">
              About <span className="gradient-text">SantoGe Technologies</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto body-font">
              Pioneering the future of business automation with cutting-edge AI infrastructure and intelligent digital
              ecosystems in Thiruvananthapuram, Kerala.
            </p>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            <div className="opacity-0 transform translate-y-10 transition-all duration-1000 ease-out delay-100 animate-in">
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                <div className="w-16 h-16 bg-gradient-to-br from-[#e01e1e] to-[#ff6b8b] rounded-xl flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold mb-4 heading-font">Our Mission</h2>
                <p className="text-gray-600 body-font leading-relaxed">
                  To empower businesses with AI-driven digital infrastructure that automates processes, scales
                  operations, and creates intelligent ecosystems that work 24/7. We believe every business deserves
                  access to cutting-edge AI technology that transforms how they operate and grow.
                </p>
              </div>
            </div>

            <div className="opacity-0 transform translate-y-10 transition-all duration-1000 ease-out delay-200 animate-in">
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mb-6">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold mb-4 heading-font">Our Vision</h2>
                <p className="text-gray-600 body-font leading-relaxed">
                  To be the leading provider of AI-powered digital ecosystems, creating a world where intelligent
                  automation drives business success. We envision a future where every business process is optimized by
                  AI, enabling unprecedented growth and efficiency.
                </p>
              </div>
            </div>
          </div>

          {/* Global Presence */}
          <div className="mb-20 opacity-0 transform translate-y-10 transition-all duration-1000 ease-out delay-300 animate-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 heading-font">
                Global <span className="gradient-text">Excellence</span>
              </h2>
              <p className="text-lg text-gray-600 body-font">
                Registered in the United Kingdom and India with a dedicated delivery center in Thiruvananthapuram
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-[#e01e1e] to-[#ff6b8b] rounded-xl flex items-center justify-center mb-6 overflow-hidden">
                  <svg className="w-10 h-10" viewBox="0 0 100 100" fill="none">
                    <image href="/images/uk-map.png" width="100" height="100" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 heading-font">United Kingdom</h3>
                <p className="text-gray-600 body-font">
                  Officially registered and authorized to deliver world-class AI and digital solutions to international markets.
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-[#e01e1e] to-[#ff6b8b] rounded-xl flex items-center justify-center mb-6 overflow-hidden">
                  <svg className="w-10 h-10" viewBox="0 0 100 100" fill="none">
                    <image href="/images/india-map.png" width="100" height="100" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 heading-font">India</h3>
                <p className="text-gray-600 body-font">
                  Registered entity in India to serve the growing demand for AI-driven digital transformation across the region.
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-[#e01e1e] to-[#ff6b8b] rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 heading-font">Delivery Center</h3>
                <p className="text-gray-600 body-font">
                  Thiruvananthapuram, Kerala serves as our strategic hub for development, innovation, and 24/7 operations.
                </p>
              </div>
            </div>
          </div>

          {/* Company Stats */}
          <div className="bg-gradient-to-r from-gray-50 to-white p-8 md:p-12 rounded-2xl shadow-lg border border-gray-100 mb-20 opacity-0 transform translate-y-10 transition-all duration-1000 ease-out delay-400 animate-in">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 heading-font">Driving AI Innovation</h2>
              <p className="text-gray-600 body-font">Our impact in numbers</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-[#e01e1e] mb-2 heading-font">500+</div>
                <div className="text-gray-600 body-font">AI Systems Deployed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-[#e01e1e] mb-2 heading-font">99.9%</div>
                <div className="text-gray-600 body-font">Uptime Achieved</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-[#e01e1e] mb-2 heading-font">24/7</div>
                <div className="text-gray-600 body-font">AI Monitoring</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-[#e01e1e] mb-2 heading-font">300%</div>
                <div className="text-gray-600 body-font">Avg ROI Increase</div>
              </div>
            </div>
          </div>

          {/* Location & Contact */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 opacity-0 transform translate-y-10 transition-all duration-1000 ease-out delay-500 animate-in">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <h2 className="text-2xl font-bold mb-6 heading-font">Delivery Center</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] p-2 rounded-lg text-white mr-4 mt-1 flex-shrink-0">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 heading-font mb-1">Thiruvananthapuram, Kerala</h3>
                    <p className="text-gray-600 body-font text-sm">
                      4th Floor, Capital Towers
                      <br />
                      Statue, Palayam
                      <br />
                      Thiruvananthapuram, Kerala 695001
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] p-2 rounded-lg text-white mr-4 mt-1 flex-shrink-0">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 heading-font mb-1">Contact</h3>
                    <p className="text-gray-600 body-font text-sm">9965050878</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] p-2 rounded-lg text-white mr-4 mt-1 flex-shrink-0">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 heading-font mb-1">Email</h3>
                    <p className="text-gray-600 body-font text-sm">hello@santoge.com</p>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-[#fff5f5] to-[#fff0f0] p-4 rounded-lg border border-gray-100 mt-4">
                  <p className="text-sm text-gray-700 body-font italic">
                    Operating 24/7 with a dedicated team focused on delivering excellence in AI-driven digital solutions.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <h2 className="text-2xl font-bold mb-6 heading-font">Why Choose Us?</h2>
              <div className="space-y-4">
                {[
                  "24/7 AI-powered systems that never sleep",
                  "Custom AI solutions tailored to your business",
                  "Proven track record with 500+ deployments",
                  "99.9% uptime guarantee with real-time monitoring",
                  "Expert team specializing in AI infrastructure",
                  "Comprehensive support and maintenance",
                ].map((item, index) => (
                  <div key={index} className="flex items-center">
                    <ChevronRight className="w-5 h-5 text-[#e01e1e] mr-3 flex-shrink-0" />
                    <span className="text-gray-700 body-font">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-lg hover:shadow-lg transition-all duration-300 font-medium heading-font"
                >
                  Get Started Today
                  <ChevronRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
