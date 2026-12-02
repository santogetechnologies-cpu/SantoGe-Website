"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { ChevronDown, ArrowRight } from "lucide-react"

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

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

    if (heroRef.current) observer.observe(heroRef.current)
    if (textRef.current) observer.observe(textRef.current)
    if (imageRef.current) observer.observe(imageRef.current)

    return () => {
      if (heroRef.current) observer.unobserve(heroRef.current)
      if (textRef.current) observer.unobserve(textRef.current)
      if (imageRef.current) observer.unobserve(imageRef.current)
    }
  }, [])

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex items-center">
      {/* Background elements */}
      <div className="hero-blob hero-blob-1"></div>
      <div className="hero-blob hero-blob-2"></div>
      <div className="absolute inset-0 grid-pattern opacity-30"></div>

      <div className="w-full px-4 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div ref={textRef} className="opacity-0 transform translate-y-10 transition-all duration-1000 ease-out">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 heading-font leading-tight">
              Digital Marketing <span className="gradient-text">Reimagined</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-xl body-font">
              Crafting futuristic digital experiences for the modern web with cutting-edge technology and innovative
              design.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#services"
                className="px-8 py-4 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-md hover:shadow-[0_8px_25px_rgba(224,30,30,0.4)] transition-all duration-300 text-sm uppercase tracking-wider flex items-center justify-center heading-font group"
              >
                Explore Services
                <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="px-8 py-4 bg-white border-2 border-[#e01e1e] text-[#e01e1e] rounded-md hover:shadow-[0_8px_25px_rgba(224,30,30,0.2)] transition-all duration-300 text-sm uppercase tracking-wider flex items-center justify-center heading-font"
              >
                Let&apos;s Talk
              </a>
            </div>

            <div className="mt-12 flex items-center space-x-6">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold">
                  JD
                </div>
                <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-xs font-bold">
                  MK
                </div>
                <div className="w-10 h-10 rounded-full bg-gray-400 flex items-center justify-center text-xs font-bold">
                  AS
                </div>
              </div>
              <p className="text-sm text-gray-600">
                <span className="font-semibold">500+</span> satisfied clients worldwide
              </p>
            </div>
          </div>

          <div
            ref={imageRef}
            className="relative opacity-0 transform translate-y-10 transition-all duration-1000 ease-out"
            style={{ animationDelay: "300ms" }}
          >
            <div className="relative z-10 bg-white p-4 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] transform rotate-3 transition-transform duration-500 hover:rotate-0">
              <Image
                src="/placeholder.svg?height=600&width=800"
                alt="Digital Marketing"
                width={600}
                height={400}
                className="rounded-lg w-full h-auto"
              />

              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-[#e01e1e]"></div>
                  <p className="text-sm font-semibold">Live Projects</p>
                </div>
                <p className="text-2xl font-bold">250+</p>
              </div>

              <div className="absolute -top-6 -right-6 bg-white p-4 rounded-lg shadow-lg">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-[#ff6b8b]"></div>
                  <p className="text-sm font-semibold">Success Rate</p>
                </div>
                <p className="text-2xl font-bold">98%</p>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full border-2 border-dashed border-gray-200 rounded-2xl -rotate-3 z-0"></div>
            <div className="absolute -bottom-10 -right-10 w-20 h-20 bg-[#f8f8f8] rounded-full z-0"></div>
            <div className="absolute -top-10 -left-10 w-16 h-16 bg-[#f8f8f8] rounded-full z-0"></div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
        <a href="#services" className="text-gray-400 hover:text-[#e01e1e] transition-colors duration-300">
          <ChevronDown className="w-8 h-8 scroll-indicator" />
        </a>
      </div>
    </div>
  )
}
