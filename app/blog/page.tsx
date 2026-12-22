"use client"

import { useState } from "react"
import Link from "next/link"
import { StudioPage } from "@/components/studio-shell"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanCta, CleanHero, PageArt, CleanSvgShowcase } from "@/components/clean"
import { blogCategories, buyerGuides } from "@/lib/blog-data"

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")

  const q = searchTerm.toLowerCase()
  const filteredPosts = buyerGuides.filter(
    (post) =>
      (selectedCategory === "All" || post.category === selectedCategory) &&
      (post.title.toLowerCase().includes(q) || post.summary.toLowerCase().includes(q)),
  )

  return (
    <StudioPage watermark="GUIDES" clean>
      <CleanHero scene="sheets"
        label="Buyer guides"
        title="Software costs, trade-offs and AI, explained."
        soft="Written for buyers."
        lead="Practical guides for founders, CTOs and operations leaders comparing fixed-price builds, dedicated teams, custom ERPs and AI implementation costs."
        primary={{ href: "#get-quote", label: "Get a custom estimate" }}
        secondary={{ href: "/cost-estimator", label: "Estimate in 60 seconds" }}
      />

      <CleanSvgShowcase label="For buyers" title="Research you can act on" page="/blog" alt="Illustration: research you can act on" />

      <section className="cl-sec" style={{ marginTop: 72 }}>
        <div className="cl-wrap">
          <div className="cl-filter">
            <input
              type="search"
              placeholder="Search guides: cost, ERP, AI agent, dedicated team…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search guides"
            />
            <div className="cl-filter-tabs" role="tablist">
              {blogCategories.map((c) => (
                <button key={c} type="button" role="tab" aria-selected={selectedCategory === c} onClick={() => setSelectedCategory(c)}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="cl-posts">
            {filteredPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="cl-post">
                <span className="cl-index-top">
                  <span>{post.category}</span>
                  <span>{post.readTime}</span>
                </span>
                <PageArt page={`/blog/${post.slug}`} className="cl-index-art" />
                <h2>{post.title}</h2>
                <p>{post.summary}</p>
                <span className="cl-post-meta">
                  {post.author} · <time dateTime={post.date}>{post.date}</time>
                </span>
              </Link>
            ))}
            {filteredPosts.length === 0 && <p className="cl-note">No guides match that search.</p>}
          </div>
        </div>
      </section>

      <CleanCta
        label="Next step"
        title="Want numbers for your own project?"
        text="Tell us what you need. We reply with scope, timeline and price within 48 hours, under mutual NDA."
        primary={{ href: "#get-quote", label: "Start your brief" }}
        secondary={{ href: "/cost-estimator", label: "Estimate in 60 seconds" }}
      />

      <section id="get-quote" className="cl-form scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm sourceLabel="blog_index" />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
