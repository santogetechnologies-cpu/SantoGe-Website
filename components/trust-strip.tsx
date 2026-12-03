import { Award, CheckCircle2, Clock, Code2, ExternalLink, Shield, Users } from "lucide-react"

export default function TrustStrip() {
  return (
    <section className="mb-16 space-y-6" aria-label="Engineering Assurance and Verification">
      {/* Verified Operational Facts */}
      <div className="sg-spec-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-black/10">
        <div className="p-5 space-y-1.5">
          <div className="flex items-center gap-2 text-[#e01e1e]">
            <Users className="w-4 h-4" />
            <span className="sg-mono">80+ Specialists</span>
          </div>
          <p className="text-xs text-[#3a3a3a] leading-relaxed">
            In-house developers, AI/ML engineers, QA, UI/UX, PMs, BAs &amp; DevOps.
          </p>
        </div>

        <div className="p-5 space-y-1.5">
          <div className="flex items-center gap-2 text-[#e01e1e]">
            <Shield className="w-4 h-4" />
            <span className="sg-mono">UK-Registered</span>
          </div>
          <p className="text-xs text-[#3a3a3a] leading-relaxed">
            UK legal entity ([NEED: Co. No.]) with our delivery centre in India.
          </p>
        </div>

        <div className="p-5 space-y-1.5">
          <div className="flex items-center gap-2 text-[#e01e1e]">
            <Code2 className="w-4 h-4" />
            <span className="sg-mono">100% IP Ownership</span>
          </div>
          <p className="text-xs text-[#3a3a3a] leading-relaxed">
            Mutual NDA signed before discovery; you own every line of code.
          </p>
        </div>

        <div className="p-5 space-y-1.5">
          <div className="flex items-center gap-2 text-[#e01e1e]">
            <Clock className="w-4 h-4" />
            <span className="sg-mono">Timezone Overlap</span>
          </div>
          <p className="text-xs text-[#3a3a3a] leading-relaxed">
            Daily sprint syncs overlapping UK, USA (EST/PST), AU, CA, UAE &amp; EU.
          </p>
        </div>

        <div className="p-5 space-y-1.5">
          <div className="flex items-center gap-2 text-[#e01e1e]">
            <Award className="w-4 h-4" />
            <span className="sg-mono">Independent Proof</span>
          </div>
          <p className="text-xs text-[#3a3a3a] leading-relaxed">
            Clutch &amp; GoodFirms verified profiles: [NEED: Live Review Badge URLs].
          </p>
        </div>
      </div>

      {/* Named Tech Lead & Client Logos Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 sg-glass p-6 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#111111]/5 border border-black/10 flex items-center justify-center shrink-0 text-xs font-mono text-[#6b6b6b] text-center p-1">
            [NEED: Photo]
          </div>
          <div className="space-y-1 min-w-0">
            <span className="sg-mono text-[#e01e1e] block">Engineering Lead</span>
            <div className="font-semibold text-sm text-[#111111]">[NEED: Principal Tech Lead Name]</div>
            <p className="text-xs text-[#4a4a4a]">[NEED: Role, Years Experience &amp; Primary Stack]</p>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#111111]">
              <ExternalLink className="w-3 h-3 text-[#e01e1e]" /> [NEED: LinkedIn Profile URL]
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 sg-glass p-6 flex flex-col justify-center space-y-2.5">
          <span className="sg-mono">Trusted Delivery For International Teams</span>
          <div className="flex flex-wrap gap-2">
            {[
              "[NEED: Client Logo 1]",
              "[NEED: Client Logo 2]",
              "[NEED: Client Logo 3]",
              "[NEED: Client Logo 4]",
              "[NEED: Client Logo 5]",
            ].map((slot) => (
              <span key={slot} className="sg-tag text-xs">
                <CheckCircle2 className="w-3 h-3 text-[#e01e1e]" />
                {slot}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
