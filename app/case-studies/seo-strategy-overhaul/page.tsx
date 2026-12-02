"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Search, BarChart, FileText, Globe } from "lucide-react"

export default function SEOStrategyOverhaulCaseStudy() {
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
          alt="SEO Strategy Overhaul"
          fill
          style={{ objectFit: "cover" }}
        />
        <div className="case-study-hero-overlay">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">SEO Strategy Overhaul</h1>
          <p className="text-xl text-white/80 max-w-2xl">
            How we increased organic traffic by 180% through comprehensive SEO optimization
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto">
        {/* Overview Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">Overview</h2>
          <p className="text-lg text-gray-700 mb-6">
            An innovative tech startup was struggling to gain visibility in a highly competitive market. Despite having
            an excellent product, they were unable to attract organic traffic to their website, resulting in high
            customer acquisition costs through paid channels.
          </p>

          <div className="case-study-stats">
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">180%</div>
              <p className="text-gray-700 font-medium">Increase in Organic Traffic</p>
            </div>
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">42</div>
              <p className="text-gray-700 font-medium">Top 3 Rankings</p>
            </div>
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">6 mo</div>
              <p className="text-gray-700 font-medium">Implementation Time</p>
            </div>
            <div className="case-study-stat-card">
              <div className="case-study-stat-value">63%</div>
              <p className="text-gray-700 font-medium">Reduction in CAC</p>
            </div>
          </div>
        </section>

        {/* Challenge Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">The Challenge</h2>
          <p className="text-lg text-gray-700 mb-6">
            The startup faced several critical challenges with their existing SEO strategy:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-start mb-4">
                <Search className="w-6 h-6 text-gray-500 mr-3" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Poor Keyword Targeting</h3>
                  <p className="text-gray-600">
                    Their keyword strategy was not aligned with user search intent, resulting in low-quality traffic.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-start mb-4">
                <FileText className="w-6 h-6 text-gray-500 mr-3" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Lack of Content</h3>
                  <p className="text-gray-600">
                    They had a limited amount of valuable, SEO-optimized content to attract and engage their target
                    audience.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-start mb-4">
                <BarChart className="w-6 h-6 text-gray-500 mr-3" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Technical SEO Issues</h3>
                  <p className="text-gray-600">
                    The website suffered from several technical issues that hindered search engine crawlers from
                    effectively indexing their content.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-start mb-4">
                <Globe className="w-6 h-6 text-gray-500 mr-3" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Weak Backlink Profile</h3>
                  <p className="text-gray-600">
                    Their website had a weak backlink profile, making it difficult to compete with established players
                    in the industry.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">The Solution</h2>
          <p className="text-lg text-gray-700 mb-6">
            To address these challenges, we implemented a comprehensive SEO strategy that focused on the following key
            areas:
          </p>

          <div className="case-study-process">
            <div className="case-study-process-step">
              <div className="case-study-process-step-number">1</div>
              <h3 className="text-xl font-semibold mb-2">In-Depth SEO Audit</h3>
              <p className="text-gray-600">
                We conducted a thorough audit of the client's website to identify technical issues, content gaps, and
                keyword opportunities.
              </p>
            </div>

            <div className="case-study-process-step">
              <div className="case-study-process-step-number">2</div>
              <h3 className="text-xl font-semibold mb-2">Keyword Research & Targeting</h3>
              <p className="text-gray-600">
                We performed extensive keyword research to identify high-value keywords with strong search volume and
                low competition.
              </p>
            </div>

            <div className="case-study-process-step">
              <div className="case-study-process-step-number">3</div>
              <h3 className="text-xl font-semibold mb-2">Content Creation & Optimization</h3>
              <p className="text-gray-600">
                We created high-quality, SEO-optimized content that targeted the identified keywords and provided
                valuable information to the target audience.
              </p>
            </div>

            <div className="case-study-process-step">
              <div className="case-study-process-step-number">4</div>
              <h3 className="text-xl font-semibold mb-2">Technical SEO Implementation</h3>
              <p className="text-gray-600">
                We fixed technical SEO issues, such as site speed, mobile-friendliness, and crawlability, to improve
                search engine rankings.
              </p>
            </div>

            <div className="case-study-process-step">
              <div className="case-study-process-step-number">5</div>
              <h3 className="text-xl font-semibold mb-2">Link Building & Outreach</h3>
              <p className="text-gray-600">
                We implemented a link building strategy to acquire high-quality backlinks from authoritative websites in
                the industry.
              </p>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">The Results</h2>
          <p className="text-lg text-gray-700 mb-6">
            By implementing our comprehensive SEO strategy, the startup achieved remarkable results within a short
            period:
          </p>

          <ul className="list-disc list-inside text-lg text-gray-700 mb-6">
            <li>
              <span className="font-semibold">180% increase in organic traffic</span> within six months.
            </li>
            <li>
              Achieved <span className="font-semibold">top 3 rankings for 42 high-value keywords</span>.
            </li>
            <li>
              <span className="font-semibold">63% reduction in customer acquisition costs</span> through organic
              traffic.
            </li>
            <li>Improved website authority and brand visibility in the target market.</li>
          </ul>
        </section>

        {/* Conclusion Section */}
        <section className="case-study-section">
          <h2 className="text-3xl font-bold mb-6 gradient-text">Conclusion</h2>
          <p className="text-lg text-gray-700 mb-6">
            This case study demonstrates the power of a well-executed SEO strategy in driving organic traffic, improving
            brand visibility, and reducing customer acquisition costs. By addressing the startup's specific challenges
            and implementing a data-driven approach, we were able to achieve significant results and help them establish
            a strong online presence.
          </p>
        </section>
      </div>
    </div>
  )
}
