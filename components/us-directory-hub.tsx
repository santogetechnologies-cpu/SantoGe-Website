"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Search } from "lucide-react"
import type { UsProgrammaticPage } from "@/lib/us-programmatic-data"

export default function UsDirectoryHub({ pages }: { pages: UsProgrammaticPage[] }) {
  const [tab, setTab] = useState<"all" | "industry-service" | "tech-hire" | "cities">("all")
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return pages.filter((p) => {
      if (tab === "industry-service" && p.category !== "industry-service") return false
      if (tab === "tech-hire" && p.category !== "tech-hire") return false
      if (tab === "cities" && p.category !== "city-hub" && p.category !== "city-focus") return false
      if (!q) return true
      return (
        p.h1.toLowerCase().includes(q) ||
        p.badge.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q)
      )
    })
  }, [pages, tab, query])

  return (
    <section className="sg-glass p-6 sm:p-10 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2">
          <span className="sg-mono text-[#e01e1e]">US Solution Directory · {pages.length} Dedicated Pages</span>
          <h2 className="text-2xl sm:text-3xl font-semibold">
            Explore Industry Solutions, Tech Stack Hiring &amp; Mid-Tier US City Hubs
          </h2>
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-[#4a4a4a] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter Austin, AI, Healthcare, .NET..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-black/15 bg-white text-sm"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: "all", label: `All US Pages (${pages.length})` },
          { id: "industry-service", label: "Industry × Service (80)" },
          { id: "tech-hire", label: "Tech Stack × Hire (40)" },
          { id: "cities", label: "Mid-Tier US Cities (70)" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id as typeof tab)}
            className={`px-4 py-2 rounded-full text-xs font-mono transition-colors cursor-pointer ${
              tab === item.id ? "bg-[#111111] text-white" : "bg-black/5 hover:bg-black/10 text-[#111111]"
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
            href={`/us/${p.slug}`}
            className="p-4 rounded-2xl bg-white/80 border border-black/10 hover:border-[#e01e1e] transition-colors space-y-1.5"
          >
            <span className="block text-[10px] font-mono uppercase tracking-wider text-[#e01e1e]">{p.badge}</span>
            <strong className="block text-sm text-[#111111] leading-snug">{p.h1}</strong>
            <span className="block text-[11px] font-mono text-[#4a4a4a]">{p.usdRange}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
