import type React from "react"
import { CheckCircle2 } from "lucide-react"
import LiveInterface from "@/components/live-interface"
import type { InterfaceKind } from "@/lib/page-theme"

/**
 * "What we ship" section: copy on one side, a live software interface on the other.
 * Used on detail pages so buyers see the kind of product they get, not just a diagram.
 */
export default function ProductPreview({
  kind,
  eyebrow = "What we ship",
  title,
  intro,
  points,
  symbol = "$",
  region,
  reverse = false,
}: {
  kind: InterfaceKind
  eyebrow?: string
  title: React.ReactNode
  intro?: React.ReactNode
  points: string[]
  symbol?: string
  region?: string
  reverse?: boolean
}) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center my-16" aria-label={typeof title === "string" ? title : eyebrow}>
      <div className={`lg:col-span-5 space-y-5 ${reverse ? "lg:order-2" : ""}`}>
        <span className="sg-eyebrow">{eyebrow}</span>
        <h2 className="text-2xl sm:text-3xl font-semibold leading-tight">{title}</h2>
        {intro && <p className="text-sm sm:text-base text-[#4a4a4a] leading-relaxed">{intro}</p>}
        <ul className="space-y-2.5">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-2.5 text-sm text-[#2f2d38] leading-relaxed">
              <CheckCircle2 className="w-4 h-4 text-[#e01e1e] shrink-0 mt-0.5" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className={`lg:col-span-7 sg-pp-art ${reverse ? "lg:order-1" : ""}`}>
        <LiveInterface kind={kind} symbol={symbol} region={region} />
      </div>
    </section>
  )
}
