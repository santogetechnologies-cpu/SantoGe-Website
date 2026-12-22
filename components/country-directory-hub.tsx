"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import type { CountryCode, CountryProgrammaticPage } from "@/lib/global-seo-data"
import { artSrc } from "@/lib/art-src"

export type DirectoryEntry = Pick<CountryProgrammaticPage, "slug" | "h1" | "badge" | "matrix" | "priceRangeLocal">

const FIRST = 24

/** Every page is linked in the HTML; rows past the first 24 are hidden until asked for. */
export default function CountryDirectoryHub({
  country,
  name,
  shortName,
  currencyCode,
  exampleCity,
  pages,
}: {
  country: CountryCode
  name: string
  shortName: string
  currencyCode: string
  exampleCity: string
  pages: DirectoryEntry[]
}) {
  const [matrix, setMatrix] = useState<"all" | DirectoryEntry["matrix"]>("all")
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return pages.filter(
      (p) => (matrix === "all" || p.matrix === matrix) && (!q || `${p.h1} ${p.badge} ${p.slug}`.toLowerCase().includes(q)),
    )
  }, [pages, matrix, query])

  const tabs = [
    { id: "all", label: "All" },
    { id: "compliance-industry", label: "Compliance and industry" },
    { id: "migration-rescue", label: "Migration and rescue" },
    { id: "cost-pricing", label: `${currencyCode} cost guides` },
    { id: "city-hub", label: `${shortName} cities` },
  ] as const

  return (
    <div className="cl-dir">
      <div className="cl-dir-head">
        <div>
          <span className="cl-label">
            {name} · {pages.length} services priced in {currencyCode}
          </span>
          <h2>Find the page for your project</h2>
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label={`Search ${name} pages`}
          placeholder={`Try ${exampleCity}, ERP or cost`}
          className="sg-input"
        />
      </div>

      <div className="cl-dir-tabs" role="group" aria-label="Filter by topic">
        {tabs.map((t) => (
          <button key={t.id} type="button" aria-pressed={matrix === t.id} onClick={() => setMatrix(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      <p className="cl-dir-count" aria-live="polite">
        {filtered.length === 0 ? "Nothing matches. Try a shorter search." : `${filtered.length} ${filtered.length === 1 ? "page" : "pages"}`}
      </p>

      <div className="cl-dir-grid">
        {filtered.map((p, i) => (
          <Link key={p.slug} href={`/${country}/${p.slug}`} prefetch={false} hidden={!open && i >= FIRST} className="cl-dir-item">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={artSrc(`/${country}/${p.slug}`)} alt="" width={960} height={600} loading="lazy" decoding="async" />
            <span className="cl-dir-meta">{p.badge}</span>
            <strong>{p.h1}</strong>
            <span className="cl-dir-price">{p.priceRangeLocal}</span>
          </Link>
        ))}
      </div>

      {!open && filtered.length > FIRST && (
        <button type="button" className="cl-btn cl-btn--ghost" onClick={() => setOpen(true)}>
          Show all {filtered.length}
        </button>
      )}
    </div>
  )
}
