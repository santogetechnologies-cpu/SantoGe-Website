"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, Users, Heart, Zap, Coffee, Star, Clock } from "lucide-react"

export default function CareersPage() {
  const pageRef = useRef<HTMLDivElement>(null)
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([])
  const formRef = useRef<HTMLFormElement>(null)

  const [showForm, setShowForm] = useState(false)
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

  const benefits = [
    {
      icon: <Users className="w-10 h-10 text-[#e01e1e]" />,
      title: "Collaborative Environment",
      description: "Work with talented professionals in a supportive team atmosphere.",
    },
    {
      icon: <Heart className="w-10 h-10 text-[#e01e1e]" />,
      title: "Health & Wellness",
      description: "Comprehensive health benefits and wellness programs for you and your family.",
    },
    {
      icon: <Zap className="w-10 h-10 text-[#e01e1e]" />,
      title: "Growth Opportunities",
      description: "Continuous learning with professional development budgets and mentorship.",
    },
    {
      icon: <Coffee className="w-10 h-10 text-[#e01e1e]" />,
      title: "Work-Life Balance",
      description: "Flexible working hours and remote work options to suit your lifestyle.",
    },
    {
      icon: <Star className="w-10 h-10 text-[#e01e1e]" />,
      title: "Competitive Compensation",
      description: "Above-market salaries with performance bonuses and equity options.",
    },
    {
      icon: <Clock className="w-10 h-10 text-[#e01e1e]" />,
      title: "Flexible Time Off",
      description: "Generous paid time off policy that encourages work-life balance.",
    },
  ]

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)

    // Get skills as array and join them
    const skills = Array.from(formData.getAll("skills")).join(", ")

    // Convert FormData to object
    const object = Object.fromEntries(formData)
    object.skills = skills // Override skills with joined string

    // Convert to JSON
    const json = JSON.stringify({
      access_key: "f8a5aa5a-9060-46de-bef6-cea11428b474",
      to_email: "santogetechnologies@gmail.com",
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
        alert("Application submitted successfully!")
        // Reset form before closing modal
        if (formRef.current) {
          formRef.current.reset()
        }
        setShowForm(false)
      } else {
        console.error("Web3Forms error:", result)
        alert("There was an error submitting your application. Please try again.")
      }
    } catch (error) {
      console.error("Network error:", error)
      alert("Network error. Please check your connection and try again.")
    } finally {
      setIsSubmitting(false)
    }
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
            Join Our <span className="gradient-text">Team</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto body-font">
            Be part of a team that's shaping the future of digital marketing and creating exceptional experiences for
            clients worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#openings"
              className="px-8 py-4 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-md hover:shadow-[0_8px_25px_rgba(224,30,30,0.4)] transition-all duration-300 text-sm uppercase tracking-wider flex items-center justify-center heading-font group"
            >
              View Open Positions
              <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <Link
              href="/contact"
              className="px-8 py-4 bg-white border-2 border-[#e01e1e] text-[#e01e1e] rounded-md hover:shadow-[0_8px_25px_rgba(224,30,30,0.2)] transition-all duration-300 text-sm uppercase tracking-wider flex items-center justify-center heading-font"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div
            ref={(el) => (sectionRefs.current[2] = el)}
            className="max-w-4xl mx-auto opacity-0 transform translate-y-10 transition-all duration-1000 ease-out"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center heading-font">
              Why Work With <span className="gradient-text">Us</span>
            </h2>
            <p className="text-lg text-gray-600 mb-12 text-center max-w-3xl mx-auto body-font">
              At SantoGe, we believe in creating an environment where talented individuals can thrive, grow, and make an
              impact.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
                >
                  <div className="mb-4 p-3 bg-gray-50 rounded-full w-fit">{benefit.icon}</div>
                  <h3 className="text-xl font-bold mb-2 heading-font">{benefit.title}</h3>
                  <p className="text-gray-600 body-font">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Current Openings Section */}
      <div id="openings" className="bg-gray-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div
            ref={(el) => (sectionRefs.current[3] = el)}
            className="max-w-4xl mx-auto opacity-0 transform translate-y-10 transition-all duration-1000 ease-out"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center heading-font">
              Current <span className="gradient-text">Openings</span>
            </h2>
            <p className="text-lg text-gray-600 mb-12 text-center max-w-3xl mx-auto body-font">
              Explore opportunities to join our team and make an impact.
            </p>

            <div className="space-y-8">
              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <p className="text-blue-800 body-font">
                  Currently, we don't have specific open positions. However, we're always looking for talented professionals! 
                  Submit your general application below, and we'll keep your information on file for future opportunities.
                </p>
                <button
                  onClick={() => setShowForm(true)}
                  className="px-6 py-3 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-md hover:shadow-[0_5px_15px_rgba(224,30,30,0.3)] transition-all duration-300 text-sm uppercase tracking-wider flex items-center justify-center heading-font whitespace-nowrap"
                >
                  Apply Now
                  <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </div>
            </div>

            {/* General Application Form Modal */}
            {showForm && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-bold heading-font">General Application</h2>
                      <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600 text-2xl">
                        ×
                      </button>
                    </div>

                    <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Interested Position *</label>
                        <input
                          type="text"
                          name="interested_position"
                          placeholder="e.g., Developer, Designer, Marketing"
                          required
                          className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                          <input
                            type="text"
                            name="name"
                            required
                            className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                          <input
                            type="email"
                            name="email"
                            required
                            className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
                          <input
                            type="tel"
                            name="phone"
                            required
                            className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Company *</label>
                          <input
                            type="text"
                            name="company"
                            required
                            placeholder="Current or Previous Company"
                            className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Education Level *</label>
                          <select
                            name="education_level"
                            required
                            className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent"
                          >
                            <option value="">Select Education Level</option>
                            <option value="High School">High School</option>
                            <option value="Bachelor's Degree">Bachelor's Degree</option>
                            <option value="Master's Degree">Master's Degree</option>
                            <option value="PhD">PhD</option>
                            <option value="Diploma">Diploma</option>
                            <option value="Self-Taught">Self-Taught</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Graduation/Passed Out Year *</label>
                          <select
                            name="graduation_year"
                            required
                            className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent"
                          >
                            <option value="">Select Year</option>
                            <option value="Pursuing">Pursuing</option>
                            {[2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015].map((year) => (
                              <option key={year} value={year}>
                                {year}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Years of Experience *</label>
                          <select
                            name="experience_level"
                            required
                            className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent"
                          >
                            <option value="">Select Experience Level</option>
                            <option value="Fresher (0-1 years)">Fresher (0-1 years)</option>
                            <option value="1-2 years">1-2 years</option>
                            <option value="2-5 years">2-5 years</option>
                            <option value="5-10 years">5-10 years</option>
                            <option value="10+ years">10+ years</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Employment Type *</label>
                          <select
                            name="employment_type"
                            required
                            className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent"
                          >
                            <option value="">Select Employment Type</option>
                            <option value="Full-Time">Full-Time</option>
                            <option value="Part-Time">Part-Time</option>
                            <option value="Contract">Contract</option>
                            <option value="Freelance">Freelance</option>
                            <option value="Internship">Internship</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Tell us about yourself and why you'd be a great fit *
                        </label>
                        <textarea
                          name="motivation"
                          required
                          rows={3}
                          className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent resize-vertical"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Previous Experience (if any)
                        </label>
                        <textarea
                          name="experience"
                          rows={2}
                          className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent resize-vertical"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Portfolio or GitHub (optional)
                        </label>
                        <input
                          type="url"
                          name="portfolio"
                          className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Skills *</label>
                        <input
                          type="text"
                          name="skills"
                          required
                          placeholder="e.g., React, Node.js, Python, UI/UX Design, Project Management"
                          className="w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent"
                        />
                        <p className="text-xs text-gray-500 mt-2">Separate multiple skills with commas</p>
                      </div>

                      <div>
                        <label className="flex items-start space-x-2 cursor-pointer">
                          <input
                            type="checkbox"
                            required
                            className="w-4 h-4 text-[#e01e1e] border-gray-300 rounded focus:ring-[#e01e1e] mt-1"
                          />
                          <span className="text-sm text-gray-700">I confirm the above information is accurate. *</span>
                        </label>
                      </div>

                      <div className="flex gap-4 pt-4">
                        <button
                          type="button"
                          onClick={() => setShowForm(false)}
                          className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-all duration-300 text-sm uppercase tracking-wider heading-font"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="flex-1 px-6 py-3 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-md hover:shadow-[0_5px_15px_rgba(224,30,30,0.3)] transition-all duration-300 text-sm uppercase tracking-wider heading-font disabled:opacity-50"
                        >
                          {isSubmitting ? "Submitting..." : "Submit Application"}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Application Process */}
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div
            ref={(el) => (sectionRefs.current[4] = el)}
            className="max-w-4xl mx-auto opacity-0 transform translate-y-10 transition-all duration-1000 ease-out"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center heading-font">
              Our Application <span className="gradient-text">Process</span>
            </h2>
            <p className="text-lg text-gray-600 mb-12 text-center max-w-3xl mx-auto body-font">
              We've designed a straightforward process to help us find the right talent.
            </p>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 transform md:-translate-x-1/2"></div>

              {/* Timeline items */}
              <div className="space-y-12">
                {[
                  {
                    number: "01",
                    title: "Application Review",
                    description:
                      "Our team carefully reviews your application and portfolio to assess your skills and experience.",
                  },
                  {
                    number: "02",
                    title: "Initial Interview",
                    description:
                      "A conversation to learn more about you, your background, and what you're looking for in your next role.",
                  },
                  {
                    number: "03",
                    title: "Skills Assessment",
                    description:
                      "Depending on the role, we may ask you to complete a practical task related to your expertise.",
                  },
                  {
                    number: "04",
                    title: "Team Interview",
                    description:
                      "Meet with potential team members to discuss collaboration, culture fit, and technical aspects.",
                  },
                  {
                    number: "05",
                    title: "Offer & Onboarding",
                    description: "We present our offer and, upon acceptance, begin a comprehensive onboarding process.",
                  },
                ].map((step, index) => (
                  <div key={index} className="relative flex flex-col md:flex-row items-center md:justify-center">
                    <div
                      className={`flex items-center justify-center z-10 mb-4 md:mb-0 ${index % 2 === 0 ? "md:order-1" : "md:order-3"}`}
                    >
                      <div className="w-8 h-8 rounded-full bg-[#e01e1e] text-white flex items-center justify-center font-bold text-sm">
                        {index + 1}
                      </div>
                    </div>

                    <div
                      className={`md:w-5/12 ${index % 2 === 0 ? "md:order-2 md:pr-8 md:text-right" : "md:order-2 md:pl-8"}`}
                    >
                      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                        <div className="text-sm text-[#e01e1e] font-bold mb-1 heading-font">STEP {step.number}</div>
                        <h3 className="text-xl font-bold mb-2 heading-font">{step.title}</h3>
                        <p className="text-gray-600 body-font">{step.description}</p>
                      </div>
                    </div>

                    <div className={`hidden md:block md:w-5/12 ${index % 2 === 0 ? "md:order-3" : "md:order-1"}`}></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-gray-50 to-white py-16">
        <div className="container mx-auto px-4">
          <div
            ref={(el) => (sectionRefs.current[5] = el)}
            className="max-w-4xl mx-auto bg-white p-10 md:p-16 rounded-2xl shadow-xl border border-gray-100 opacity-0 transform translate-y-10 transition-all duration-1000 ease-out"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 heading-font">
                  Ready to <span className="gradient-text">Join Us</span>?
                </h2>
                <p className="text-lg text-gray-600 mb-6 body-font">
                  Even if we don't have current openings, we're always interested in connecting with talented
                  professionals.
                </p>
              </div>

              <Link
                href="/contact"
                className="group relative overflow-hidden px-8 py-4 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-md hover:shadow-[0_8px_25px_rgba(224,30,30,0.4)] transition-all duration-300 text-lg font-medium tracking-wide flex items-center justify-center heading-font"
              >
                <span className="relative z-10 flex items-center">
                  Get in Touch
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
