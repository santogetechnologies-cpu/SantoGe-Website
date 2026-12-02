"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { ArrowRight, BarChart3, CheckCircle, Play, Shield, Users, Zap } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"

const benefits = [
  {
    icon: Users,
    title: "Personalized Experience",
    description: "Get a customized demo tailored to your specific business needs and industry.",
  },
  {
    icon: Zap,
    title: "Live Interaction",
    description: "Ask questions in real-time and see how our solutions address your challenges.",
  },
  {
    icon: Shield,
    title: "No Commitment",
    description: "Explore our capabilities with no pressure or obligation to purchase.",
  },
  {
    icon: BarChart3,
    title: "ROI Insights",
    description: "Understand the potential return on investment for your specific use case.",
  },
]

const demoFeatures = [
  "Complete platform walkthrough",
  "Custom use case scenarios",
  "Integration possibilities",
  "Pricing and package options",
  "Implementation timeline",
  "Support and training overview",
]

export default function RequestDemoPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const interests = Array.from(formData.getAll("interests")).join(", ")

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: "f8a5aa5a-9060-46de-bef6-cea11428b474",
        subject: `Demo Request from ${formData.get("name")} - ${formData.get("company")}`,
        name: formData.get("name"),
        email: formData.get("email"),
        company: formData.get("company"),
        phone: formData.get("phone"),
        job_title: formData.get("job_title"),
        company_size: formData.get("company_size"),
        industry: formData.get("industry"),
        current_challenges: formData.get("current_challenges"),
        interests,
        preferred_demo_date: formData.get("preferred_demo_date"),
        preferred_demo_time: formData.get("preferred_demo_time"),
        additional_info: formData.get("additional_info"),
        form_type: "demo_request",
      }),
    })

    const result = await response.json()

    if (result.success) {
      alert(
        "Demo request submitted successfully! We'll contact you within 24 hours to schedule your personalized demo.",
      )
      e.currentTarget.reset()
    } else {
      alert("There was an error submitting your demo request. Please try again.")
    }

    setIsSubmitting(false)
  }

  return (
    <StudioPage watermark="DEMO">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-12">
        {/* Hero */}
        <StudioReveal>
          <div className="max-w-4xl space-y-6 mb-16">
            <StudioEyebrow>01 — Live Walkthrough</StudioEyebrow>
            <h1 className="text-4xl sm:text-6xl font-semibold leading-[1.0] tracking-tight">
              See our systems in action.
            </h1>
            <p className="text-lg text-[#4a4a4a] leading-relaxed max-w-2xl">
              Experience firsthand how SantoGe software and AI automation fit your workflows. Schedule a tailored demo
              around your architecture and goals.
            </p>
            <div className="flex flex-wrap gap-4 pt-1">
              <a href="#demo-form" className="sg-pill-btn">
                Request Demo Now
                <Play className="w-4 h-4" />
              </a>
              <Link href="/contact" className="sg-pill-btn-outline">
                Contact Sales
              </Link>
            </div>
          </div>
        </StudioReveal>

        {/* Benefits */}
        <StudioReveal delay={60}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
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
        </StudioReveal>

        {/* Included + Steps */}
        <StudioReveal delay={100}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-20">
            <div className="lg:col-span-6 sg-glass p-8 sm:p-10 space-y-6">
              <StudioEyebrow>02 — Agenda</StudioEyebrow>
              <h2>What&apos;s Included</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {demoFeatures.map((feature) => (
                  <div key={feature} className="flex items-center gap-2.5 text-sm text-[#3a3a3a]">
                    <CheckCircle className="w-4 h-4 text-[#e01e1e] shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 rounded-3xl p-8 sm:p-10 bg-gradient-to-br from-[#e01e1e] to-[#ff5e7a] text-white space-y-6 shadow-xl">
              <span className="font-mono text-[10.5px] tracking-[0.08em] uppercase text-white/80 block">
                03 — What Happens Next
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold text-white">Three clear steps.</h3>
              <div className="space-y-4">
                {[
                  { n: "01", title: "Submit Request", desc: "Share your details, stack, and key objectives." },
                  { n: "02", title: "Schedule Call", desc: "We confirm a time within 24 hours." },
                  { n: "03", title: "Live Demo", desc: "Walk through tailored scenarios with our engineers." },
                ].map((item) => (
                  <div key={item.n} className="flex items-start gap-4 bg-white/10 rounded-2xl p-4">
                    <span className="font-mono text-xs font-semibold text-white/90 pt-0.5">{item.n}</span>
                    <div>
                      <h4 className="font-semibold text-white text-base">{item.title}</h4>
                      <p className="text-sm text-white/85">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </StudioReveal>

        {/* Demo Form */}
        <StudioReveal delay={140}>
          <section id="demo-form" className="scroll-mt-28">
            <div className="max-w-4xl mx-auto">
              <div className="space-y-3 mb-10 text-center">
                <StudioEyebrow>04 — Request</StudioEyebrow>
                <h2>Request Your Demo</h2>
                <p className="text-sm sm:text-base text-[#4a4a4a] max-w-2xl mx-auto">
                  Tell us about your team and we&apos;ll customize the walkthrough around your highest-leverage use
                  cases.
                </p>
              </div>

              <div className="sg-glass p-7 sm:p-12">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="sg-mono block">Full Name *</label>
                      <input type="text" name="name" required placeholder="Your full name" className="sg-input" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="sg-mono block">Work Email *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="your.email@company.com"
                        className="sg-input"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="sg-mono block">Company Name *</label>
                      <input type="text" name="company" required placeholder="Your company name" className="sg-input" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="sg-mono block">Phone Number</label>
                      <input type="tel" name="phone" placeholder="Your phone number" className="sg-input" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="sg-mono block">Job Title *</label>
                      <input type="text" name="job_title" required placeholder="Your job title" className="sg-input" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="sg-mono block">Company Size *</label>
                      <select name="company_size" required className="sg-input">
                        <option value="">Select company size</option>
                        <option value="1-10 employees">1-10 employees</option>
                        <option value="11-50 employees">11-50 employees</option>
                        <option value="51-200 employees">51-200 employees</option>
                        <option value="201-1000 employees">201-1000 employees</option>
                        <option value="1000+ employees">1000+ employees</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="sg-mono block">Industry *</label>
                    <select name="industry" required className="sg-input">
                      <option value="">Select your industry</option>
                      <option value="Technology">Technology</option>
                      <option value="Healthcare">Healthcare</option>
                      <option value="Finance">Finance</option>
                      <option value="E-commerce">E-commerce</option>
                      <option value="Education">Education</option>
                      <option value="Manufacturing">Manufacturing</option>
                      <option value="Real Estate">Real Estate</option>
                      <option value="Professional Services">Professional Services</option>
                      <option value="Non-profit">Non-profit</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="sg-mono block">Current Challenges *</label>
                    <textarea
                      name="current_challenges"
                      required
                      rows={4}
                      placeholder="Tell us about your current workflows, challenges, and what you're hoping to achieve..."
                      className="sg-input resize-vertical"
                    />
                  </div>

                  <div className="space-y-2.5">
                    <label className="sg-mono block">Areas of Interest</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        "SEO & Content Marketing",
                        "Social Media Marketing",
                        "PPC & Paid Advertising",
                        "Email Marketing",
                        "Marketing Automation",
                        "Analytics & Reporting",
                        "Web Design & Development",
                        "Brand Strategy",
                      ].map((interest) => (
                        <label
                          key={interest}
                          className="flex items-center gap-2.5 p-3 rounded-xl bg-black/[0.03] cursor-pointer hover:bg-[#e01e1e]/[0.05] transition-colors"
                        >
                          <input
                            type="checkbox"
                            name="interests"
                            value={interest}
                            className="w-4 h-4 accent-[#e01e1e] rounded"
                          />
                          <span className="text-sm text-[#3a3a3a]">{interest}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="sg-mono block">Preferred Demo Date</label>
                      <input type="date" name="preferred_demo_date" className="sg-input" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="sg-mono block">Preferred Time</label>
                      <select name="preferred_demo_time" className="sg-input">
                        <option value="">Select preferred time</option>
                        <option value="9:00 AM - 10:00 AM">9:00 AM - 10:00 AM</option>
                        <option value="10:00 AM - 11:00 AM">10:00 AM - 11:00 AM</option>
                        <option value="11:00 AM - 12:00 PM">11:00 AM - 12:00 PM</option>
                        <option value="1:00 PM - 2:00 PM">1:00 PM - 2:00 PM</option>
                        <option value="2:00 PM - 3:00 PM">2:00 PM - 3:00 PM</option>
                        <option value="3:00 PM - 4:00 PM">3:00 PM - 4:00 PM</option>
                        <option value="4:00 PM - 5:00 PM">4:00 PM - 5:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="sg-mono block">Additional Information (Optional)</label>
                    <textarea
                      name="additional_info"
                      rows={3}
                      placeholder="Any specific questions or requirements you'd like us to cover?"
                      className="sg-input resize-vertical"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="sg-pill-btn w-full disabled:opacity-50"
                  >
                    {isSubmitting ? "Submitting Request..." : "Request Demo"}
                    {!isSubmitting && <ArrowRight className="w-4 h-4" />}
                  </button>

                  <p className="text-center text-xs text-[#6b6b6b]">
                    By submitting this form, you agree to our privacy policy and terms of service.
                  </p>
                </form>
              </div>
            </div>
          </section>
        </StudioReveal>
      </div>
    </StudioPage>
  )
}
