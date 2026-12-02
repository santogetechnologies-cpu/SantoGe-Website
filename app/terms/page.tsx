"use client"

import { useEffect, useRef } from "react"
import { Calendar, Shield, AlertCircle } from "lucide-react"

export default function TermsPage() {
  const pageRef = useRef<HTMLDivElement>(null)
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([])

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

  return (
    <div ref={pageRef} className="min-h-screen pt-24 md:pt-32">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div
          ref={(el) => (sectionRefs.current[0] = el)}
          className="max-w-4xl mx-auto text-center opacity-0 transform translate-y-10 transition-all duration-1000 ease-out"
        >
          <div className="flex items-center justify-center mb-6">
            <Shield className="w-12 h-12 text-[#e01e1e] mr-4" />
            <h1 className="text-4xl md:text-6xl font-bold heading-font">
              Terms of <span className="gradient-text">Service</span>
            </h1>
          </div>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto body-font">
            Please read these terms and conditions carefully before using our services.
          </p>
          <div className="flex items-center justify-center text-sm text-gray-500">
            <Calendar className="w-4 h-4 mr-2" />
            Last updated: January 2025
          </div>
        </div>
      </div>

      {/* Terms Content */}
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div
            ref={(el) => (sectionRefs.current[1] = el)}
            className="max-w-4xl mx-auto opacity-0 transform translate-y-10 transition-all duration-1000 ease-out"
          >
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-gray-100 space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4 heading-font text-[#e01e1e]">1. Acceptance of Terms</h2>
                <p className="text-gray-700 body-font leading-relaxed">
                  By accessing and using SantoGe Sites & Media services, you accept and agree to be bound by the terms
                  and provision of this agreement. If you do not agree to abide by the above, please do not use this
                  service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 heading-font text-[#e01e1e]">2. Services Description</h2>
                <p className="text-gray-700 body-font leading-relaxed mb-4">
                  SantoGe provides AI-powered digital marketing solutions, web development, custom software development,
                  and business automation services. Our services include but are not limited to:
                </p>
                <ul className="list-disc list-inside text-gray-700 body-font space-y-2 ml-4">
                  <li>AI-Powered Web Systems</li>
                  <li>Custom Software Development</li>
                  <li>MCP-Based AI Systems</li>
                  <li>Automated Marketing Engines</li>
                  <li>Business Process Automation</li>
                  <li>AI Insights and Analytics</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 heading-font text-[#e01e1e]">3. User Responsibilities</h2>
                <p className="text-gray-700 body-font leading-relaxed mb-4">As a user of our services, you agree to:</p>
                <ul className="list-disc list-inside text-gray-700 body-font space-y-2 ml-4">
                  <li>Provide accurate and complete information when requested</li>
                  <li>Maintain the confidentiality of your account credentials</li>
                  <li>Use our services in compliance with all applicable laws and regulations</li>
                  <li>Not engage in any activity that could harm or disrupt our services</li>
                  <li>Respect intellectual property rights</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 heading-font text-[#e01e1e]">4. Payment Terms</h2>
                <p className="text-gray-700 body-font leading-relaxed">
                  Payment terms are specified in individual service agreements. Generally, payments are due within 30
                  days of invoice date unless otherwise agreed. Late payments may incur additional charges. We reserve
                  the right to suspend services for non-payment.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 heading-font text-[#e01e1e]">5. Intellectual Property</h2>
                <p className="text-gray-700 body-font leading-relaxed">
                  All content, features, and functionality of our services are owned by SantoGe Sites & Media and are
                  protected by international copyright, trademark, and other intellectual property laws. Custom work
                  developed specifically for clients remains the property of the client upon full payment.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 heading-font text-[#e01e1e]">6. Limitation of Liability</h2>
                <p className="text-gray-700 body-font leading-relaxed">
                  SantoGe Sites & Media shall not be liable for any indirect, incidental, special, consequential, or
                  punitive damages, including without limitation, loss of profits, data, use, goodwill, or other
                  intangible losses, resulting from your use of our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 heading-font text-[#e01e1e]">7. Termination</h2>
                <p className="text-gray-700 body-font leading-relaxed">
                  Either party may terminate services with 30 days written notice. We reserve the right to terminate
                  services immediately for breach of these terms. Upon termination, all rights and obligations cease
                  except those that by their nature should survive.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 heading-font text-[#e01e1e]">8. Changes to Terms</h2>
                <p className="text-gray-700 body-font leading-relaxed">
                  We reserve the right to modify these terms at any time. Changes will be effective immediately upon
                  posting. Your continued use of our services after changes constitutes acceptance of the new terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 heading-font text-[#e01e1e]">9. Contact Information</h2>
                <p className="text-gray-700 body-font leading-relaxed">
                  If you have any questions about these Terms of Service, please contact us at:
                </p>
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <p className="text-gray-700 body-font">Email: hello@santoge.com</p>
                  <p className="text-gray-700 body-font">Phone: +91 7708807942</p>
                </div>
              </section>

              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
                <div className="flex">
                  <AlertCircle className="w-5 h-5 text-yellow-400 mr-3 mt-0.5" />
                  <p className="text-sm text-yellow-800 body-font">
                    These terms constitute the entire agreement between you and SantoGe Sites & Media regarding the use
                    of our services.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
