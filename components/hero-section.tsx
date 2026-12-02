"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, ChevronDown } from "lucide-react"

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)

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

    if (heroRef.current) {
      observer.observe(heroRef.current)
    }

    return () => {
      if (heroRef.current) {
        observer.unobserve(heroRef.current)
      }
    }
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative min-h-[120vh] md:min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "transparent" }}
    >
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-6xl mx-auto mt-[3cm]">
          {/* Main heading */}
          <div
            className={`transition-all duration-1000 mt-16 md:mt-0 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-light mb-6 text-black leading-tight tracking-wide">
              <span className="block">Crafting Intelligent</span>
              <span className="block">Experiences.</span>
            </h1>
          </div>

          {/* Subtitle */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl font-light">Advanced Digital Solutions</p>
          </div>

          {/* CTA Buttons */}
          <div
            className={`transition-all duration-1000 delay-400 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="flex flex-col sm:flex-row gap-4 mb-20 md:mb-16">
              <Link
                href="/contact"
                className="group relative overflow-hidden px-8 py-4 bg-gradient-to-r from-[#e01e1e] to-[#ff4444] text-white rounded-full hover:shadow-[0_8px_25px_rgba(224,30,30,0.4)] transition-all duration-300 text-lg font-medium tracking-wide flex items-center justify-center"
              >
                <span className="relative z-10 flex items-center">
                  EXPLORE SERVICES
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
              </Link>

              <Link
                href="/contact"
                className="group px-8 py-4 border-2 border-[#e01e1e] text-[#e01e1e] rounded-full hover:bg-[#e01e1e] hover:text-white transition-all duration-300 text-lg font-medium flex items-center justify-center"
              >
                GET IN TOUCH
              </Link>
            </div>
          </div>

          {/* Scroll indicator */}
          <div
            className={`transition-all duration-1000 delay-600 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="flex justify-center">
              <ChevronDown className="w-8 h-8 text-gray-400 animate-bounce" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
