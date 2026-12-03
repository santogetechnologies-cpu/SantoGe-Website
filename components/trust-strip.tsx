import { CheckCircle2, Clock, Code2, Globe2, Shield, Users } from "lucide-react"

export default function TrustStrip() {
  return (
    <section className="mb-14 space-y-4" aria-label="Engineering Assurance">
      <div className="sg-spec-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-black/10">
        <div className="p-5 space-y-1.5 group transition-colors hover:bg-white/60">
          <div className="flex items-center gap-2 text-[#e01e1e]">
            <Users className="w-4 h-4 sg-svg-float" />
            <span className="sg-mono">80+ Permanent Staff</span>
          </div>
          <p className="text-xs text-[#3a3a3a] leading-relaxed">
            In-house developers, AI/ML engineers, QA, UI/UX, PMs, BAs &amp; DevOps.
          </p>
        </div>

        <div className="p-5 space-y-1.5 group transition-colors hover:bg-white/60">
          <div className="flex items-center gap-2 text-[#e01e1e]">
            <Shield className="w-4 h-4 sg-svg-float" />
            <span className="sg-mono">UK-Registered Entity</span>
          </div>
          <p className="text-xs text-[#3a3a3a] leading-relaxed">
            Contract cleanly under UK governance with our India delivery hub.
          </p>
        </div>

        <div className="p-5 space-y-1.5 group transition-colors hover:bg-white/60">
          <div className="flex items-center gap-2 text-[#e01e1e]">
            <Code2 className="w-4 h-4 sg-svg-float" />
            <span className="sg-mono">100% IP Ownership</span>
          </div>
          <p className="text-xs text-[#3a3a3a] leading-relaxed">
            Mutual NDA signed upfront; you own every repository &amp; asset.
          </p>
        </div>

        <div className="p-5 space-y-1.5 group transition-colors hover:bg-white/60">
          <div className="flex items-center gap-2 text-[#e01e1e]">
            <Clock className="w-4 h-4 sg-svg-float" />
            <span className="sg-mono">Global Timezone Overlap</span>
          </div>
          <p className="text-xs text-[#3a3a3a] leading-relaxed">
            Daily live syncs across UK, CET Europe, US, Canada, UAE &amp; Australia.
          </p>
        </div>

        <div className="p-5 space-y-1.5 group transition-colors hover:bg-white/60">
          <div className="flex items-center gap-2 text-[#e01e1e]">
            <Globe2 className="w-4 h-4 sg-svg-float" />
            <span className="sg-mono">Bi-Weekly Staging</span>
          </div>
          <p className="text-xs text-[#3a3a3a] leading-relaxed">
            Automated Playwright QA, CI/CD deployments &amp; zero freelance outsourcing.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 text-xs text-[#4a4a4a]">
        {[
          "Mutual NDA Before Discovery",
          "Direct GitHub & Jira Access",
          "Dedicated PM & Solution Architect",
          "Fixed-Scope or Monthly Pod Flexibility",
        ].map((item) => (
          <span key={item} className="sg-tag text-[11px]">
            <CheckCircle2 className="w-3 h-3 text-[#e01e1e]" />
            {item}
          </span>
        ))}
      </div>
    </section>
  )
}
