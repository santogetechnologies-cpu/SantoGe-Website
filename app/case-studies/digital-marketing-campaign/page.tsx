"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, BarChart2, Target, Users, TrendingUp, Check } from "lucide-react"

export default function DigitalMarketingCampaignCaseStudy() {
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
          src="/images/digital-marketing.png"
          alt="Digital Marketing Campaign"
          fill
          style={{ objectFit: "cover" }}
        />
        <div className="case-study-hero-overlay">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Digital Marketing Campaign</h1>
          <p className="text-xl text-white/80 max-w-2xl">
            How we achieved 320% ROI on marketing spend through an integrated digital campaign
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto">
        {/* Overview Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">Overview</h2>
          <p className="text-lg text-gray-700 mb-6">
            A hospitality group with multiple properties was looking to increase bookings during their traditionally
            slow season. They needed a comprehensive digital marketing campaign that would drive awareness, engagement,
            and ultimately, direct bookings across their properties.
          </p>

          <div className="case-study-stats">
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">320%</div>
              <p className="text-gray-700 font-medium">ROI on Marketing Spend</p>
            </div>
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">185%</div>
              <p className="text-gray-700 font-medium">Increase in Bookings</p>
            </div>
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">4 mo</div>
              <p className="text-gray-700 font-medium">Campaign Duration</p>
            </div>
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">42%</div>
              <p className="text-gray-700 font-medium">Decrease in CAC</p>
            </div>
          </div>
        </section>

        {/* Challenge Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">The Challenge</h2>
          <p className="text-lg text-gray-700 mb-6">
            The hospitality group faced several challenges in their digital marketing efforts:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-start mb-4">
                <div className="p-2 bg-red-50 rounded-full mr-4">
                  <BarChart2 className="w-6 h-6 text-[#e01e1e]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Seasonal Fluctuations</h3>
                  <p className="text-gray-700">
                    Significant drop in bookings during off-peak seasons, creating cash flow challenges.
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
                  <h3 className="text-xl font-bold mb-2">High Acquisition Costs</h3>
                  <p className="text-gray-700">
                    Over-reliance on OTAs (Online Travel Agencies) with high commission rates.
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
                  <h3 className="text-xl font-bold mb-2">Fragmented Audience</h3>
                  <p className="text-gray-700">
                    Different properties appealed to different demographics, making targeting complex.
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
                  <p className="text-gray-700">Lack of proper tracking and attribution for marketing efforts.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">Our Solution</h2>
          <p className="text-lg text-gray-700 mb-8">
            We developed a comprehensive, multi-channel digital marketing campaign focused on driving direct bookings
            during the off-season.
          </p>

          <div className="case-study-process">
            <div className="case-study-process-step">
              <div className="case-study-process-step-number">1</div>
              <h3 className="text-xl font-bold mb-4">Audience Segmentation & Targeting</h3>
              <p className="text-gray-700">
                We developed detailed customer personas for each property and created targeted messaging that would
                resonate with each segment.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Customer Personas</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Behavioral Targeting</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Lookalike Audiences</span>
              </div>
            </div>

            <div className="case-study-process-step">
              <div className="case-study-process-step-number">2</div>
              <h3 className="text-xl font-bold mb-4">Multi-Channel Campaign Strategy</h3>
              <p className="text-gray-700">
                We designed an integrated campaign across paid search, social media, email marketing, and content
                marketing, with consistent messaging and visuals.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Google Ads</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Meta Ads</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Email Campaigns</span>
              </div>
            </div>

            <div className="case-study-process-step">
              <div className="case-study-process-step-number">3</div>
              <h3 className="text-xl font-bold mb-4">Conversion Optimization</h3>
              <p className="text-gray-700">
                We redesigned landing pages and booking flows to maximize conversion rates, with A/B testing to
                continuously improve performance.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Landing Pages</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">A/B Testing</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">UX Optimization</span>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <div className="case-study-process-step">
              <div className="case-study-process-step-number">4</div>
              <h3 className="text-xl font-bold mb-4">Advanced Analytics & Optimization</h3>
              <p className="text-gray-700">
                We implemented comprehensive tracking and attribution modeling to measure campaign performance and
                optimize in real-time based on ROI data.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Attribution Modeling</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Real-time Optimization</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Custom Dashboards</span>
              </div>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">Results</h2>
          <p className="text-lg text-gray-700 mb-6">
            The campaign delivered exceptional results across all key performance indicators:
          </p>

          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-bold mb-4">Campaign Performance</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>320% ROI on total marketing spend</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>185% increase in direct bookings during off-season</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>42% decrease in customer acquisition costs</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Additional Benefits</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>68% increase in email subscriber list</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>37% increase in social media engagement</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>28% increase in average booking value</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#fff5f5] to-[#fff0f0] p-6 rounded-lg border border-gray-100">
            <h3 className="text-xl font-bold mb-4">Client Testimonial</h3>
            <p className="text-lg italic text-gray-700">
              "The campaign exceeded all our expectations, delivering exceptional results and a significant return on
              our investment. SantoGe's strategic approach not only increased our bookings during the traditionally slow
              season but also provided valuable insights that continue to inform our marketing decisions."
            </p>
          </div>
        </section>

        {/* Conclusion Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">Conclusion</h2>
          <p className="text-lg text-gray-700 mb-6">
            This digital marketing campaign demonstrates the power of a data-driven, multi-channel approach to solving
            specific business challenges. By combining strategic audience targeting, compelling creative, and continuous
            optimization, we were able to deliver exceptional results that directly impacted the client's bottom line.
          </p>
          <p className="text-lg text-gray-700">
            The success of this campaign has led to an ongoing partnership, with our team continuing to develop and
            execute marketing strategies across the hospitality group's portfolio of properties.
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
