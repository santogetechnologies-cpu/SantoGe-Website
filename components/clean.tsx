import type React from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { FaqItem } from "@/lib/faq-data"
import "@/app/clean.css"
import { Hero3D } from "./hero-3d"
import { sceneFor, type SceneName } from "./hero-3d-names"

/** Clean editorial building blocks for inner pages (server-safe, no client JS). */

type Action = { href: string; label: string; external?: boolean }

function Btn({ a, ghost = false }: { a: Action; ghost?: boolean }) {
  const cls = `cl-btn ${ghost ? "cl-btn--ghost" : ""}`
  if (a.external || a.href.startsWith("http") || a.href.startsWith("#")) {
    return (
      <a href={a.href} className={cls} {...(a.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {a.label}
        {!ghost && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
      </a>
    )
  }
  return (
    <Link href={a.href} className={cls}>
      {a.label}
      {!ghost && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
    </Link>
  )
}

export function CleanHero({
  crumbs,
  label,
  title,
  soft,
  lead,
  primary,
  secondary,
  facts,
  scene,
  seed,
  visual = true,
}: {
  crumbs?: Array<{ href?: string; label: string }>
  label: string
  title: string
  /** optional lighter tail of the headline */
  soft?: string
  lead?: React.ReactNode
  primary?: Action
  secondary?: Action
  facts?: Array<{ label: string; value: React.ReactNode }>
  /** which illustration to show beside the headline (defaults to one picked from the title) */
  scene?: SceneName
  /** varies the illustration per page, e.g. the slug */
  seed?: string
  visual?: boolean
}) {
  return (
    <section className={`cl-hero ${visual ? "cl-hero--stage" : ""}`}>
      <div className="cl-wrap">
        <div className="cl-hero-grid">
        <div className="cl-hero-copy">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="cl-crumbs">
            {crumbs.map((c, i) => (
              <span key={c.label} className="contents">
                {i > 0 && <span aria-hidden="true">/</span>}
                {c.href ? <Link href={c.href}>{c.label}</Link> : <span>{c.label}</span>}
              </span>
            ))}
          </nav>
        )}
        <span className="cl-label">{label}</span>
        <h1 className="cl-h1">
          {title}
          {soft && <span className="cl-soft"> {soft}</span>}
        </h1>
        {lead && <p className="cl-lead">{lead}</p>}
        {(primary || secondary) && (
          <div className="cl-actions">
            {primary && <Btn a={primary} />}
            {secondary && <Btn a={secondary} ghost />}
          </div>
        )}
        </div>
        {visual && (
          <div className="cl-hero-visual">
            <Hero3D scene={scene ?? sceneFor(title)} seed={seed ?? title} />
          </div>
        )}
        </div>
        {facts && facts.length > 0 && (
          <dl className="cl-facts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  )
}

export function CleanShowcase({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <section className="cl-show" aria-label={title}>
      <div className="cl-wrap">
        <div className="cl-show-caption">
          <span className="cl-label">{label}</span>
          <h2>{title}</h2>
        </div>
        <div className="cl-show-frame">{children}</div>
      </div>
    </section>
  )
}

export function CleanSection({
  id,
  label,
  title,
  intro,
  tone = "paper",
  wide = false,
  children,
}: {
  id?: string
  label: string
  title: React.ReactNode
  intro?: React.ReactNode
  tone?: "paper" | "white" | "ink"
  /** stack heading above content instead of side by side */
  wide?: boolean
  children: React.ReactNode
}) {
  const cls = `cl-sec ${tone === "white" ? "cl-sec--white" : tone === "ink" ? "cl-sec--ink" : ""}`
  return (
    <section id={id} className={`${cls} scroll-mt-24`}>
      <div className="cl-wrap">
        {wide ? (
          <>
            <div className="cl-head max-w-3xl mb-14">
              <span className="cl-label">{label}</span>
              <h2 className="cl-title">{title}</h2>
              {intro && <p className="cl-intro">{intro}</p>}
            </div>
            {children}
          </>
        ) : (
          <div className="cl-grid">
            <div className="cl-head">
              <span className="cl-label">{label}</span>
              <h2 className="cl-title">{title}</h2>
              {intro && <p className="cl-intro">{intro}</p>}
            </div>
            <div>{children}</div>
          </div>
        )}
      </div>
    </section>
  )
}

export function CleanList({
  items,
  numbered = true,
}: {
  items: Array<{ title?: React.ReactNode; text?: React.ReactNode } | string>
  numbered?: boolean
}) {
  return (
    <ol className="cl-list">
      {items.map((it, i) => {
        const item = typeof it === "string" ? { text: it } : it
        return (
          <li key={i}>
            <span className="cl-n">{numbered ? String(i + 1).padStart(2, "0") : "—"}</span>
            <div>
              {item.title && <h3>{item.title}</h3>}
              {item.text && (item.title ? <p>{item.text}</p> : <p className="cl-plain">{item.text}</p>)}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export function CleanCompare({
  beforeTitle,
  before,
  afterTitle,
  after,
}: {
  beforeTitle: string
  before: string[]
  afterTitle: string
  after: string[]
}) {
  return (
    <div className="cl-compare">
      <div className="is-before">
        <h3>{beforeTitle}</h3>
        <ul>
          {before.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </div>
      <div className="is-after">
        <h3>{afterTitle}</h3>
        <ul>
          {after.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function CleanTable({
  head,
  rows,
  numericCols = [],
  note,
}: {
  head: string[]
  rows: React.ReactNode[][]
  numericCols?: number[]
  note?: string
}) {
  return (
    <>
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
            {rows.map((r, i) => (
              <tr key={i}>
                {r.map((c, j) => (
                  <td key={j} className={numericCols.includes(j) ? "cl-num" : undefined}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <p className="cl-note">{note}</p>}
    </>
  )
}

export function CleanChips({ items }: { items: string[] }) {
  return (
    <div className="cl-chips">
      {items.map((t) => (
        <span key={t} className="cl-chip">
          {t}
        </span>
      ))}
    </div>
  )
}

export function CleanFaq({ items }: { items: FaqItem[] }) {
  return (
    <div className="cl-faq">
      {items.map((f, i) => (
        <details key={f.question} open={i === 0}>
          <summary>{f.question}</summary>
          <p>{f.answer}</p>
        </details>
      ))}
    </div>
  )
}

export function CleanLinks({ items }: { items: Array<{ href: string; label: string; meta?: string }> }) {
  return (
    <div className="cl-links">
      {items.map((l) => (
        <Link key={l.href} href={l.href}>
          <span>{l.label}</span>
          <span>{l.meta || "Read"} →</span>
        </Link>
      ))}
    </div>
  )
}

export function CleanCta({
  label,
  title,
  text,
  primary,
  secondary,
}: {
  label: string
  title: string
  text?: string
  primary: Action
  secondary?: Action
}) {
  return (
    <section className="cl-cta">
      <div className="cl-wrap">
        <span className="cl-label">{label}</span>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
        <div className="cl-actions">
          <Btn a={primary} />
          {secondary && <Btn a={secondary} ghost />}
        </div>
      </div>
    </section>
  )
}

/** Editorial index: hairline grid of linked entries, no boxes. */
export function CleanIndex({
  items,
  cols = 2,
}: {
  items: Array<{ href: string; title: string; text?: string; meta?: string }>
  cols?: 2 | 3
}) {
  return (
    <div className={`cl-index cl-index--${cols}`}>
      {items.map((it, i) => (
        <Link key={it.href} href={it.href} className="cl-index-item">
          <span className="cl-index-top">
            <span>{String(i + 1).padStart(2, "0")}</span>
            {it.meta && <span>{it.meta}</span>}
          </span>
          <span className="cl-index-title">{it.title}</span>
          {it.text && <span className="cl-index-text">{it.text}</span>}
          <span className="cl-index-go" aria-hidden="true">
            →
          </span>
        </Link>
      ))}
    </div>
  )
}

/** Plain prose block for longer copy. */
export function CleanProse({ children }: { children: React.ReactNode }) {
  return <div className="cl-prose">{children}</div>
}

/** Editorial animated SVG showcase stage (renders SVG via <img> so inline CSS keyframes animate smoothly). */
export function CleanSvgShowcase({
  label = "Architecture",
  title,
  src,
  alt,
  caption,
}: {
  label?: string
  title: string
  src: string
  alt: string
  caption?: string
}) {
  return (
    <section className="cl-show" aria-label={title}>
      <div className="cl-wrap">
        <div className="cl-show-caption">
          <span className="cl-label">{label}</span>
          <h2>{title}</h2>
        </div>
        <div
          className="relative mx-auto max-w-[920px] rounded-3xl bg-[#FAFAF7] p-6 sm:p-10 flex flex-col items-center gap-4"
          style={{ boxShadow: "inset 0 0 0 1px #e9e8e2, 0 24px 60px -36px rgba(17, 17, 17, 0.16)" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className="w-full max-w-[560px] h-auto block" loading="lazy" />
          {caption && <p className="text-xs sm:text-sm text-[#4a4a4a] text-center max-w-xl">{caption}</p>}
        </div>
      </div>
    </section>
  )
}
