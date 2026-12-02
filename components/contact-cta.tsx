"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { ArrowRight, Zap, Bot, TrendingUp } from "lucide-react"

export default function ContactCTA() {
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-text")
          }
        })
      },
      { threshold: 0.1 },
    )

    if (ctaRef.current) observer.observe(ctaRef.current)

    return () => {
      if (ctaRef.current) observer.unobserve(ctaRef.current)
    }
  }, [])

  return (
    <div className="w-full py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-50 to-white"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#ff6b8b]/20 to-[#e01e1e]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#e01e1e]/10 to-[#ff6b8b]/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div
          ref={ctaRef}
          className="max-w-5xl mx-auto bg-white p-10 md:p-16 rounded-2xl shadow-xl border border-gray-100 opacity-0 transform translate-y-10 transition-all duration-1000"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 heading-font">
              Ready to Automate, Scale, and Lead Digitally?
            </h2>
            <p className="text-xl text-gray-600 mb-8 body-font max-w-3xl mx-auto">
              Let's build your future-ready digital ecosystem with cutting-edge AI infrastructure and automated
              solutions.
            </p>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="flex items-center justify-center gap-3 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
              <Bot className="w-6 h-6 text-blue-600" />
              <span className="font-medium text-gray-800 heading-font">AI-Powered Systems</span>
            </div>
            <div className="flex items-center justify-center gap-3 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
              <Zap className="w-6 h-6 text-purple-600" />
              <span className="font-medium text-gray-800 heading-font">Process Automation</span>
            </div>
            <div className="flex items-center justify-center gap-3 p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg">
              <TrendingUp className="w-6 h-6 text-orange-600" />
              <span className="font-medium text-gray-800 heading-font">Smart Analytics</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              href="/contact"
              className="group relative overflow-hidden px-10 py-5 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-lg hover:shadow-[0_8px_25px_rgba(224,30,30,0.4)] transition-all duration-300 text-lg font-medium tracking-wide flex items-center justify-center heading-font"
            >
              <span className="relative z-10 flex items-center">
                Start Your AI Journey
                <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
            </Link>

            <Link
              href="/request-demo"
              className="px-10 py-5 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-[#e01e1e] hover:text-[#e01e1e] transition-all duration-300 text-lg font-medium heading-font"
            >
              Request Demo
            </Link>
          </div>

          {/* Decorative elements */}
          <div className="absolute -top-3 -right-3 w-6 h-6 bg-[#e01e1e] rounded-full"></div>
          <div className="absolute -bottom-3 -left-3 w-6 h-6 bg-[#ff6b8b] rounded-full"></div>
        </div>
      </div>
    </div>
  )
}
