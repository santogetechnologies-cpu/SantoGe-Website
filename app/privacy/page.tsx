"use client"

import { useEffect, useRef } from "react"
import { Calendar, Shield, Lock, Eye, Database } from "lucide-react"

export default function PrivacyPage() {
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
            <Lock className="w-12 h-12 text-[#e01e1e] mr-4" />
            <h1 className="text-4xl md:text-6xl font-bold heading-font">
              Privacy <span className="gradient-text">Policy</span>
            </h1>
          </div>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto body-font">
            Your privacy is important to us. This policy explains how we collect, use, and protect your information.
          </p>
          <div className="flex items-center justify-center text-sm text-gray-500">
            <Calendar className="w-4 h-4 mr-2" />
            Last updated: January 2025
          </div>
        </div>
      </div>

      {/* Privacy Content */}
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div
            ref={(el) => (sectionRefs.current[1] = el)}
            className="max-w-4xl mx-auto opacity-0 transform translate-y-10 transition-all duration-1000 ease-out"
          >
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-gray-100 space-y-8">
              <section>
                <div className="flex items-center mb-4">
                  <Eye className="w-6 h-6 text-[#e01e1e] mr-3" />
                  <h2 className="text-2xl font-bold heading-font text-[#e01e1e]">1. Information We Collect</h2>
                </div>
                <p className="text-gray-700 body-font leading-relaxed mb-4">
                  We collect information you provide directly to us, such as when you:
                </p>
                <ul className="list-disc list-inside text-gray-700 body-font space-y-2 ml-4">
                  <li>Fill out contact forms or request demos</li>
                  <li>Subscribe to our newsletter or blog</li>
                  <li>Engage with our services</li>
                  <li>Communicate with us via email or phone</li>
                  <li>Use our AI-powered tools and platforms</li>
                </ul>
              </section>

              <section>
                <div className="flex items-center mb-4">
                  <Database className="w-6 h-6 text-[#e01e1e] mr-3" />
                  <h2 className="text-2xl font-bold heading-font text-[#e01e1e]">2. How We Use Your Information</h2>
                </div>
                <p className="text-gray-700 body-font leading-relaxed mb-4">We use the information we collect to:</p>
                <ul className="list-disc list-inside text-gray-700 body-font space-y-2 ml-4">
                  <li>Provide, maintain, and improve our services</li>
                  <li>Process transactions and send related information</li>
                  <li>Send technical notices and support messages</li>
                  <li>Respond to your comments and questions</li>
                  <li>Develop new products and services</li>
                  <li>Analyze usage patterns to enhance user experience</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 heading-font text-[#e01e1e]">3. Information Sharing</h2>
                <p className="text-gray-700 body-font leading-relaxed mb-4">
                  We do not sell, trade, or otherwise transfer your personal information to third parties except in the
                  following circumstances:
                </p>
                <ul className="list-disc list-inside text-gray-700 body-font space-y-2 ml-4">
                  <li>With your explicit consent</li>
                  <li>To comply with legal obligations</li>
                  <li>To protect our rights and safety</li>
                  <li>With trusted service providers who assist in our operations</li>
                  <li>In connection with a business transfer or acquisition</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 heading-font text-[#e01e1e]">4. Data Security</h2>
                <p className="text-gray-700 body-font leading-relaxed">
                  We implement appropriate technical and organizational security measures to protect your personal
                  information against unauthorized access, alteration, disclosure, or destruction. This includes
                  encryption, secure servers, and regular security assessments.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 heading-font text-[#e01e1e]">5. AI and Data Processing</h2>
                <p className="text-gray-700 body-font leading-relaxed mb-4">
                  Our AI-powered services may process your data to:
                </p>
                <ul className="list-disc list-inside text-gray-700 body-font space-y-2 ml-4">
                  <li>Provide personalized recommendations</li>
                  <li>Improve service functionality</li>
                  <li>Generate insights and analytics</li>
                  <li>Automate business processes</li>
                </ul>
                <p className="text-gray-700 body-font leading-relaxed mt-4">
                  All AI processing is conducted with appropriate safeguards to protect your privacy and data integrity.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 heading-font text-[#e01e1e]">6. Your Rights</h2>
                <p className="text-gray-700 body-font leading-relaxed mb-4">You have the right to:</p>
                <ul className="list-disc list-inside text-gray-700 body-font space-y-2 ml-4">
                  <li>Access your personal information</li>
                  <li>Correct inaccurate data</li>
                  <li>Request deletion of your data</li>
                  <li>Object to processing of your data</li>
                  <li>Data portability</li>
                  <li>Withdraw consent at any time</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 heading-font text-[#e01e1e]">7. Cookies and Tracking</h2>
                <p className="text-gray-700 body-font leading-relaxed">
                  We use cookies and similar tracking technologies to enhance your experience, analyze site usage, and
                  assist in our marketing efforts. You can control cookie settings through your browser preferences.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 heading-font text-[#e01e1e]">8. Data Retention</h2>
                <p className="text-gray-700 body-font leading-relaxed">
                  We retain your personal information only as long as necessary to fulfill the purposes outlined in this
                  policy, comply with legal obligations, resolve disputes, and enforce our agreements.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 heading-font text-[#e01e1e]">9. Contact Us</h2>
                <p className="text-gray-700 body-font leading-relaxed">
                  If you have any questions about this Privacy Policy or our data practices, please contact us:
                </p>
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <p className="text-gray-700 body-font">Email: privacy@santoge.com</p>
                  <p className="text-gray-700 body-font">Phone: +91 7708807942</p>
                </div>
              </section>

              <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
                <div className="flex">
                  <Shield className="w-5 h-5 text-blue-400 mr-3 mt-0.5" />
                  <p className="text-sm text-blue-800 body-font">
                    We are committed to protecting your privacy and will continue to update our practices to ensure the
                    highest level of data protection.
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
