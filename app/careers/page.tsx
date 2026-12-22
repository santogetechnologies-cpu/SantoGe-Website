"use client"

import type React from "react"
import { useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, X } from "lucide-react"
import { StudioPage } from "@/components/studio-shell"
import { CleanSvgShowcase } from "@/components/clean"
import { Hero3D } from "@/components/hero-3d"

const benefits = [
  {
    title: "Collaborative Environment",
    description: "Work with talented professionals in a supportive team atmosphere.",
  },
  {
    title: "Health & Wellness",
    description: "Comprehensive health benefits and wellness programs for you and your family.",
  },
  {
    title: "Growth Opportunities",
    description: "Continuous learning with professional development budgets and mentorship.",
  },
  {
    title: "Work-Life Balance",
    description: "Flexible working hours and remote work options to suit your lifestyle.",
  },
  {
    title: "Competitive Compensation",
    description: "Above-market salaries with performance bonuses.",
  },
  {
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
    <StudioPage watermark="CAREERS" clean>
      <section className="cl-hero cl-hero--stage">
        <div className="cl-wrap">
          <div className="cl-hero-grid">
          <div className="cl-hero-copy">
          <span className="cl-label">Careers</span>
          <h1 className="cl-h1">
            Build real software with a team of 80.<span className="cl-soft"> In Thiruvananthapuram.</span>
          </h1>
          <p className="cl-lead">
            Ship production software, AI systems and ERPs for clients in the USA, UK, Australia, Canada, the UAE and Europe.
          </p>
          <div className="cl-actions">
            <button type="button" onClick={() => setShowForm(true)} className="cl-btn">
              Apply to the team <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <Link href="/hire-developers" className="cl-btn cl-btn--ghost">
              Looking to hire engineers?
            </Link>
          </div>
          </div>
          <div className="cl-hero-visual">
            <Hero3D scene="sprout" seed="careers" />
          </div>
          </div>
        </div>
      </section>

      <CleanSvgShowcase label="The studio" title="Where the work happens" page="/careers" alt="Illustration of the SantoGe engineering team at work" />

      {submitStatus && (
        <div className="cl-wrap" style={{ marginTop: 48 }}>
          <p className="cl-statement" style={{ fontSize: 20, color: submitStatus.ok ? "#111" : "#e01e1e" }}>
            {submitStatus.text}
          </p>
        </div>
      )}

      <section className="cl-sec" style={{ marginTop: 96 }}>
        <div className="cl-wrap">
          <div className="cl-grid">
            <div className="cl-head">
              <span className="cl-label">Culture</span>
              <h2 className="cl-title">Why work with us</h2>
              <p className="cl-intro">An environment where thoughtful engineers, designers and builders do their best work.</p>
            </div>
            <ol className="cl-list">
              {benefits.map((b, i) => (
                <li key={b.title}>
                  <span className="cl-n">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{b.title}</h3>
                    <p>{b.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="openings" className="cl-sec cl-sec--white scroll-mt-28">
        <div className="cl-wrap">
          <div className="cl-grid">
            <div className="cl-head">
              <span className="cl-label">Always hiring</span>
              <h2 className="cl-title">Roles we interview for</h2>
              <p className="cl-intro">Even when no listing is live, we are glad to meet exceptional builders.</p>
            </div>
            <div>
              <ol className="cl-list">
                {[
                  "Senior full-stack engineers (React, Next.js, Node.js)",
                  "Python, AI/ML and RAG developers",
                  "ERP specialists",
                  "Cloud and DevOps engineers",
                  "QA automation leads (Playwright)",
                ].map((r, i) => (
                  <li key={r}>
                    <span className="cl-n">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <p className="cl-plain">{r}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="cl-actions">
                <button type="button" onClick={() => setShowForm(true)} className="cl-btn">
                  Apply now <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cl-sec">
        <div className="cl-wrap">
          <div className="cl-grid">
            <div className="cl-head">
              <span className="cl-label">Process</span>
              <h2 className="cl-title">How we hire</h2>
              <p className="cl-intro">From application to offer in about two weeks.</p>
            </div>
            <ol className="cl-list">
              {processSteps.map((step) => (
                <li key={step.number}>
                  <span className="cl-n">{step.number}</span>
                  <div>
                    <h3>
                      {step.title} <span style={{ color: "#a9a8a2", fontWeight: 400 }}>· {step.tag.toLowerCase().replace("day", "Day").replace("week", "Week")}</span>
                    </h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="cl-cta">
        <div className="cl-wrap">
          <span className="cl-label">Connect</span>
          <h2>Ready to join us?</h2>
          <p>Send a general application and we will be in touch when a role fits.</p>
          <div className="cl-actions">
            <button type="button" onClick={() => setShowForm(true)} className="cl-btn">
              Send an application <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <Link href="/contact" className="cl-btn cl-btn--ghost">
              Contact us
            </Link>
          </div>
        </div>
      </section>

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
