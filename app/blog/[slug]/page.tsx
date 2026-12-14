import type React from "react"
import Link from "next/link"
import { StudioPage } from "@/components/studio-shell"
import MultiStepEnquiryForm from "@/components/multi-step-enquiry-form"
import { CleanCta, CleanHero, CleanLinks, CleanSection } from "@/components/clean"
import { blogPostsBySlug, buyerGuides } from "@/lib/blog-data"

function renderBlock(trimmed: string): React.ReactNode {
  if (trimmed.startsWith("|")) {
    const rows = trimmed
      .split("\n")
      .filter((r) => r.trim().startsWith("|"))
      .filter((r) => !/^\|\s*:?-{2,}/.test(r.trim()))
      .map((r) => r.split("|").filter((c) => c.trim()).map((c) => c.trim()))
    const [head, ...body] = rows
    return (
      <div className="cl-table-wrap">
        <table className="cl-table">
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h} scope="col">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {body.map((r, i) => (
              <tr key={i}>
                {r.map((c, j) => (
                  <td key={j}>{c}</td>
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
  if (isHeading) return <h2>{trimmed}</h2>

  if (/^\d+\./.test(trimmed)) {
    const [first, ...rest] = trimmed.split("\n")
    return (
      <div className="cl-article-step">
        <h3>{first}</h3>
        {rest.length > 0 && <p>{rest.join(" ")}</p>}
      </div>
    )
  }

  return <p className="whitespace-pre-line">{trimmed}</p>
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPostsBySlug[params.slug]

  if (!post) {
    return (
      <StudioPage watermark="404" clean>
        <CleanHero visual={false} label="Not found" title="Guide not found" primary={{ href: "/blog", label: "Back to guides" }} />
      </StudioPage>
    )
  }

  const paragraphs = post.content.split("\n\n").map((p) => p.trim()).filter(Boolean)
  const mid = Math.max(2, Math.floor(paragraphs.length / 2))
  const related = buyerGuides.filter((g) => g.slug !== post.slug).slice(0, 4)

  return (
    <StudioPage watermark="GUIDE" clean>
      <CleanHero scene="sheets" seed={params.slug}
        crumbs={[{ href: "/blog", label: "Buyer guides" }, { label: post.category }]}
        label={`${post.category} · ${post.readTime}`}
        title={post.title}
        lead={post.summary}
        facts={[
          { label: "Author", value: post.author },
          { label: "Updated", value: <time dateTime={post.date}>{post.date}</time> },
          { label: "Reading time", value: post.readTime },
        ]}
      />

      {post.image && (
        <section className="cl-show">
          <div className="cl-wrap">
            <div className="relative mx-auto max-w-[980px] aspect-[16/9] rounded-2xl bg-[#FAFAF7] flex items-center justify-center p-6" style={{ boxShadow: "inset 0 0 0 1px #e9e8e2" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={post.image} alt={post.title} className="w-full h-full object-contain" />
            </div>
          </div>
        </section>
      )}

      <article className="cl-article">
        <div className="cl-wrap">
          <div className="cl-article-body">
            {paragraphs.map((p, i) => (
              <div key={i}>
                {renderBlock(p)}
                {i === mid && (
                  <aside className="cl-article-aside">
                    <span className="cl-label">Need real numbers?</span>
                    <p>
                      Run the <Link href="/cost-estimator">cost estimator</Link> or <a href="#get-quote">ask for a fixed quote</a> under mutual NDA.
                    </p>
                  </aside>
                )}
              </div>
            ))}

            {post.sources && post.sources.length > 0 && (
              <div className="cl-article-sources">
                <span className="cl-label">Sources and further reading</span>
                <ul>
                  {post.sources.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href}>{s.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </article>

      <CleanSection label="Keep reading" title="More buyer guides" tone="white">
        <CleanLinks
          items={[
            ...related.map((r) => ({ href: `/blog/${r.slug}`, label: r.title, meta: r.category })),
            ...(post.relatedServiceHref ? [{ href: post.relatedServiceHref, label: "The related service", meta: "Service" }] : []),
          ]}
        />
      </CleanSection>

      <CleanCta
        label="Next step"
        title="Get a fixed quote within 48 hours."
        text="Tell us what you need. We reply with scope, timeline and price, under mutual NDA."
        primary={{ href: "#get-quote", label: "Start your brief" }}
        secondary={{ href: "/cost-estimator", label: "Estimate in 60 seconds" }}
      />

      <section id="get-quote" className="cl-form scroll-mt-24">
        <div className="cl-wrap">
          <div className="cl-form-inner">
            <MultiStepEnquiryForm sourceLabel={`guide_${post.slug}`} />
          </div>
        </div>
      </section>
    </StudioPage>
  )
}
