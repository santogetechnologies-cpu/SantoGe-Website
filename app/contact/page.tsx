"use client"

import type React from "react"
import { useState } from "react"
import { ArrowRight, Calendar, Clock, Mail, MapPin, Phone, X } from "lucide-react"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showMeetingForm, setShowMeetingForm] = useState(false)
  const [isMeetingSubmitting, setIsMeetingSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: "f8a5aa5a-9060-46de-bef6-cea11428b474",
        name: formData.get("name"),
        email: formData.get("email"),
        subject: formData.get("subject"),
        message: formData.get("message"),
      }),
    })

    const result = await response.json()

    if (result.success) {
      alert("Message sent successfully!")
      e.currentTarget.reset()
    } else {
      alert("There was an error sending your message. Please try again.")
    }

    setIsSubmitting(false)
  }

  const handleMeetingSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsMeetingSubmitting(true)

    const formData = new FormData(e.currentTarget)

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: "f8a5aa5a-9060-46de-bef6-cea11428b474",
        subject: `Meeting Request from ${formData.get("name")}`,
        name: formData.get("name"),
        email: formData.get("email"),
        company: formData.get("company"),
        phone: formData.get("phone"),
        preferred_date: formData.get("preferred_date"),
        preferred_time: formData.get("preferred_time"),
        meeting_type: formData.get("meeting_type"),
        agenda: formData.get("agenda"),
        form_type: "meeting_request",
      }),
    })

    const result = await response.json()

    if (result.success) {
      alert("Meeting request sent successfully! We'll get back to you soon.")
      setShowMeetingForm(false)
      e.currentTarget.reset()
    } else {
      alert("There was an error sending your meeting request. Please try again.")
    }

    setIsMeetingSubmitting(false)
  }

  return (
    <StudioPage watermark="CONTACT">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-12">
        {/* Hero */}
        <StudioReveal>
          <div className="max-w-4xl space-y-6 mb-16">
            <StudioEyebrow>01 — Contact</StudioEyebrow>
            <h1 className="text-4xl sm:text-6xl font-semibold leading-[1.0] tracking-tight">
              Your idea is the missing piece.
            </h1>
            <p className="text-lg text-[#4a4a4a] leading-relaxed max-w-2xl">
              Tell us what you&apos;re building. We&apos;ll come back within one working day with a plan, a team, and
              a clear timeline.
            </p>
            <div className="flex flex-wrap gap-4 pt-1">
              <button type="button" onClick={() => setShowMeetingForm(true)} className="sg-pill-btn">
                Schedule a Meeting
                <Calendar className="w-4 h-4" />
              </button>
              <a href="#contact-form" className="sg-pill-btn-outline">
                Send Message
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </StudioReveal>

        {/* Contact Spec Grid */}
        <StudioReveal delay={60}>
          <div className="sg-spec-grid grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/10 mb-20">
            <div className="p-8 space-y-3">
              <div className="flex items-center justify-between">
                <span className="sg-mono">Email Us</span>
                <Mail className="w-4 h-4 text-[#e01e1e]" />
              </div>
              <a href="mailto:hello@santoge.com" className="text-xl font-semibold block hover:text-[#e01e1e]">
                hello@santoge.com
              </a>
              <p className="text-sm text-[#4a4a4a]">We respond within 24 hours on working days.</p>
            </div>

            <div className="p-8 space-y-3">
              <div className="flex items-center justify-between">
                <span className="sg-mono">Call Us</span>
                <Phone className="w-4 h-4 text-[#e01e1e]" />
              </div>
              <a href="tel:+917708807942" className="text-xl font-semibold block hover:text-[#e01e1e]">
                +91 7708807942
              </a>
              <p className="text-sm text-[#4a4a4a]">Speak directly with our team during business hours.</p>
            </div>

            <div className="p-8 space-y-3">
              <div className="flex items-center justify-between">
                <span className="sg-mono">Visit Us</span>
                <MapPin className="w-4 h-4 text-[#e01e1e]" />
              </div>
              <address className="text-sm font-semibold not-italic leading-relaxed text-[#111111]">
                4th Floor, Capital Towers, Statue, Palayam, Thiruvananthapuram, Kerala 695001
              </address>
              <p className="text-sm text-[#4a4a4a]">In-person consultations by appointment.</p>
            </div>
          </div>
        </StudioReveal>

        {/* Form + Hours */}
        <StudioReveal delay={120}>
          <div id="contact-form" className="grid grid-cols-1 lg:grid-cols-12 gap-8 scroll-mt-28">
            <div className="lg:col-span-5 space-y-6">
              <StudioEyebrow>02 — Direct Brief</StudioEyebrow>
              <h2>Send us a message.</h2>
              <p className="text-sm sm:text-base text-[#4a4a4a] leading-relaxed">
                Have a question or want to scope a custom product? Fill out the brief and our engineering lead will
                follow up directly.
              </p>

              <div className="sg-glass p-7 space-y-5">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#e01e1e]" />
                  <span className="sg-mono">Business Hours</span>
                </div>
                <div className="sg-spec-grid grid grid-cols-1 divide-y divide-black/10">
                  <div className="p-4 flex items-center justify-between">
                    <div>
                      <strong className="text-sm font-semibold block">Weekdays</strong>
                      <span className="text-xs text-[#6b6b6b]">Eastern Standard Time</span>
                    </div>
                    <span className="text-sm font-semibold">9:00 AM – 6:00 PM</span>
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <div>
                      <strong className="text-sm font-semibold block">Weekends</strong>
                      <span className="text-xs text-[#6b6b6b]">Emergency support available</span>
                    </div>
                    <span className="sg-tag">Closed</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 sg-glass p-7 sm:p-10">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="sg-mono block">Name *</label>
                    <input type="text" name="name" required placeholder="Your full name" className="sg-input" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="sg-mono block">Email *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="your.email@example.com"
                      className="sg-input"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="sg-mono block">Subject *</label>
                  <input type="text" name="subject" required placeholder="What's this about?" className="sg-input" />
                </div>

                <div className="space-y-1.5">
                  <label className="sg-mono block">Message *</label>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    placeholder="Tell us about your project, goals, or any questions you have..."
                    className="sg-input resize-vertical"
                  />
                </div>

                <button type="submit" disabled={isSubmitting} className="sg-pill-btn disabled:opacity-50">
                  {isSubmitting ? "Sending..." : "Send Message"}
                  {!isSubmitting && <ArrowRight className="w-4 h-4" />}
                </button>
              </form>
            </div>
          </div>
        </StudioReveal>
      </div>

      {/* Meeting Modal */}
      {showMeetingForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#FAFAF7] rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-black/10 p-7 sm:p-10">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-black/10">
              <div>
                <span className="sg-mono block mb-1">Consultation</span>
                <h2 className="text-2xl font-semibold">Schedule a Meeting</h2>
              </div>
              <button
                type="button"
                onClick={() => setShowMeetingForm(false)}
                className="w-10 h-10 rounded-full bg-black/5 hover:bg-[#e01e1e] hover:text-white flex items-center justify-center transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleMeetingSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="sg-mono block">Name *</label>
                  <input type="text" name="name" required placeholder="Your full name" className="sg-input" />
                </div>
                <div className="space-y-1.5">
                  <label className="sg-mono block">Email *</label>
                  <input type="email" name="email" required placeholder="your.email@example.com" className="sg-input" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="sg-mono block">Company</label>
                  <input type="text" name="company" placeholder="Your company name" className="sg-input" />
                </div>
                <div className="space-y-1.5">
                  <label className="sg-mono block">Phone</label>
                  <input type="tel" name="phone" placeholder="Your phone number" className="sg-input" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="sg-mono block">Preferred Date *</label>
                  <input type="date" name="preferred_date" required className="sg-input" />
                </div>
                <div className="space-y-1.5">
                  <label className="sg-mono block">Preferred Time *</label>
                  <select name="preferred_time" required className="sg-input">
                    <option value="">Select time</option>
                    <option value="9:00 AM">9:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="1:00 PM">1:00 PM</option>
                    <option value="2:00 PM">2:00 PM</option>
                    <option value="3:00 PM">3:00 PM</option>
                    <option value="4:00 PM">4:00 PM</option>
                    <option value="5:00 PM">5:00 PM</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="sg-mono block">Meeting Type *</label>
                <select name="meeting_type" required className="sg-input">
                  <option value="">Select meeting type</option>
                  <option value="Video Call">Video Call (Zoom/Teams)</option>
                  <option value="Phone Call">Phone Call</option>
                  <option value="In-Person">In-Person Meeting</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="sg-mono block">Meeting Agenda *</label>
                <textarea
                  name="agenda"
                  required
                  rows={4}
                  placeholder="What would you like to discuss?"
                  className="sg-input resize-vertical"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowMeetingForm(false)}
                  className="sg-pill-btn-outline flex-1 py-3.5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isMeetingSubmitting}
                  className="sg-pill-btn flex-1 py-3.5 disabled:opacity-50"
                >
                  {isMeetingSubmitting ? "Scheduling..." : "Schedule Meeting"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </StudioPage>
  )
}
