"use client"

import type React from "react"
import { useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Clock, Coffee, Heart, Star, Users, X, Zap } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"
import TrustStrip from "@/components/trust-strip"
import { AnnotatedBlueprintSvg } from "@/components/animated-visuals"

const benefits = [
  {
    icon: Users,
    title: "Collaborative Environment",
    description: "Work with talented professionals in a supportive team atmosphere.",
  },
  {
    icon: Heart,
    title: "Health & Wellness",
    description: "Comprehensive health benefits and wellness programs for you and your family.",
  },
  {
    icon: Zap,
    title: "Growth Opportunities",
    description: "Continuous learning with professional development budgets and mentorship.",
  },
  {
    icon: Coffee,
    title: "Work-Life Balance",
    description: "Flexible working hours and remote work options to suit your lifestyle.",
  },
  {
    icon: Star,
    title: "Competitive Compensation",
    description: "Above-market salaries with performance bonuses and equity options.",
  },
  {
    icon: Clock,
    title: "Flexible Time Off",
    description: "Generous paid time off policy that encourages work-life balance.",
  },
]

const processSteps = [
  {
    number: "01",
    title: "Application Review",
    description: "Our team carefully reviews your application and portfolio to assess your skills and experience.",
    tag: "DAY 01–02",
  },
  {
    number: "02",
    title: "Initial Interview",
    description: "A conversation to learn more about you, your background, and what you're looking for in your next role.",
    tag: "DAY 03–05",
  },
  {
    number: "03",
    title: "Skills Assessment",
    description: "Depending on the role, we may ask you to complete a practical task related to your expertise.",
    tag: "DAY 06–09",
  },
  {
    number: "04",
    title: "Team Interview",
    description: "Meet with potential team members to discuss collaboration, culture fit, and technical aspects.",
    tag: "DAY 10–12",
  },
  {
    number: "05",
    title: "Offer & Onboarding",
    description: "We present our offer and, upon acceptance, begin a comprehensive onboarding process.",
    tag: "WEEK 02+",
  },
]

