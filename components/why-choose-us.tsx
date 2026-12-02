"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { CheckCircle, Zap, Shield, Users, Award, TrendingUp } from "lucide-react"

const features = [
  {
    icon: <Zap className="w-6 h-6 text-[#e01e1e]" />,
    title: "Fast Turnaround",
    description: "We deliver projects on time, every time, without compromising on quality.",
  },
  {
    icon: <Shield className="w-6 h-6 text-[#e01e1e]" />,
    title: "Proven Results",
    description: "Our data-driven approach ensures measurable outcomes for your business.",
  },
  {
    icon: <Users className="w-6 h-6 text-[#e01e1e]" />,
    title: "Expert Team",
    description: "Our specialists bring years of industry experience to every project.",
  },
  {
    icon: <Award className="w-6 h-6 text-[#e01e1e]" />,
    title: "Award-Winning",
    description: "Recognized excellence in digital marketing and web development.",
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-[#e01e1e]" />,
    title: "Growth Focus",
    description: "Strategies designed to scale your business and increase revenue.",
  },
  {
    icon: <CheckCircle className="w-6 h-6 text-[#e01e1e]" />,
    title: "Satisfaction Guarantee",
    description: "We're not happy until you're thrilled with the results we deliver.",
  },
]

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const featureRefs = useRef<(HTMLDivElement | null)[]>([])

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

    if (sectionRef.current) observer.observe(sectionRef.current)
    if (contentRef.current) observer.observe(contentRef.current)
    if (imageRef.current) observer.observe(imageRef.current)

    featureRefs.current.forEach((feature) => {
      if (feature) observer.observe(feature)
    })

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current)
      if (contentRef.current) observer.unobserve(contentRef.current)
      if (imageRef.current) observer.unobserve(imageRef.current)

      featureRefs.current.forEach((feature) => {
        if (feature) observer.unobserve(feature)
      })
    }
  }, [])

  return (
    <div className="w-full bg-gray-50 py-20">
      <div className="w-full px-4">
        <div ref={sectionRef} className="text-center max-w-3xl mx-auto mb-16 opacity-0">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 gradient-text heading-font">Why Choose SantoGe</h2>
          <p className="text-lg text-gray-600 body-font">
            We combine innovation, expertise, and results-driven strategies to help your business thrive
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-4">
          <div ref={imageRef} className="relative opacity-0">
            {/* Main image with decorative elements */}
            <div className="relative z-10">
              <div className="bg-white p-6 rounded-2xl shadow-lg transform hover:rotate-0 transition-transform duration-500 rotate-2">
                <Image
                  src="/images/santoge-team-member.png"
                  alt="SantoGe Team Member"
                  width={600}
                  height={400}
                  className="rounded-lg w-full h-auto"
                />
              </div>

              {/* Stats cards */}
              <div className="absolute -bottom-8 -left-8 bg-white p-4 rounded-lg shadow-lg">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-[#e01e1e]"></div>
                  <p className="text-sm font-semibold">Client Retention</p>
                </div>
                <p className="text-2xl font-bold">95%</p>
              </div>

              <div className="absolute -top-8 -right-8 bg-white p-4 rounded-lg shadow-lg">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-[#ff6b8b]"></div>
                  <p className="text-sm font-semibold">Projects Completed</p>
                </div>
                <p className="text-2xl font-bold">50+</p>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full border-2 border-dashed border-gray-200 rounded-2xl -rotate-2 z-0"></div>
            <div className="absolute -bottom-10 -right-10 w-20 h-20 bg-[#f8f8f8] rounded-full z-0"></div>
            <div className="absolute -top-10 -left-10 w-16 h-16 bg-[#f8f8f8] rounded-full z-0"></div>
          </div>

          <div ref={contentRef} className="opacity-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  ref={(el) => (featureRefs.current[index] = el)}
                  className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 opacity-0"
                  style={{ animationDelay: `${index * 100 + 300}ms` }}
                >
                  <div className="flex items-start">
                    <div className="mr-4 p-2 bg-gray-50 rounded-full">{feature.icon}</div>
                    <div>
                      <h3 className="text-lg font-bold mb-2 heading-font">{feature.title}</h3>
                      <p className="text-gray-600 body-font">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
