"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Check, Palette, Eye, Layout, Layers } from "lucide-react"

export default function BrandIdentityRedesignCaseStudy() {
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
    <div ref={pageRef} className="case-study-detail">
      {/* Back button */}
      <Link
        href="/case-studies"
        className="inline-flex items-center text-gray-600 hover:text-[#e01e1e] transition-colors duration-300 mb-8"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Case Studies
      </Link>

      {/* Hero Section */}
      <div className="case-study-hero">
        <Image
          src="/placeholder.svg?height=800&width=1600"
          alt="Brand Identity Redesign"
          fill
          style={{ objectFit: "cover" }}
        />
        <div className="case-study-hero-overlay">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Brand Identity Redesign</h1>
          <p className="text-xl text-white/80 max-w-2xl">
            How we improved brand recognition by 75% through comprehensive identity redesign
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto">
        {/* Overview Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">Overview</h2>
          <p className="text-lg text-gray-700 mb-6">
            A well-established financial services provider was struggling with an outdated brand identity that no longer
            reflected their innovative approach and digital-first services. They needed a complete brand refresh to
            better connect with modern consumers while maintaining recognition among their existing client base.
          </p>

          <div className="case-study-stats">
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">75%</div>
              <p className="text-gray-700 font-medium">Improved Brand Recognition</p>
            </div>
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">68%</div>
              <p className="text-gray-700 font-medium">Increase in Brand Perception</p>
            </div>
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">2 mo</div>
              <p className="text-gray-700 font-medium">Implementation Time</p>
            </div>
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">42%</div>
              <p className="text-gray-700 font-medium">Increase in New Customers</p>
            </div>
          </div>
        </section>

        {/* Challenge Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">The Challenge</h2>
          <p className="text-lg text-gray-700 mb-6">
            The financial services provider faced several challenges with their existing brand identity:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-start mb-4">
                <div className="p-2 bg-red-50 rounded-full mr-4">
                  <Palette className="w-6 h-6 text-[#e01e1e]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Outdated Visual Identity</h3>
                  <p className="text-gray-700">
                    Their logo, color scheme, and visual elements were created over 15 years ago and appeared dated.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-start mb-4">
                <div className="p-2 bg-red-50 rounded-full mr-4">
                  <Eye className="w-6 h-6 text-[#e01e1e]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Brand Perception Gap</h3>
                  <p className="text-gray-700">
                    Market research showed a significant gap between how they saw themselves and how customers perceived
                    them.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-start mb-4">
                <div className="p-2 bg-red-50 rounded-full mr-4">
                  <Layout className="w-6 h-6 text-[#e01e1e]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Inconsistent Application</h3>
                  <p className="text-gray-700">
                    Brand elements were applied inconsistently across digital and physical touchpoints.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-start mb-4">
                <div className="p-2 bg-red-50 rounded-full mr-4">
                  <Layers className="w-6 h-6 text-[#e01e1e]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Competitive Pressure</h3>
                  <p className="text-gray-700">
                    New fintech competitors with modern branding were attracting their target demographic.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">Our Solution</h2>
          <p className="text-lg text-gray-700 mb-8">
            We developed a comprehensive brand identity redesign strategy that honored their heritage while positioning
            them for the future.
          </p>

          <div className="case-study-process">
            <div className="case-study-process-step">
              <div className="case-study-process-step-number">1</div>
              <h3 className="text-xl font-bold mb-4">Brand Discovery & Research</h3>
              <p className="text-gray-700">
                We conducted extensive research including stakeholder interviews, customer surveys, and competitive
                analysis to understand perception gaps and opportunities.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Market Research</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Customer Surveys</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Competitor Analysis</span>
              </div>
            </div>

            <div className="case-study-process-step">
              <div className="case-study-process-step-number">2</div>
              <h3 className="text-xl font-bold mb-4">Brand Strategy Development</h3>
              <p className="text-gray-700">
                We crafted a new brand positioning, messaging framework, and brand personality that aligned with their
                business goals and resonated with target audiences.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Brand Positioning</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Messaging Framework</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Brand Voice</span>
              </div>
            </div>

            <div className="case-study-process-step">
              <div className="case-study-process-step-number">3</div>
              <h3 className="text-xl font-bold mb-4">Visual Identity Design</h3>
              <p className="text-gray-700">
                We designed a modern, versatile visual identity system including a refreshed logo, color palette,
                typography, and custom iconography.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Logo Design</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Color System</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Typography</span>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <div className="case-study-process-step">
              <div className="case-study-process-step-number">4</div>
              <h3 className="text-xl font-bold mb-4">Brand Guidelines & Implementation</h3>
              <p className="text-gray-700">
                We created comprehensive brand guidelines and worked with their team to implement the new identity
                across all touchpoints, including website, mobile app, marketing materials, and physical locations.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Brand Guidelines</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Digital Implementation</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Physical Touchpoints</span>
              </div>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">Results</h2>
          <p className="text-lg text-gray-700 mb-6">
            The brand identity redesign delivered significant measurable results:
          </p>

          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-bold mb-4">Brand Metrics</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>75% improvement in brand recognition in target demographics</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>68% increase in positive brand perception attributes</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>92% of existing customers responded positively to the rebrand</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Business Impact</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>42% increase in new customer acquisition</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>28% increase in website engagement metrics</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>35% increase in mobile app downloads</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#fff5f5] to-[#fff0f0] p-6 rounded-lg border border-gray-100">
            <h3 className="text-xl font-bold mb-4">Client Testimonial</h3>
            <p className="text-lg italic text-gray-700">
              "SantoGe created a cohesive brand identity that perfectly captures our values and resonates with our
              target audience. The rebrand has been transformative for our business, helping us attract new customers
              while strengthening relationships with existing ones."
            </p>
          </div>
        </section>

        {/* Conclusion Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">Conclusion</h2>
          <p className="text-lg text-gray-700 mb-6">
            This brand identity redesign project demonstrates how strategic branding can transform market perception and
            drive business results. By developing a cohesive brand identity that authentically represented the client's
            values and vision, we helped them connect with modern consumers while honoring their established reputation.
          </p>
          <p className="text-lg text-gray-700">
            The success of this project has led to an ongoing partnership, with our team continuing to support their
            marketing efforts and brand evolution.
          </p>
        </section>

        {/* Next Case Study */}
        <div className="mt-16 p-8 bg-gray-50 rounded-lg border border-gray-100">
          <h3 className="text-2xl font-bold mb-4">Ready to see more?</h3>
          <p className="text-lg text-gray-700 mb-6">
            Explore our other case studies to see how we've helped businesses achieve remarkable results.
          </p>
          <Link
            href="/case-studies/digital-marketing-campaign"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-md hover:shadow-[0_5px_15px_rgba(224,30,30,0.3)] transition-all duration-300"
          >
            Next Case Study: Digital Marketing Campaign
          </Link>
        </div>
      </div>
    </div>
  )
}
