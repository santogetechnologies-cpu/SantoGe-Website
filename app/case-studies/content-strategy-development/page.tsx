"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, FileText, BarChart, Users, Globe, Check } from "lucide-react"

export default function ContentStrategyDevelopmentCaseStudy() {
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
          alt="Content Strategy Development"
          fill
          style={{ objectFit: "cover" }}
        />
        <div className="case-study-hero-overlay">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Content Strategy Development</h1>
          <p className="text-xl text-white/80 max-w-2xl">
            How we increased organic traffic by 245% through strategic content development
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto">
        {/* Overview Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">Overview</h2>
          <p className="text-lg text-gray-700 mb-6">
            A B2B SaaS company specializing in project management software was struggling to generate quality leads
            through their website. Despite having an excellent product, they lacked a cohesive content strategy to
            attract, engage, and convert their target audience. They approached us to develop and implement a
            comprehensive content strategy that would establish them as thought leaders and drive qualified leads.
          </p>

          <div className="case-study-stats">
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">245%</div>
              <p className="text-gray-700 font-medium">Increase in Organic Traffic</p>
            </div>
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">187%</div>
              <p className="text-gray-700 font-medium">Increase in Lead Generation</p>
            </div>
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">5 mo</div>
              <p className="text-gray-700 font-medium">Implementation Time</p>
            </div>
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">32%</div>
              <p className="text-gray-700 font-medium">Increase in Conversion Rate</p>
            </div>
          </div>
        </section>

        {/* Challenge Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">The Challenge</h2>
          <p className="text-lg text-gray-700 mb-6">
            The SaaS company faced several challenges with their content marketing efforts:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-start mb-4">
                <div className="p-2 bg-red-50 rounded-full mr-4">
                  <FileText className="w-6 h-6 text-[#e01e1e]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Inconsistent Content Production</h3>
                  <p className="text-gray-700">Sporadic blog posts without a strategic plan or content calendar.</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-start mb-4">
                <div className="p-2 bg-red-50 rounded-full mr-4">
                  <Users className="w-6 h-6 text-[#e01e1e]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Misaligned Buyer Personas</h3>
                  <p className="text-gray-700">
                    Content that didn't address the specific needs and pain points of their target audience.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-start mb-4">
                <div className="p-2 bg-red-50 rounded-full mr-4">
                  <BarChart className="w-6 h-6 text-[#e01e1e]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Poor Content Performance</h3>
                  <p className="text-gray-700">Low engagement metrics and minimal conversion from content to leads.</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-start mb-4">
                <div className="p-2 bg-red-50 rounded-full mr-4">
                  <Globe className="w-6 h-6 text-[#e01e1e]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Limited Content Distribution</h3>
                  <p className="text-gray-700">
                    Lack of a comprehensive strategy for promoting and distributing content.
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
            We developed a comprehensive content strategy focused on establishing thought leadership and driving
            qualified leads.
          </p>

          <div className="case-study-process">
            <div className="case-study-process-step">
              <div className="case-study-process-step-number">1</div>
              <h3 className="text-xl font-bold mb-4">Audience Research & Persona Development</h3>
              <p className="text-gray-700">
                We conducted in-depth research to understand the client's target audience, including interviews with
                existing customers, competitive analysis, and industry research.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Buyer Personas</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">
                  Customer Journey Mapping
                </span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Pain Point Analysis</span>
              </div>
            </div>

            <div className="case-study-process-step">
              <div className="case-study-process-step-number">2</div>
              <h3 className="text-xl font-bold mb-4">Content Audit & Gap Analysis</h3>
              <p className="text-gray-700">
                We analyzed existing content performance and identified gaps in the content ecosystem, mapping content
                needs to each stage of the buyer's journey.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Content Inventory</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Performance Analysis</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">
                  Competitive Benchmarking
                </span>
              </div>
            </div>

            <div className="case-study-process-step">
              <div className="case-study-process-step-number">3</div>
              <h3 className="text-xl font-bold mb-4">Strategic Content Planning</h3>
              <p className="text-gray-700">
                We developed a comprehensive content strategy, including topic clusters, content pillars, and a detailed
                editorial calendar aligned with business objectives.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Topic Clusters</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Editorial Calendar</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Content Pillars</span>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <div className="case-study-process-step">
              <div className="case-study-process-step-number">4</div>
              <h3 className="text-xl font-bold mb-4">Content Creation & Optimization</h3>
              <p className="text-gray-700">
                We created high-quality, SEO-optimized content across various formats, including blog posts,
                whitepapers, case studies, and infographics, tailored to different stages of the buyer's journey.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">SEO Optimization</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Multi-format Content</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">
                  Conversion-focused Copy
                </span>
              </div>
            </div>

            <div className="mt-8 case-study-process-step">
              <div className="case-study-process-step-number">5</div>
              <h3 className="text-xl font-bold mb-4">Distribution & Promotion Strategy</h3>
              <p className="text-gray-700">
                We implemented a multi-channel distribution strategy to maximize content reach and engagement, including
                social media, email marketing, and strategic partnerships.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Social Media Strategy</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Email Campaigns</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">Industry Partnerships</span>
              </div>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">Results</h2>
          <p className="text-lg text-gray-700 mb-6">
            The content strategy delivered exceptional results across all key performance indicators:
          </p>

          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-bold mb-4">Traffic & Engagement</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>245% increase in organic traffic within 5 months</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>68% increase in average time on page</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>42% decrease in bounce rate</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Lead Generation</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>187% increase in lead generation from content</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>32% increase in conversion rate</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-[#e01e1e] mr-2 mt-1 flex-shrink-0" />
                    <span>28% increase in marketing qualified leads</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#fff5f5] to-[#fff0f0] p-6 rounded-lg border border-gray-100">
            <h3 className="text-xl font-bold mb-4">Client Testimonial</h3>
            <p className="text-lg italic text-gray-700">
              "SantoGe's content strategy completely transformed our digital marketing efforts. Not only did we see a
              significant increase in traffic and leads, but the quality of those leads improved dramatically. Their
              strategic approach to content has established us as thought leaders in our industry and continues to drive
              business growth."
            </p>
          </div>
        </section>

        {/* Conclusion Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">Conclusion</h2>
          <p className="text-lg text-gray-700 mb-6">
            This content strategy development project demonstrates the power of a well-executed, strategic approach to
            content marketing. By understanding the client's audience, creating valuable content aligned with their
            needs, and implementing a comprehensive distribution strategy, we were able to deliver exceptional results
            that directly impacted the client's bottom line.
          </p>
          <p className="text-lg text-gray-700">
            The success of this project has led to an ongoing partnership, with our team continuing to refine and expand
            the content strategy based on performance data and evolving business objectives.
          </p>
        </section>

        {/* Next Case Study */}
        <div className="mt-16 p-8 bg-gray-50 rounded-lg border border-gray-100">
          <h3 className="text-2xl font-bold mb-4">Ready to see more?</h3>
          <p className="text-lg text-gray-700 mb-6">
            Explore our other case studies to see how we've helped businesses achieve remarkable results.
          </p>
          <Link
            href="/case-studies/analytics-implementation"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-md hover:shadow-[0_5px_15px_rgba(224,30,30,0.3)] transition-all duration-300"
          >
            Next Case Study: Analytics Implementation
          </Link>
        </div>
      </div>
    </div>
  )
}
