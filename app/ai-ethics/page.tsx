"use client"

import { useEffect, useRef } from "react"
import { Calendar, Brain, Shield, Users, CheckCircle, AlertTriangle } from "lucide-react"

export default function AIEthicsPage() {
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
            <Brain className="w-12 h-12 text-[#e01e1e] mr-4" />
            <h1 className="text-4xl md:text-6xl font-bold heading-font">
              AI <span className="gradient-text">Ethics</span>
            </h1>
          </div>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto body-font">
            Our commitment to responsible AI development and deployment that benefits humanity while respecting
            individual rights and societal values.
          </p>
          <div className="flex items-center justify-center text-sm text-gray-500">
            <Calendar className="w-4 h-4 mr-2" />
            Last updated: January 2025
          </div>
        </div>
      </div>

      {/* Ethics Content */}
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div
            ref={(el) => (sectionRefs.current[1] = el)}
            className="max-w-4xl mx-auto opacity-0 transform translate-y-10 transition-all duration-1000 ease-out"
          >
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-gray-100 space-y-8">
              <section>
                <div className="flex items-center mb-4">
                  <Shield className="w-6 h-6 text-[#e01e1e] mr-3" />
                  <h2 className="text-2xl font-bold heading-font text-[#e01e1e]">Our AI Ethics Principles</h2>
                </div>
                <p className="text-gray-700 body-font leading-relaxed mb-6">
                  At SantoGe, we believe that artificial intelligence should be developed and deployed responsibly. Our
                  AI ethics framework is built on the following core principles:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 bg-neutral-50 rounded-lg border-l-4 border-neutral-400">
                    <div className="flex items-center mb-2">
                      <CheckCircle className="w-5 h-5 text-neutral-500 mr-2" />
                      <h3 className="font-semibold text-neutral-800">Transparency</h3>
                    </div>
                    <p className="text-sm text-neutral-700">Clear communication about AI capabilities and limitations</p>
                  </div>

                  <div className="p-4 bg-neutral-50 rounded-lg border-l-4 border-neutral-400">
                    <div className="flex items-center mb-2">
                      <CheckCircle className="w-5 h-5 text-neutral-500 mr-2" />
                      <h3 className="font-semibold text-neutral-800">Fairness</h3>
                    </div>
                    <p className="text-sm text-neutral-700">Ensuring AI systems are free from bias and discrimination</p>
                  </div>

                  <div className="p-4 bg-neutral-50 rounded-lg border-l-4 border-neutral-400">
                    <div className="flex items-center mb-2">
                      <CheckCircle className="w-5 h-5 text-neutral-500 mr-2" />
                      <h3 className="font-semibold text-neutral-800">Privacy</h3>
                    </div>
                    <p className="text-sm text-neutral-700">Protecting user data and maintaining confidentiality</p>
                  </div>

                  <div className="p-4 bg-neutral-50 rounded-lg border-l-4 border-neutral-400">
                    <div className="flex items-center mb-2">
                      <CheckCircle className="w-5 h-5 text-neutral-500 mr-2" />
                      <h3 className="font-semibold text-neutral-800">Accountability</h3>
                    </div>
                    <p className="text-sm text-neutral-700">
                      Taking responsibility for AI system outcomes and decisions
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <div className="flex items-center mb-4">
                  <Users className="w-6 h-6 text-[#e01e1e] mr-3" />
                  <h2 className="text-2xl font-bold heading-font text-[#e01e1e]">Human-Centered AI</h2>
                </div>
                <p className="text-gray-700 body-font leading-relaxed mb-4">
                  We design AI systems that augment human capabilities rather than replace them. Our approach ensures:
                </p>
                <ul className="list-disc list-inside text-gray-700 body-font space-y-2 ml-4">
                  <li>Human oversight and control over AI decision-making processes</li>
                  <li>Meaningful human involvement in critical decisions</li>
                  <li>AI systems that enhance human productivity and creativity</li>
                  <li>Respect for human autonomy and dignity</li>
                  <li>Consideration of diverse human perspectives and needs</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 heading-font text-[#e01e1e]">Bias Prevention and Mitigation</h2>
                <p className="text-gray-700 body-font leading-relaxed mb-4">
                  We actively work to identify and eliminate bias in our AI systems through:
                </p>
                <ul className="list-disc list-inside text-gray-700 body-font space-y-2 ml-4">
                  <li>Diverse and representative training datasets</li>
                  <li>Regular bias testing and auditing</li>
                  <li>Inclusive development teams with varied perspectives</li>
                  <li>Continuous monitoring of AI system outputs</li>
                  <li>Feedback mechanisms for bias reporting and correction</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 heading-font text-[#e01e1e]">Data Governance</h2>
                <p className="text-gray-700 body-font leading-relaxed mb-4">
                  Our data governance practices ensure responsible use of information:
                </p>
                <ul className="list-disc list-inside text-gray-700 body-font space-y-2 ml-4">
                  <li>Explicit consent for data collection and use</li>
                  <li>Data minimization - collecting only necessary information</li>
                  <li>Secure data storage and transmission</li>
                  <li>Regular data audits and cleanup</li>
                  <li>User rights to access, modify, and delete their data</li>
                  <li>Compliance with international data protection regulations</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 heading-font text-[#e01e1e]">AI Safety and Security</h2>
                <p className="text-gray-700 body-font leading-relaxed mb-4">
                  We prioritize the safety and security of our AI systems by:
                </p>
                <ul className="list-disc list-inside text-gray-700 body-font space-y-2 ml-4">
                  <li>Rigorous testing before deployment</li>
                  <li>Implementing fail-safe mechanisms</li>
                  <li>Regular security assessments and updates</li>
                  <li>Monitoring for adversarial attacks</li>
                  <li>Maintaining system reliability and robustness</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 heading-font text-[#e01e1e]">Continuous Improvement</h2>
                <p className="text-gray-700 body-font leading-relaxed">
                  Our commitment to AI ethics is ongoing. We continuously refine our practices through research,
                  stakeholder feedback, industry collaboration, and adherence to emerging ethical standards and
                  regulations.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 heading-font text-[#e01e1e]">Reporting and Feedback</h2>
                <p className="text-gray-700 body-font leading-relaxed">
                  We encourage feedback on our AI systems and ethical practices. If you have concerns or suggestions,
                  please contact us:
                </p>
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <p className="text-gray-700 body-font">Email: ethics@santoge.com</p>
                  <p className="text-gray-700 body-font">Phone: +91 7708807942</p>
                </div>
              </section>

              <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-lg">
                <div className="flex">
                  <AlertTriangle className="w-5 h-5 text-red-400 mr-3 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-red-800 mb-1">Our Commitment</h3>
                    <p className="text-sm text-red-700 body-font">
                      We are committed to developing AI that serves humanity's best interests while respecting
                      individual rights and promoting social good. This commitment guides every aspect of our AI
                      development and deployment.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