export default function CareersPage() {
  const formRef = useRef<HTMLFormElement>(null)
  const [showForm, setShowForm] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ ok: boolean; text: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    const formData = new FormData(e.currentTarget)
    const skills = Array.from(formData.getAll("skills")).join(", ")
    const object = Object.fromEntries(formData) as Record<string, FormDataEntryValue | string>
    object.skills = skills

    const json = JSON.stringify({
      access_key: "f8a5aa5a-9060-46de-bef6-cea11428b474",
      subject: `[SantoGe Engineering Careers] ${object.interested_position || "Candidate"} — ${object.name || ""}`,
      to_email: "hello@santoge.com",
      ...object,
    })

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: json,
      })

      const result = await response.json()

      if (result.success) {
        setSubmitStatus({ ok: true, text: "Application received! Our Engineering Hiring Team in Thiruvananthapuram will review your profile." })
        formRef.current?.reset()
        setShowForm(false)
      } else {
        setSubmitStatus({ ok: false, text: "Unable to submit right now. Please email your CV directly to hello@santoge.com." })
      }
    } catch {
      setSubmitStatus({ ok: false, text: "Network issue detected. Please email your CV directly to hello@santoge.com." })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <StudioPage watermark="CAREERS">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-12">
        {/* Hero */}
        <StudioReveal>
          <div className="max-w-4xl space-y-6 mb-20">
            <StudioEyebrow>01 — India Delivery Centre Careers (80+ Staff)</StudioEyebrow>
            <h1 className="text-4xl sm:text-6xl font-semibold leading-[1.0] tracking-tight">
              Join our 80-person software, AI &amp; DevOps hub in Thiruvananthapuram.
            </h1>
            <p className="text-lg text-[#4a4a4a] leading-relaxed max-w-2xl">
              Build production software, AI systems, and ERPs for clients across the USA, UK, Australia, Canada, UAE,
              and Europe. Looking to{" "}
              <Link href="/hire-developers" className="text-[#e01e1e] font-semibold underline">
                hire dedicated SantoGe engineers for your company?
              </Link>
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a href="#openings" className="sg-pill-btn">
                Apply to Talent Pool
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link href="/hire-developers" className="sg-pill-btn-outline">
                Looking to Hire Engineers?
              </Link>
            </div>
          </div>
        </StudioReveal>

        <TrustStrip />

        <div className="mb-16">
          <AnnotatedBlueprintSvg
            eyebrow="80+ India Engineering Delivery Hub"
            title="Production Software, Private AI & Cloud Infrastructure Teams"
            layers={[
              "Next.js / React Frontend Pods",
              "Python / FastAPI & AI RAG",
              "Enterprise ERP & PostgreSQL",
              "Cloud DevOps & Playwright QA",
            ]}
            imageSrc="/images/blog-software-collaboration.svg"
          />
        </div>

        {/* Benefits */}
        <StudioReveal delay={80}>
          <div className="mb-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="space-y-3">
                <StudioEyebrow>02 — Culture</StudioEyebrow>
                <h2>Why Work With Us</h2>
              </div>
              <p className="text-sm sm:text-base text-[#4a4a4a] max-w-md">
                At SantoGe, we design an environment where thoughtful engineers, designers, and builders do their best
                work.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit, idx) => {
                const Icon = benefit.icon
                return (
                  <div key={idx} className="group sg-glass sg-glass-hover p-7 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="sg-mono">0{idx + 1}</span>
                      <div className="w-10 h-10 rounded-xl bg-[#e01e1e]/10 flex items-center justify-center group-hover:bg-[#e01e1e] transition-colors">
                        <Icon className="w-5 h-5 text-[#e01e1e] group-hover:text-white transition-colors" />
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold">{benefit.title}</h3>
                    <p className="text-sm text-[#4a4a4a] leading-relaxed">{benefit.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </StudioReveal>

        {/* Current Openings */}
        <StudioReveal delay={120}>
          <section id="openings" className="mb-24 scroll-mt-28 space-y-6">
            {submitStatus && (
              <div
                className={`p-5 rounded-2xl border flex items-center gap-3 text-sm font-medium ${
                  submitStatus.ok
                    ? "bg-[#FFF5F6] border-[#e01e1e]/30 text-[#111111]"
                    : "bg-white border-black/15 text-[#e01e1e]"
                }`}
              >
                <CheckCircle2 className="w-5 h-5 text-[#e01e1e] shrink-0" />
                <span>{submitStatus.text}</span>
              </div>
            )}

            <div className="sg-glass p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <StudioEyebrow>03 — Ongoing Engineering Hiring</StudioEyebrow>
                <h2>Join Our Thiruvananthapuram Delivery Centre</h2>
                <p className="text-sm sm:text-base text-[#4a4a4a] leading-relaxed">
                  Our 80+ permanent engineering hub continuously interviews senior Full-Stack Engineers (React, Next.js,
                  Node.js), Python AI/ML &amp; RAG developers, ERP specialists, Cloud DevOps engineers, and Playwright QA
                  leads serving US, UK, UAE, Australian &amp; European teams.
                </p>
              </div>
              <button type="button" onClick={() => setShowForm(true)} className="sg-pill-btn shrink-0">
                Apply to Engineering Team
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        </StudioReveal>

        {/* Application Process */}
        <StudioReveal delay={160}>
          <div className="mb-24">
            <div className="space-y-3 mb-10">
              <StudioEyebrow>04 — Method</StudioEyebrow>
              <h2>Our Application Process</h2>
            </div>

            <div className="grid gap-3">
              {processSteps.map((step) => (
                <div
                  key={step.number}
                  className="sg-step-row p-6 pl-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                >
                  <div className="md:col-span-4 flex items-center gap-4">
                    <span className="sg-mono text-[#e01e1e]">{step.number}</span>
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                  </div>
                  <p className="md:col-span-6 text-sm text-[#4a4a4a] leading-relaxed">{step.description}</p>
                  <div className="md:col-span-2 md:text-right">
                    <span className="sg-tag sg-tag-accent">{step.tag}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </StudioReveal>

        {/* CTA */}
        <StudioReveal delay={200}>
          <div className="sg-glass p-10 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <StudioEyebrow>05 — Connect</StudioEyebrow>
              <h2>Ready to join us?</h2>
              <p className="text-sm sm:text-base text-[#4a4a4a]">
                Even if a formal listing isn&apos;t live today, we&apos;re always glad to meet exceptional builders.
              </p>
            </div>
            <Link href="/contact" className="sg-pill-btn shrink-0">
              Get in Touch
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </StudioReveal>
      </div>

      {/* General Application Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#FAFAF7] rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-black/10 p-7 sm:p-10">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-black/10">
              <div>
                <span className="sg-mono block mb-1">Talent Pool</span>
                <h2 className="text-2xl font-semibold">General Application</h2>
              </div>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="w-10 h-10 rounded-full bg-black/5 hover:bg-[#e01e1e] hover:text-white flex items-center justify-center transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label className="sg-mono block">Interested Position *</label>
                <input
                  type="text"
                  name="interested_position"
                  placeholder="e.g., Senior Full-Stack Engineer, AI/ML Specialist, Cloud DevOps"
                  required
                  className="sg-input"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="sg-mono block">Full Name *</label>
                  <input type="text" name="name" required className="sg-input" />
                </div>
                <div className="space-y-1.5">
                  <label className="sg-mono block">Email *</label>
                  <input type="email" name="email" required className="sg-input" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="sg-mono block">Phone Number *</label>
                  <input type="tel" name="phone" required className="sg-input" />
                </div>
                <div className="space-y-1.5">
                  <label className="sg-mono block">Company *</label>
                  <input
                    type="text"
                    name="company"
                    required
                    placeholder="Current or Previous Company"
                    className="sg-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="sg-mono block">Primary Track *</label>
                  <select name="engineering_track" required className="sg-input">
                    <option value="">Select Engineering Track</option>
                    <option value="Full-Stack Software Engineering">Full-Stack Software Engineering</option>
                    <option value="AI / ML & RAG Engineering">AI / ML &amp; RAG Engineering</option>
                    <option value="Enterprise ERP & Backend Systems">Enterprise ERP &amp; Backend Systems</option>
                    <option value="Cloud, DevOps & Kubernetes">Cloud, DevOps &amp; Kubernetes</option>
                    <option value="Automated QA & Playwright">Automated QA &amp; Playwright</option>
                    <option value="Product UI/UX Design">Product UI/UX Design</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="sg-mono block">Degree / Credentials *</label>
                  <select name="academic_credentials" required className="sg-input">
                    <option value="">Select Highest Degree</option>
                    <option value="B.Tech / B.E. Computer Science">B.Tech / B.E. Computer Science</option>
                    <option value="M.Tech / MCA / Master's CS">M.Tech / MCA / Master&apos;s CS</option>
                    <option value="B.Sc / BCA / Engineering">B.Sc / BCA / Engineering</option>
                    <option value="Equivalent Production Track Record">Equivalent Production Track Record</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="sg-mono block">Years of Production Experience *</label>
                  <select name="experience_level" required className="sg-input">
                    <option value="">Select Experience Level</option>
                    <option value="2-4 years (Mid-Level)">2–4 years (Mid-Level)</option>
                    <option value="4-7 years (Senior Engineer)">4–7 years (Senior Engineer)</option>
                    <option value="7-10 years (Staff / Tech Lead)">7–10 years (Staff / Tech Lead)</option>
                    <option value="10+ years (Principal Architect)">10+ years (Principal Architect)</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="sg-mono block">Role Preference *</label>
                  <select name="employment_type" required className="sg-input">
                    <option value="">Select Role Type</option>
                    <option value="Full-Time Permanent (India Hub)">Full-Time Permanent (India Hub)</option>
                    <option value="Senior Tech Lead / Architect">Senior Tech Lead / Architect</option>
                    <option value="Dedicated Client Squad Role">Dedicated Client Squad Role</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="sg-mono block">Why you&apos;d be a great fit *</label>
                <textarea name="motivation" required rows={3} className="sg-input resize-vertical" />
              </div>

              <div className="space-y-1.5">
                <label className="sg-mono block">Previous Experience (if any)</label>
                <textarea name="experience" rows={2} className="sg-input resize-vertical" />
              </div>

              <div className="space-y-1.5">
                <label className="sg-mono block">Portfolio or GitHub (optional)</label>
                <input type="url" name="portfolio" className="sg-input" />
              </div>

              <div className="space-y-1.5">
                <label className="sg-mono block">Skills *</label>
                <input
                  type="text"
                  name="skills"
                  required
                  placeholder="e.g., React, Node.js, Python, UI/UX Design"
                  className="sg-input"
                />
              </div>

              <label className="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" required className="w-4 h-4 accent-[#e01e1e] mt-0.5" />
                <span className="text-sm text-[#4a4a4a]">I confirm the above information is accurate. *</span>
              </label>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="sg-pill-btn-outline flex-1 py-3.5"
                >
                  Cancel
                </button>
                <button type="submit" disabled={isSubmitting} className="sg-pill-btn flex-1 py-3.5 disabled:opacity-50">
                  {isSubmitting ? "Submitting..." : "Submit Application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </StudioPage>
  )
}
