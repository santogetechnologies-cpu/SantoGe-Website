"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, Play, CheckCircle, Users, Zap, Shield, BarChart3 } from "lucide-react"

export default function RequestDemoPage() {
  const pageRef = useRef<HTMLDivElement>(null)
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([])

  const [isSubmitting, setIsSubmitting] = useState(false)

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

    // Get interests as array and join them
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
        interests: interests,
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

  const benefits = [
    {
      icon: <Users className="w-8 h-8 text-[#e01e1e]" />,
      title: "Personalized Experience",
      description: "Get a customized demo tailored to your specific business needs and industry.",
    },
    {
      icon: <Zap className="w-8 h-8 text-[#e01e1e]" />,
      title: "Live Interaction",
      description: "Ask questions in real-time and see how our solutions address your challenges.",
    },
    {
      icon: <Shield className="w-8 h-8 text-[#e01e1e]" />,
      title: "No Commitment",
      description: "Explore our capabilities with no pressure or obligation to purchase.",
    },
    {
      icon: <BarChart3 className="w-8 h-8 text-[#e01e1e]" />,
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

  return (
    <div ref={pageRef} className="min-h-screen pt-24 md:pt-32">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div
          ref={(el) => (sectionRefs.current[0] = el)}
          className="max-w-4xl mx-auto text-center opacity-0 transform translate-y-10 transition-all duration-1000 ease-out"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6 heading-font">
            See Our Solutions in <span className="gradient-text">Action</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto body-font">
            Experience firsthand how our digital marketing solutions can transform your business. Schedule a
            personalized demo tailored to your specific needs and industry.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#demo-form"
              className="px-8 py-4 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-md hover:shadow-[0_8px_25px_rgba(224,30,30,0.4)] transition-all duration-300 text-sm uppercase tracking-wider flex items-center justify-center heading-font group"
            >
              Request Demo Now
              <Play className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <Link
              href="/contact"
              className="px-8 py-4 bg-white border-2 border-[#e01e1e] text-[#e01e1e] rounded-md hover:shadow-[0_8px_25px_rgba(224,30,30,0.2)] transition-all duration-300 text-sm uppercase tracking-wider flex items-center justify-center heading-font"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div
            ref={(el) => (sectionRefs.current[1] = el)}
            className="max-w-6xl mx-auto opacity-0 transform translate-y-10 transition-all duration-1000 ease-out"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 heading-font">
                Why Request a <span className="gradient-text">Demo</span>?
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto body-font">
                Our personalized demos are designed to show you exactly how our solutions can address your unique
                business challenges and drive growth.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-md border border-gray-100 text-center hover:shadow-lg transition-all duration-300"
                >
                  <div className="mb-4 p-3 bg-gray-50 rounded-full w-fit mx-auto">{benefit.icon}</div>
                  <h3 className="text-lg font-bold mb-2 heading-font">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm body-font">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* What's Included Section */}
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div
            ref={(el) => (sectionRefs.current[2] = el)}
            className="max-w-4xl mx-auto opacity-0 transform translate-y-10 transition-all duration-1000 ease-out"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 heading-font">
                What's Included in Your <span className="gradient-text">Demo</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto body-font">
                Our comprehensive demo covers everything you need to understand how our solutions can benefit your
                business.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
                <h3 className="text-xl font-bold mb-6 heading-font">Demo Highlights</h3>
                <div className="space-y-4">
                  {demoFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700 body-font">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#e01e1e] to-[#ff6b8b] p-8 rounded-xl text-white">
                <h3 className="text-xl font-bold mb-6 heading-font">What Happens Next?</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-6 h-6 rounded-full bg-white bg-opacity-20 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                      <span className="text-xs font-bold">1</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Submit Request</h4>
                      <p className="text-sm opacity-90">Fill out the form with your details and requirements.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-6 h-6 rounded-full bg-white bg-opacity-20 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                      <span className="text-xs font-bold">2</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Schedule Call</h4>
                      <p className="text-sm opacity-90">We'll contact you within 24 hours to schedule your demo.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-6 h-6 rounded-full bg-white bg-opacity-20 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                      <span className="text-xs font-bold">3</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Live Demo</h4>
                      <p className="text-sm opacity-90">Experience our solutions tailored to your business needs.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Demo Request Form */}
      <div id="demo-form" className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div
            ref={(el) => (sectionRefs.current[3] = el)}
            className="max-w-4xl mx-auto opacity-0 transform translate-y-10 transition-all duration-1000 ease-out"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 heading-font">
                Request Your <span className="gradient-text">Demo</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto body-font">
                Tell us about your business and we'll customize the demo to show you the most relevant features and
                benefits.
              </p>
            </div>

            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-gray-100">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent transition-all duration-300"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Work Email *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent transition-all duration-300"
                      placeholder="your.email@company.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Company Name *</label>
                    <input
                      type="text"
                      name="company"
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent transition-all duration-300"
                      placeholder="Your company name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent transition-all duration-300"
                      placeholder="Your phone number"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Job Title *</label>
                    <input
                      type="text"
                      name="job_title"
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent transition-all duration-300"
                      placeholder="Your job title"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Company Size *</label>
                    <select
                      name="company_size"
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent transition-all duration-300"
                    >
                      <option value="">Select company size</option>
                      <option value="1-10 employees">1-10 employees</option>
                      <option value="11-50 employees">11-50 employees</option>
                      <option value="51-200 employees">51-200 employees</option>
                      <option value="201-1000 employees">201-1000 employees</option>
                      <option value="1000+ employees">1000+ employees</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Industry *</label>
                  <select
                    name="industry"
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent transition-all duration-300"
                  >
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

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Current Marketing Challenges *
                  </label>
                  <textarea
                    name="current_challenges"
                    required
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent transition-all duration-300 resize-vertical"
                    placeholder="Tell us about your current marketing challenges and what you're hoping to achieve..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Areas of Interest (Select all that apply)
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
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
                      <label key={interest} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          name="interests"
                          value={interest}
                          className="w-4 h-4 text-[#e01e1e] border-gray-300 rounded focus:ring-[#e01e1e]"
                        />
                        <span className="text-sm text-gray-700">{interest}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Demo Date</label>
                    <input
                      type="date"
                      name="preferred_demo_date"
                      className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Time</label>
                    <select
                      name="preferred_demo_time"
                      className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent transition-all duration-300"
                    >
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

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Additional Information (Optional)
                  </label>
                  <textarea
                    name="additional_info"
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent transition-all duration-300 resize-vertical"
                    placeholder="Any specific questions or requirements you'd like us to address during the demo?"
                  />
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative overflow-hidden px-8 py-4 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-md hover:shadow-[0_8px_25px_rgba(224,30,30,0.4)] transition-all duration-300 text-lg font-medium tracking-wide flex items-center justify-center mx-auto heading-font disabled:opacity-50"
                  >
                    <span className="relative z-10 flex items-center">
                      {isSubmitting ? "Submitting Request..." : "Request Demo"}
                      {!isSubmitting && (
                        <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                      )}
                    </span>
                    <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
                  </button>
                </div>

                <div className="text-center text-sm text-gray-500">
                  By submitting this form, you agree to our privacy policy and terms of service.
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-gray-50 to-white py-16">
        <div className="container mx-auto px-4">
          <div
            ref={(el) => (sectionRefs.current[4] = el)}
            className="max-w-4xl mx-auto bg-white p-10 md:p-16 rounded-2xl shadow-xl border border-gray-100 opacity-0 transform translate-y-10 transition-all duration-1000 ease-out"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 heading-font">
                  Ready to Get <span className="gradient-text">Started</span>?
                </h2>
                <p className="text-lg text-gray-600 mb-6 body-font">
                  Have questions before requesting a demo? Our team is here to help you understand how our solutions can
                  benefit your business.
                </p>
              </div>

              <Link
                href="/contact"
                className="group relative overflow-hidden px-8 py-4 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-md hover:shadow-[0_8px_25px_rgba(224,30,30,0.4)] transition-all duration-300 text-lg font-medium tracking-wide flex items-center justify-center heading-font"
              >
                <span className="relative z-10 flex items-center">
                  Contact Sales
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
