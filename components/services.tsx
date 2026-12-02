"use client"

import { useEffect, useRef } from "react"
import { Globe, BarChart, Search, Palette, FileText, LineChart } from "lucide-react"

const services = [
  {
    icon: <Globe className="w-10 h-10 text-[#e01e1e]" />,
    title: "Web Design & Development",
    description:
      "Custom websites built with Next.js for speed, SEO, and scalability. Fully responsive design for mobile, tablet, and desktop. Clean, modern UI/UX focused on user engagement.",
  },
  {
    icon: <Search className="w-10 h-10 text-[#e01e1e]" />,
    title: "SEO & Search Optimization",
    description:
      "On-page and technical SEO for better visibility. Keyword research, metadata, and content structuring. Performance optimization and Core Web Vitals improvement.",
  },
  {
    icon: <BarChart className="w-10 h-10 text-[#e01e1e]" />,
    title: "Performance-Driven Digital Marketing",
    description:
      "ROI-focused campaigns across Google Ads & Meta platforms. Funnel building and lead generation strategies. Targeted ad copywriting & creative content.",
  },
  {
    icon: <Palette className="w-10 h-10 text-[#e01e1e]" />,
    title: "Brand Identity & UI Design",
    description:
      "Logo design, color palettes, and brand style guides. Custom UI elements and iconography. Consistent visual identity across digital platforms.",
  },
  {
    icon: <FileText className="w-10 h-10 text-[#e01e1e]" />,
    title: "Content Strategy & Copywriting",
    description:
      "Engaging web copy and landing page content. Blog writing optimized for SEO and user retention. Content calendar planning for brand consistency.",
  },
  {
    icon: <LineChart className="w-10 h-10 text-[#e01e1e]" />,
    title: "Analytics, Tracking & Automation",
    description:
      "Google Analytics 4 & Tag Manager setup. Conversion tracking and funnel optimization. Marketing automation workflows (email, retargeting, etc.).",
  },
]

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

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

    cardRefs.current.forEach((card) => {
      if (card) observer.observe(card)
    })

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current)

      cardRefs.current.forEach((card) => {
        if (card) observer.unobserve(card)
      })
    }
  }, [])

  return (
    <div className="w-full bg-gray-50">
      <div className="w-full px-4 py-20">
        <div ref={sectionRef} className="text-center max-w-3xl mx-auto mb-16 opacity-0">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 gradient-text heading-font">Our Services</h2>
          <p className="text-lg text-gray-600 body-font">
            Innovative digital solutions designed for the future of your business
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
          {services.map((service, index) => (
            <div
              key={index}
              ref={(el) => (cardRefs.current[index] = el)}
              className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 tilt-card card-hover opacity-0"
              style={{ animationDelay: `${index * 100 + 300}ms` }}
            >
              <div className="tilt-card-inner">
                <div className="mb-6">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3 heading-font">{service.title}</h3>
                <p className="text-gray-600 body-font">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
