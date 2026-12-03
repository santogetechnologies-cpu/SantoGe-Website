"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ArrowRight, Calendar, ExternalLink, User } from "lucide-react"
import { StudioEyebrow, StudioPage } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import { AnnotatedBlueprintSvg } from "@/components/animated-visuals"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { blogPostsBySlug, buyerGuides } from "@/lib/blog-data"

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPostsBySlug[params.slug]

  if (!post) {
    return (
      <StudioPage watermark="404">
        <div className="min-h-[60vh] flex items-center justify-center px-6">
          <div className="sg-glass p-10 text-center space-y-4">
            <h1 className="text-2xl font-semibold">Guide Not Found</h1>
            <Link href="/blog" className="sg-pill-btn">
              Back to Buyer Guides
            </Link>
          </div>
        </div>
      </StudioPage>
    )
  }

  const paragraphs = post.content.split("\n\n").filter((p) => p.trim().length > 0)
  const midSplitIndex = Math.max(2, Math.floor(paragraphs.length / 2))
  const relatedGuides = buyerGuides.filter((item) => item.slug !== post.slug).slice(0, 3)

  return (
    <StudioPage watermark="GUIDE">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-14">
        {/* Breadcrumb (Zero links to /) */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 sg-mono mb-8">
          <Link href="/services" className="hover:text-[#e01e1e] transition-colors">
            Services
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/blog" className="hover:text-[#e01e1e] transition-colors">
            Buyer Guides
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#111111] truncate max-w-[260px] sm:max-w-none">{post.title}</span>
        </nav>

        <Link href="/blog" className="inline-flex items-center gap-2 sg-mono hover:text-[#e01e1e] transition-colors mb-8">
          <ArrowLeft className="w-3.5 h-3.5" />
          All Buyer Guides
        </Link>

        {/* Article Header */}
        <div className="mb-8 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <StudioEyebrow>{post.category}</StudioEyebrow>
            <span className="sg-tag">{post.readTime}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-semibold leading-[1.04] tracking-tight">{post.title}</h1>

          <div className="sg-spec-grid grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-black/10">
            <div className="p-4 flex items-center gap-3">
              <User className="w-4 h-4 text-[#e01e1e] shrink-0" />
              <div>
                <span className="sg-mono block">Author &amp; Reviewer</span>
                <span className="text-sm font-semibold block">{post.author}</span>
                {post.authorRole && <span className="text-xs text-[#6b6b6b]">{post.authorRole}</span>}
              </div>
            </div>
            <div className="p-4 flex items-center gap-3">
              <Calendar className="w-4 h-4 text-[#e01e1e] shrink-0" />
              <div>
                <span className="sg-mono block">Updated</span>
                <time dateTime={post.date} className="text-sm font-semibold">
                  {post.date}
                </time>
              </div>
            </div>
          </div>
        </div>

        {/* Answer-First Summary Box */}
        <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#e01e1e]/25 mb-8 space-y-2">
          <span className="sg-mono text-[#e01e1e] block">Executive Summary</span>
          <p className="text-sm sm:text-base text-[#111111] font-medium leading-relaxed">{post.summary}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href="#estimate" className="text-xs font-semibold text-[#e01e1e] hover:underline">
              Get Tailored Project Estimate ↓
            </a>
            {post.relatedServiceHref && (
              <Link href={post.relatedServiceHref} className="text-xs font-semibold text-[#111111] hover:text-[#e01e1e]">
                Explore Related Service →
              </Link>
            )}
          </div>
        </div>

        {/* Featured Diagram */}
        <div className="relative h-60 sm:h-80 mb-10 rounded-3xl overflow-hidden border border-black/[0.06] bg-gradient-to-br from-[#FAFAF7] via-white to-[#FFF5F6]">
          <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-contain p-4" />
        </div>

        {/* Article Content */}
        <article className="sg-glass p-7 sm:p-12 mb-12">
          <div className="space-y-5">
            {paragraphs.map((paragraph, idx) => {
              const trimmed = paragraph.trim()

              const block = (() => {
                if (trimmed.startsWith("|")) {
                  const rows = trimmed.split("\n").filter((row) => row.trim().startsWith("|"))
                  return (
                    <div className="overflow-x-auto my-6 rounded-2xl border border-black/10">
                      <table className="w-full border-collapse text-sm">
                        <tbody>
                          {rows.map((row, rowIdx) => (
                            <tr
                              key={rowIdx}
                              className={
                                rowIdx === 0 ? "bg-black/5" : rowIdx === 1 ? "hidden" : "border-t border-black/5"
                              }
                            >
                              {row
                                .split("|")
                                .filter((cell) => cell.trim())
                                .map((cell, cellIdx) => (
                                  <td
                                    key={cellIdx}
                                    className={`px-4 py-3 text-[#3a3a3a] ${
                                      rowIdx === 0 ? "font-semibold text-[#111111]" : ""
                                    }`}
                                  >
                                    {cell.trim()}
                                  </td>
                                ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )
                }

                const isHeading =
                  trimmed.length < 115 &&
                  !trimmed.includes("\n") &&
                  !trimmed.endsWith(".") &&
                  !/^\d+\./.test(trimmed) &&
                  /^[A-Z0-9][A-Za-z0-9\s:&'(),—/-]+$/.test(trimmed)

                if (isHeading) {
                  return <h2 className="text-2xl font-semibold pt-4 pb-1 text-[#111111]">{trimmed}</h2>
                }

                if (/^\d+\./.test(trimmed)) {
                  const [firstLine, ...rest] = trimmed.split("\n")
                  return (
                    <div className="text-[#3a3a3a] leading-relaxed pl-4 border-l-2 border-[#e01e1e]/40 space-y-1">
                      <h3 className="text-base font-semibold text-[#111111]">{firstLine}</h3>
                      {rest.length > 0 && <p>{rest.join(" ")}</p>}
                    </div>
                  )
                }

                return <p className="text-[#3a3a3a] leading-relaxed whitespace-pre-line">{trimmed}</p>
              })()

              return (
                <div key={idx}>
                  {block}
                  {idx === midSplitIndex && (
                    <aside className="my-8 p-6 rounded-2xl border border-[#e01e1e]/25 bg-[#FAFAF7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <span className="sg-mono text-[#e01e1e]">UK-Registered · 80+ India Engineers</span>
                        <h3 className="text-lg font-semibold text-[#111111]">Need real numbers for your roadmap?</h3>
                        <p className="text-xs sm:text-sm text-[#4a4a4a]">
                          Run our interactive cost estimator or get a mutual NDA quote below.
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2 shrink-0">
                        <Link href="/cost-estimator" className="sg-pill-btn text-xs">
                          Cost Estimator <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </aside>
                  )}
                </div>
              )
            })}
          </div>

          {post.sources && post.sources.length > 0 && (
            <div className="mt-10 pt-6 border-t border-black/10 space-y-2">
              <span className="sg-mono text-[#e01e1e] block">Referenced Resources</span>
              <div className="flex flex-wrap gap-3">
                {post.sources.map((src) => (
                  <Link
                    key={src.href}
                    href={src.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111] hover:text-[#e01e1e]"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#e01e1e]" />
                    {src.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>

        <TrustStrip />

        <div className="mb-12">
          <AnnotatedBlueprintSvg
            eyebrow="Reference Engineering Architecture"
            title={post.title}
            layers={[
              "Architecture & Scope Spec",
              "Dedicated Senior Pod",
              "CI/CD & Security Controls",
              "Production SLA & Telemetry",
            ]}
            imageSrc="/images/blog-software-development.svg"
          />
        </div>

        <div className="mb-14">
          <MultiStepEnquiryForm sourceLabel={`guide_${post.slug}`} />
        </div>

        {/* Related Buyer Guides */}
        <section className="space-y-5" aria-label="Related buyer guides">
          <div className="flex items-center justify-between">
            <StudioEyebrow>More Commercial Guides</StudioEyebrow>
            <Link href="/services" className="sg-mono text-[#e01e1e] hover:underline">
              Explore IT Services →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedGuides.map((rel) => (
              <Link key={rel.slug} href={`/blog/${rel.slug}`} className="group sg-glass sg-glass-hover p-6 space-y-2">
                <span className="sg-mono text-[#e01e1e] block">{rel.category}</span>
                <h3 className="text-sm font-semibold text-[#111111] group-hover:text-[#e01e1e]">{rel.title}</h3>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </StudioPage>
  )
}
