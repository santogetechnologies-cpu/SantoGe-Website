"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import type { FaqItem } from "@/lib/faq-data"
import { StudioEyebrow } from "@/components/studio-shell"

export default function FaqSection({
  eyebrow = "FAQ",
  heading = "Frequently Asked Questions",
  subtitle,
  items,
}: {
  eyebrow?: string
  heading?: string
  subtitle?: string
  items: FaqItem[]
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="mb-20" aria-labelledby="faq-heading">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div className="space-y-3">
          <StudioEyebrow>{eyebrow}</StudioEyebrow>
          <h2 id="faq-heading">{heading}</h2>
        </div>
        {subtitle && <p className="text-sm sm:text-base text-[#4a4a4a] max-w-md">{subtitle}</p>}
      </div>

      <div className="space-y-3">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx
          return (
            <div key={item.question} className="sg-glass overflow-hidden">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-black/[0.02] transition-colors"
              >
                <span className="font-semibold text-base sm:text-lg text-[#111111]">{item.question}</span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-[#e01e1e] transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-[#4a4a4a] leading-relaxed border-t border-black/5">
                  {item.answer}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
