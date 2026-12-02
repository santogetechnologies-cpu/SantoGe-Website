"use client"

import { useEffect, useRef } from "react"

const timelineItems = [
  {
    year: "2018",
    title: "Founded",
    description: "SantoGe Sites & Media was established with a vision to transform digital marketing.",
  },
  {
    year: "2020",
    title: "Expansion",
    description: "Expanded our team and services to include comprehensive digital strategy solutions.",
  },
  {
    year: "2022",
    title: "Innovation",
    description: "Pioneered new approaches to digital marketing with AI-driven analytics and strategies.",
  },
  {
    year: "2024",
    title: "Global Reach",
    description: "Extended our services to international clients, establishing a global presence.",
  },
]

const values = [
  {
    title: "Innovation",
    description: "Constantly pushing boundaries with cutting-edge solutions.",
  },
  {
    title: "Excellence",
    description: "Delivering exceptional quality in every project we undertake.",
  },
  {
    title: "Integrity",
    description: "Building relationships based on trust and transparency.",
  },
]

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const timelineRefs = useRef<(HTMLDivElement | null)[]>([])
  const valueRefs = useRef<(HTMLDivElement | null)[]>([])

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

    timelineRefs.current.forEach((item) => {
      if (item) observer.observe(item)
    })

    valueRefs.current.forEach((item) => {
      if (item) observer.observe(item)
    })

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current)

      timelineRefs.current.forEach((item) => {
        if (item) observer.unobserve(item)
      })

      valueRefs.current.forEach((item) => {
        if (item) observer.unobserve(item)
      })
    }
  }, [])

  return (
    <div className="w-full bg-white">
      <div className="container mx-auto px-4 py-20">
        <div ref={sectionRef} className="text-center max-w-3xl mx-auto mb-16 opacity-0">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 gradient-text heading-font">About Us</h2>
          <p className="text-lg text-gray-600 body-font">
            Pioneering the future of digital marketing with innovative solutions and strategic excellence
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-8">
            <h3 className="text-2xl font-bold mb-6 gradient-text heading-font">Our Journey</h3>

            <div className="relative pl-8 border-l border-gray-200">
              {timelineItems.map((item, index) => (
                <div
                  key={index}
                  ref={(el) => (timelineRefs.current[index] = el)}
                  className="mb-8 relative opacity-0"
                  style={{ animationDelay: `${index * 100 + 300}ms` }}
                >
                  <div className="absolute -left-[41px] w-5 h-5 rounded-full bg-[#e01e1e] glow-border"></div>
                  <div className="absolute -left-[33px] text-sm text-[#e01e1e] font-bold heading-font">{item.year}</div>
                  <div className="pt-6">
                    <h4 className="text-xl font-bold mb-2 heading-font">{item.title}</h4>
                    <p className="text-gray-600 body-font">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h3 className="text-2xl font-bold mb-6 gradient-text heading-font">Our Values</h3>

            <div className="space-y-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  ref={(el) => (valueRefs.current[index] = el)}
                  className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 card-hover opacity-0"
                  style={{ animationDelay: `${index * 100 + 300}ms` }}
                >
                  <h4 className="text-xl font-bold mb-2 heading-font">{value.title}</h4>
                  <p className="text-gray-600 body-font">{value.description}</p>
                </div>
              ))}
            </div>

            <div
              ref={(el) => (valueRefs.current[3] = el)}
              className="mt-8 p-6 bg-gradient-to-r from-[#fff5f5] to-[#fff0f0] rounded-lg border border-gray-100 opacity-0"
              style={{ animationDelay: "600ms" }}
            >
              <p className="text-lg italic text-gray-700 body-font">
                "Our mission is to empower businesses with innovative digital solutions that drive growth and success in
                an ever-evolving digital landscape."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
