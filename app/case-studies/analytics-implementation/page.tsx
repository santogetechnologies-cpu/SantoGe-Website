"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, BarChart2, LineChart, PieChart, TrendingUp, Check } from "lucide-react"

export default function AnalyticsImplementationCaseStudy() {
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
          alt="Analytics Implementation"
          fill
          style={{ objectFit: "cover" }}
        />
        <div className="case-study-hero-overlay">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Analytics Implementation</h1>
          <p className="text-xl text-white/80 max-w-2xl">
            How we increased conversion rates by 65% through data-driven decision making
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto">
        {/* Overview Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">Overview</h2>
          <p className="text-lg text-gray-700 mb-6">
            An e-commerce retailer was making marketing decisions based on incomplete data and gut feelings. They had
            basic analytics in place but weren't leveraging the full potential of their data to optimize customer
            journeys and improve conversion rates. They approached us to implement a comprehensive analytics solution
            that would provide actionable insights and drive business growth.
          </p>

          <div className="case-study-stats">
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">65%</div>
              <p className="text-gray-700 font-medium">Increase in Conversion Rate</p>
            </div>
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">42%</div>
              <p className="text-gray-700 font-medium">Decrease in Cart Abandonment</p>
            </div>
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">3 mo</div>
              <p className="text-gray-700 font-medium">Implementation Time</p>
            </div>
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">28%</div>
              <p className="text-gray-700 font-medium">Increase in Average Order Value</p>
            </div>
          </div>
        </section>

        {/* Challenge Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">The Challenge</h2>
          <p className="text-lg text-gray-700 mb-6">
            The e-commerce retailer faced several challenges with their existing analytics setup:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-start mb-4">
                <div className="p-2 bg-red-50 rounded-full mr-4">
                  <BarChart2 className="w-6 h-6 text-[#e01e1e]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Fragmented Data</h3>
                  <p className="text-gray-700">
                    Data was scattered across multiple platforms with no unified view of customer behavior.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-start mb-4">
                <div className="p-2 bg-red-50 rounded-full mr-4">
                  <LineChart className="w-6 h-6 text-[#e01e1e]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Incomplete Tracking</h3>
                  <p className="text-gray-700">
                    Critical user interactions and conversion events weren't being properly tracked.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-start mb-4">
                <div className="p-2 bg-red-50 rounded-full mr-4">
                  <PieChart className="w-6 h-6 text-[#e01e1e]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Limited Insights</h3>
                  <p className="text-gray-700">
                    Inability to segment data and understand different customer behaviors and preferences.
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
                  <h3 className="text-xl font-bold mb-2">No Actionable Reporting</h3>
                  <p className="text-gray-700">
                    Reports were difficult to interpret and didn't lead to clear action items.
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
            We implemented a comprehensive analytics solution that provided actionable insights and enabled data-driven
            decision making.
          </p>

          <div className="case-study-process">
            <div className="case-study-process-step">
              <div className="case-study-process-step-number">1</div>
              <h3 className="text-xl font-bold mb-4">Analytics Audit & Strategy</h3>
              <p className="text-gray-700">
                We conducted a thorough audit of existing analytics implementation and developed a comprehensive
                tracking strategy aligned with business objectives.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Measurement Planning</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">KPI Definition</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Technical Audit</span>
              </div>
            </div>

            <div className="case-study-process-step">
              <div className="case-study-process-step-number">2</div>
              <h3 className="text-xl font-bold mb-4">Google Analytics 4 Implementation</h3>
              <p className="text-gray-700">
                We implemented GA4 with enhanced e-commerce tracking, custom events, and user properties to capture the
                complete customer journey.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Enhanced E-commerce</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Event Tracking</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">User Properties</span>
              </div>
            </div>

            <div className="case-study-process-step">
              <div className="case-study-process-step-number">3</div>
              <h3 className="text-xl font-bold mb-4">Tag Management System</h3>
              <p className="text-gray-700">
                We set up Google Tag Manager to streamline tracking implementation and enable marketing teams to deploy
                tags without developer involvement.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Google Tag Manager</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Custom Variables</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Trigger Configuration</span>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <div className="case-study-process-step">
              <div className="case-study-process-step-number">4</div>
              <h3 className="text-xl font-bold mb-4">Custom Dashboard Development</h3>
              <p className="text-gray-700">
                We created custom dashboards in Google Data Studio that provided actionable insights for different
                stakeholders, from executives to marketing teams.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Data Studio</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Custom Visualizations</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Automated Reporting</span>
              </div>
            </div>

            <div className="mt-8 case-study-process-step">
              <div className="case-study-process-step-number">5</div>
              <h3 className="text-xl font-bold mb-4">Optimization Roadmap</h3>
              <p className="text-gray-700">
                Based on initial data analysis, we developed a prioritized roadmap of optimization opportunities to
                improve conversion rates and customer experience.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">A/B Testing Plan</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">UX Recommendations</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">
                  Conversion Optimization
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">Results</h2>
          <p className="text-lg text-gray-700 mb-6">
            The analytics implementation delivered exceptional results across all key performance indicators:
          </p>

          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-bold mb-4">Performance Improvements</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>65% increase in overall conversion rate</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>42% decrease in cart abandonment rate</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>28% increase in average order value</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Business Impact</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>38% increase in marketing ROI through better targeting</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>52% improvement in customer retention rate</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>Data-driven culture established across the organization</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#fff5f5] to-[#fff0f0] p-6 rounded-lg border border-gray-100">
            <h3 className="text-xl font-bold mb-4">Client Testimonial</h3>
            <p className="text-lg italic text-gray-700">
              "SantoGe's analytics implementation has transformed how we make decisions. We now have complete visibility
              into our customer journey and can quickly identify opportunities for improvement. The dashboards they
              created are used daily by our team, and the insights have directly contributed to our significant growth
              in revenue."
            </p>
          </div>
        </section>

        {/* Conclusion Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">Conclusion</h2>
          <p className="text-lg text-gray-700 mb-6">
            This analytics implementation project demonstrates the power of data-driven decision making in e-commerce.
            By providing comprehensive tracking, actionable insights, and a clear optimization roadmap, we enabled the
            client to make informed decisions that significantly improved their key performance indicators.
          </p>
          <p className="text-lg text-gray-700">
            The success of this project has led to an ongoing partnership, with our team continuing to refine the
            analytics implementation and provide ongoing optimization recommendations based on the data.
          </p>
        </section>

        {/* Next Case Study */}
        <div className="mt-16 p-8 bg-gray-50 rounded-lg border border-gray-100">
          <h3 className="text-2xl font-bold mb-4">Ready to see more?</h3>
          <p className="text-lg text-gray-700 mb-6">
            Explore our other case studies to see how we've helped businesses achieve remarkable results.
          </p>
          <Link
            href="/case-studies/e-commerce-transformation"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-md hover:shadow-[0_5px_15px_rgba(224,30,30,0.3)] transition-all duration-300"
          >
            Next Case Study: E-Commerce Transformation
          </Link>
        </div>
      </div>
    </div>
  )
}
