"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { ArrowRight, Mail, Phone, MapPin, Clock, Calendar } from "lucide-react"

export default function ContactPage() {
  const pageRef = useRef<HTMLDivElement>(null)
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([])

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showMeetingForm, setShowMeetingForm] = useState(false)
  const [isMeetingSubmitting, setIsMeetingSubmitting] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in")
          }
        })
      },
      { threshold: 0.1 },
    )

    if (pageRef.current) observer.observe(pageRef.current)

    sectionRefs.current.forEach((section) => {
      if (section) observer.observe(section)
    })

    return () => {
      if (pageRef.current) observer.unobserve(pageRef.current)

      sectionRefs.current.forEach((section) => {
        if (section) observer.unobserve(section)
      })
    }
  }, [])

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
    <div ref={pageRef} className="min-h-screen pt-24 md:pt-32">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div
          ref={(el) => (sectionRefs.current[0] = el)}
          className="max-w-4xl mx-auto text-center opacity-0 transform translate-y-10 transition-all duration-1000 ease-out"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6 heading-font">
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto body-font">
            Ready to transform your digital presence? Let's discuss how we can help your business grow and succeed in
            the digital landscape.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setShowMeetingForm(true)}
              className="px-8 py-4 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-md hover:shadow-[0_8px_25px_rgba(224,30,30,0.4)] transition-all duration-300 text-sm uppercase tracking-wider flex items-center justify-center heading-font group"
            >
              Schedule a Meeting
              <Calendar className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <a
              href="#contact-form"
              className="px-8 py-4 bg-white border-2 border-[#e01e1e] text-[#e01e1e] rounded-md hover:shadow-[0_8px_25px_rgba(224,30,30,0.2)] transition-all duration-300 text-sm uppercase tracking-wider flex items-center justify-center heading-font"
            >
              Send Message
            </a>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div
            ref={(el) => (sectionRefs.current[1] = el)}
            className="max-w-6xl mx-auto opacity-0 transform translate-y-10 transition-all duration-1000 ease-out"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100 text-center">
                <div className="mb-4 p-4 bg-[#e01e1e] bg-opacity-10 rounded-full w-fit mx-auto">
                  <Mail className="w-8 h-8 text-[#e01e1e]" />
                </div>
                <h3 className="text-xl font-bold mb-2 heading-font">Email Us</h3>
                <p className="text-gray-600 mb-4 body-font">Send us an email and we'll respond within 24 hours.</p>
                <a href="mailto:hello@santoge.com" className="text-[#e01e1e] font-semibold hover:underline body-font">
                  hello@santoge.com
                </a>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100 text-center">
                <div className="mb-4 p-4 bg-[#e01e1e] bg-opacity-10 rounded-full w-fit mx-auto">
                  <Phone className="w-8 h-8 text-[#e01e1e]" />
                </div>
                <h3 className="text-xl font-bold mb-2 heading-font">Call Us</h3>
                <p className="text-gray-600 mb-4 body-font">Speak directly with our team during business hours.</p>
                <a href="tel:+917708807942" className="text-[#e01e1e] font-semibold hover:underline body-font">
                  +91 7708807942
                </a>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100 text-center">
                <div className="mb-4 p-4 bg-[#e01e1e] bg-opacity-10 rounded-full w-fit mx-auto">
                  <MapPin className="w-8 h-8 text-[#e01e1e]" />
                </div>
                <h3 className="text-xl font-bold mb-2 heading-font">Visit Us</h3>
                <p className="text-gray-600 mb-4 body-font">Come visit our office for an in-person consultation.</p>
                <address className="text-[#e01e1e] font-semibold not-italic body-font">
                  4th Floor, Capital Towers, Statue, Palayam, Thiruvananthapuram, Kerala 695001
                </address>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div id="contact-form" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div
            ref={(el) => (sectionRefs.current[2] = el)}
            className="max-w-4xl mx-auto opacity-0 transform translate-y-10 transition-all duration-1000 ease-out"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 heading-font">
                Send Us a <span className="gradient-text">Message</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto body-font">
                Have a question or want to discuss a project? Fill out the form below and we'll get back to you as soon
                as possible.
              </p>
            </div>

            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-gray-100">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent transition-all duration-300"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent transition-all duration-300"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent transition-all duration-300"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Message *</label>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent transition-all duration-300 resize-vertical"
                    placeholder="Tell us about your project, goals, or any questions you have..."
                  />
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative overflow-hidden px-8 py-4 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-md hover:shadow-[0_8px_25px_rgba(224,30,30,0.4)] transition-all duration-300 text-lg font-medium tracking-wide flex items-center justify-center mx-auto heading-font disabled:opacity-50"
                  >
                    <span className="relative z-10 flex items-center">
                      {isSubmitting ? "Sending..." : "Send Message"}
                      {!isSubmitting && (
                        <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                      )}
                    </span>
                    <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Business Hours */}
      <div className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div
            ref={(el) => (sectionRefs.current[3] = el)}
            className="max-w-4xl mx-auto text-center opacity-0 transform translate-y-10 transition-all duration-1000 ease-out"
          >
            <div className="mb-8">
              <Clock className="w-12 h-12 text-[#e01e1e] mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4 heading-font">
                Business <span className="gradient-text">Hours</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto body-font">
                We're here to help during these hours. For urgent matters outside business hours, please send us an
                email.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <h3 className="text-xl font-bold mb-4 heading-font">Weekdays</h3>
                <div className="space-y-2 body-font">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monday - Friday</span>
                    <span className="font-semibold">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="text-sm text-gray-500">Eastern Standard Time</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <h3 className="text-xl font-bold mb-4 heading-font">Weekends</h3>
                <div className="space-y-2 body-font">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Saturday - Sunday</span>
                    <span className="font-semibold">Closed</span>
                  </div>
                  <div className="text-sm text-gray-500">Emergency support available</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Meeting Request Modal */}
      {showMeetingForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold heading-font">Schedule a Meeting</h2>
                <button
                  onClick={() => setShowMeetingForm(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleMeetingSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Company</label>
                    <input
                      type="text"
                      name="company"
                      className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent"
                      placeholder="Your company name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent"
                      placeholder="Your phone number"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Date *</label>
                    <input
                      type="date"
                      name="preferred_date"
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Time *</label>
                    <select
                      name="preferred_time"
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent"
                    >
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

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Meeting Type *</label>
                  <select
                    name="meeting_type"
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent"
                  >
                    <option value="">Select meeting type</option>
                    <option value="Video Call">Video Call (Zoom/Teams)</option>
                    <option value="Phone Call">Phone Call</option>
                    <option value="In-Person">In-Person Meeting</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Meeting Agenda *</label>
                  <textarea
                    name="agenda"
                    required
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent resize-vertical"
                    placeholder="What would you like to discuss? Please provide details about your project or goals..."
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowMeetingForm(false)}
                    className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-all duration-300 text-sm uppercase tracking-wider heading-font"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isMeetingSubmitting}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-md hover:shadow-[0_5px_15px_rgba(224,30,30,0.3)] transition-all duration-300 text-sm uppercase tracking-wider heading-font disabled:opacity-50"
                  >
                    {isMeetingSubmitting ? "Scheduling..." : "Schedule Meeting"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
