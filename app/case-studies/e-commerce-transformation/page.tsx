"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Check, TrendingUp, Users, Clock, Target } from "lucide-react"

export default function ECommerceTransformationCaseStudy() {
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
        <Image src="/images/ecommerce-growth.png" alt="E-Commerce Transformation" fill style={{ objectFit: "cover" }} />
        <div className="case-study-hero-overlay">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">E-Commerce Transformation</h1>
          <p className="text-xl text-white/80 max-w-2xl">
            How we increased online sales by 215% through strategic digital transformation
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto">
        {/* Overview Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">Overview</h2>
          <p className="text-lg text-gray-700 mb-6">
            A leading fashion retailer was struggling with an outdated e-commerce platform that resulted in poor user
            experience, low conversion rates, and limited mobile functionality. They approached us to completely
            transform their digital presence and create a modern, high-converting online store.
          </p>

          <div className="case-study-stats">
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">215%</div>
              <p className="text-gray-700 font-medium">Increase in Online Sales</p>
            </div>
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">187%</div>
              <p className="text-gray-700 font-medium">Increase in Mobile Conversions</p>
            </div>
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">3 mo</div>
              <p className="text-gray-700 font-medium">Implementation Time</p>
            </div>
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">42%</div>
              <p className="text-gray-700 font-medium">Decrease in Bounce Rate</p>
            </div>
          </div>
        </section>

        {/* Challenge Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">The Challenge</h2>
          <p className="text-lg text-gray-700 mb-6">
            The retailer faced several critical challenges with their existing e-commerce platform:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-start mb-4">
                <div className="p-2 bg-red-50 rounded-full mr-4">
                  <Clock className="w-6 h-6 text-[#e01e1e]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Slow Page Load Times</h3>
                  <p className="text-gray-700">
                    The existing site took an average of 8.2 seconds to load, significantly above industry standards.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-start mb-4">
                <div className="p-2 bg-red-50 rounded-full mr-4">
                  <Users className="w-6 h-6 text-[#e01e1e]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Poor User Experience</h3>
                  <p className="text-gray-700">
                    Confusing navigation and checkout process led to a 78% cart abandonment rate.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-start mb-4">
                <div className="p-2 bg-red-50 rounded-full mr-4">
                  <TrendingUp className="w-6 h-6 text-[#e01e1e]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Limited Analytics</h3>
                  <p className="text-gray-700">
                    Lack of proper tracking made it impossible to make data-driven decisions.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-start mb-4">
                <div className="p-2 bg-red-50 rounded-full mr-4">
                  <Target className="w-6 h-6 text-[#e01e1e]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Poor Mobile Experience</h3>
                  <p className="text-gray-700">
                    The site was not optimized for mobile, despite 65% of traffic coming from mobile devices.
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
            We developed a comprehensive strategy to transform the retailer's digital presence, focusing on speed,
            usability, and conversion optimization.
          </p>

          <div className="case-study-process">
            <div className="case-study-process-step">
              <div className="case-study-process-step-number">1</div>
              <h3 className="text-xl font-bold mb-4">UX Research & Design</h3>
              <p className="text-gray-700">
                We conducted extensive user research to understand customer pain points and preferences, then designed
                an intuitive, conversion-focused interface.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">User Interviews</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Heatmapping</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">A/B Testing</span>
              </div>
            </div>

            <div className="case-study-process-step">
              <div className="case-study-process-step-number">2</div>
              <h3 className="text-xl font-bold mb-4">Next.js Development</h3>
              <p className="text-gray-700">
                We built a blazing-fast, SEO-optimized storefront using Next.js, with server-side rendering for optimal
                performance and mobile-first design.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Next.js</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">React</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Tailwind CSS</span>
              </div>
            </div>

            <div className="case-study-process-step">
              <div className="case-study-process-step-number">3</div>
              <h3 className="text-xl font-bold mb-4">Advanced Analytics</h3>
              <p className="text-gray-700">
                We implemented comprehensive tracking and analytics to provide actionable insights on customer behavior
                and sales performance.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Google Analytics 4</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Hotjar</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Custom Dashboards</span>
              </div>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">Results</h2>
          <p className="text-lg text-gray-700 mb-6">
            The transformation delivered exceptional results across all key performance indicators:
          </p>

          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-bold mb-4">Performance Improvements</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>Page load time reduced from 8.2s to 1.4s</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>Mobile responsiveness score improved from 62 to 98</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>SEO rankings improved for 85% of target keywords</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Business Impact</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>215% increase in online sales within 3 months</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>Cart abandonment rate decreased from 78% to 23%</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>Average order value increased by 34%</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#fff5f5] to-[#fff0f0] p-6 rounded-lg border border-gray-100">
            <h3 className="text-xl font-bold mb-4">Client Testimonial</h3>
            <p className="text-lg italic text-gray-700">
              "SantoGe completely transformed our online presence, resulting in a significant boost in sales and
              customer engagement. Their strategic approach to e-commerce development has revolutionized our business."
            </p>
          </div>
        </section>

        {/* Conclusion Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">Conclusion</h2>
          <p className="text-lg text-gray-700 mb-6">
            This e-commerce transformation project demonstrates how a strategic approach to digital development can
            deliver exceptional business results. By focusing on user experience, performance, and data-driven decision
            making, we were able to create a platform that not only looks great but drives significant revenue growth.
          </p>
          <p className="text-lg text-gray-700">
            The success of this project has led to an ongoing partnership, with our team continuing to optimize and
            enhance the platform based on evolving customer needs and market trends.
          </p>
        </section>

        {/* Next Case Study */}
        <div className="mt-16 p-8 bg-gray-50 rounded-lg border border-gray-100">
          <h3 className="text-2xl font-bold mb-4">Ready to see more?</h3>
          <p className="text-lg text-gray-700 mb-6">
            Explore our other case studies to see how we've helped businesses achieve remarkable results.
          </p>
          <Link
            href="/case-studies/seo-strategy-overhaul"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-md hover:shadow-[0_5px_15px_rgba(224,30,30,0.3)] transition-all duration-300"
          >
            Next Case Study: SEO Strategy Overhaul
          </Link>
        </div>
      </div>
    </div>
  )
}
