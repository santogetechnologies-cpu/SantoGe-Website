"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Search } from "lucide-react"
import { COUNTRY_CONFIGS, type CountryCode, type CountryProgrammaticPage } from "@/lib/global-seo-data"

export default function CountryDirectoryHub({
  country,
  pages,
}: {
  country: CountryCode
  pages: CountryProgrammaticPage[]
}) {
  const cfg = COUNTRY_CONFIGS[country]
  const [matrixFilter, setMatrixFilter] = useState<"all" | CountryProgrammaticPage["matrix"]>("all")
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return pages.filter((p) => {
      if (matrixFilter !== "all" && p.matrix !== matrixFilter) return false
      if (!q) return true
      return (
        p.h1.toLowerCase().includes(q) ||
        p.badge.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q)
      )
    })
  }, [pages, matrixFilter, query])

  return (
    <section className="sg-glass p-6 sm:p-10 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2">
          <span className="sg-mono text-[#e01e1e]">
            {cfg.name} SEO Hub · {pages.length} Dedicated {cfg.currencyCode} Pages
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold">
            Browse Compliance Software, Migrations, Cost Guides &amp; {cfg.shortName} Regional Cities
          </h2>
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-[#4a4a4a] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Filter ${cfg.cities[0].name}, AI, ERP, Cost...`}
            className="sg-input pl-10 pr-4 py-2.5 text-sm"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: "all", label: `All (${pages.length})` },
          { id: "compliance-industry", label: "Compliance & Industry" },
          { id: "migration-rescue", label: "Migrations & Project Rescue" },
          { id: "cost-pricing", label: `${cfg.currencyCode} Cost Guides` },
          { id: "city-hub", label: `${cfg.shortName} Cities` },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setMatrixFilter(item.id as typeof matrixFilter)}
            className={`px-4 py-2 rounded-full text-xs font-mono transition-colors cursor-pointer ${
              matrixFilter === item.id ? "bg-[#111111] text-white" : "bg-black/5 hover:bg-black/10 text-[#111111]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[680px] overflow-y-auto pr-1">
        {filtered.map((p) => (
          <Link
            key={p.slug}
            href={`/${country}/${p.slug}`}
            className="p-4 rounded-2xl bg-white/90 border border-black/10 hover:border-[#e01e1e] hover:-translate-y-0.5 hover:shadow-md transition-all space-y-1.5"
          >
            <span className="block text-[10px] font-mono uppercase tracking-wider text-[#e01e1e]">{p.badge}</span>
            <strong className="block text-sm text-[#111111] leading-snug">{p.h1}</strong>
            <span className="block text-[11px] font-mono text-[#4a4a4a]">{p.priceRangeLocal}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
