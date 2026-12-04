import { CheckCircle2 } from "lucide-react"

const ITEMS: Array<{ title: string; text: string }> = [
  { title: "80+ permanent staff", text: "In-house developers, AI/ML engineers, QA, UI/UX, PMs, BAs & DevOps." },
  { title: "Direct contract", text: "One written contract, no middlemen. Invoices in your currency, paid to our Indian business account." },
  { title: "100% IP ownership", text: "Mutual NDA upfront; you own every repository & asset." },
  { title: "Timezone overlap", text: "Daily live syncs across UK, Europe, US, Canada, UAE & Australia." },
  { title: "Bi-weekly releases", text: "Automated QA, CI/CD deployments & zero freelance outsourcing." },
]

export default function TrustStrip() {
  return (
    <section className="mb-14 space-y-4" aria-label="Engineering assurance">
      <div className="sg-trust">
        {ITEMS.map((it) => (
          <div key={it.title}>
            <div className="min-w-0">
              <strong>{it.title}</strong>
              <p>{it.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
        {[
          "Mutual NDA before discovery",
          "Direct GitHub & Jira access",
          "Dedicated PM & solution architect",
          "Fixed-scope or monthly pod",
        ].map((item) => (
          <span key={item} className="sg-tag">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#e01e1e]" />
            {item}
          </span>
        ))}
      </div>
    </section>
  )
}
