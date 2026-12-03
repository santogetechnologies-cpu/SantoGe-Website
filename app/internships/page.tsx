"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { ArrowRight, Award, BookOpen, Briefcase, CheckCircle2, TrendingUp, Users, Zap } from "lucide-react"
import InternshipForm from "@/components/internship-form"
import { StudioEyebrow, StudioPage, StudioReveal } from "@/components/studio-shell"
import FaqSection from "@/components/faq-section"
import { internshipFaqs } from "@/lib/faq-data"

interface Course {
  id: string
  title: string
  description: string
  duration: string
  level: string
  technologies: string[]
  keyTopics: string[]
}

const certificationCourses: Course[] = [
  {
    id: "1",
    title: "Full Stack Development Program",
    description:
      "Master frontend and backend development with modern technologies to build complete web applications.",
    duration: "3 Months",
    level: "Beginner to Intermediate",
    technologies: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Python"],
    keyTopics: ["Frontend", "Backend", "APIs", "Responsive Design"],
  },
  {
    id: "2",
    title: "Data Analytics & Data Science Program",
    description:
      "Transform raw data into actionable insights with advanced analytics, visualization, and statistical modeling.",
    duration: "3 Months",
    level: "Intermediate",
    technologies: ["Excel", "SQL", "Python", "NumPy", "Pandas", "Power BI", "Tableau"],
    keyTopics: ["Data Analysis", "Visualization", "Dashboards", "Statistics"],
  },
  {
    id: "3",
    title: "Medical Coding Professional Program",
    description:
      "Become a certified medical coder with expertise in billing, coding standards, and healthcare documentation.",
    duration: "3 Months",
    level: "Beginner to Intermediate",
    technologies: ["ICD-10", "CPT", "HCPCS", "EHR Systems"],
    keyTopics: ["Medical Terminology", "Anatomy", "Billing", "Insurance", "EHR", "Documentation"],
  },
  {
    id: "4",
    title: "AI & Machine Learning Engineer Program",
    description:
      "Master artificial intelligence and machine learning from fundamentals to advanced implementations with real-world projects.",
    duration: "3 Months",
    level: "Intermediate",
    technologies: ["Python", "TensorFlow", "PyTorch", "NumPy", "Pandas", "OpenAI APIs"],
    keyTopics: ["Machine Learning", "Deep Learning", "NLP", "Generative AI"],
  },
  {
    id: "5",
    title: "Cloud Engineering & DevOps Program",
    description:
      "Build, deploy, and manage scalable cloud infrastructure with industry-leading platforms and DevOps practices.",
    duration: "3 Months",
    level: "Intermediate to Advanced",
    technologies: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "Terraform"],
    keyTopics: ["Cloud Architecture", "CI/CD", "IaC", "Security"],
  },
]

const benefits = [
  {
    icon: Award,
    title: "Industry-Relevant Curriculum",
    description: "Learn skills that are in high demand with curriculum designed by industry experts.",
  },
  {
    icon: Briefcase,
    title: "Guaranteed Internship Placement",
    description: "Complete your certification and secure a paid internship with top companies.",
  },
  {
    icon: Users,
    title: "Expert Guidance",
    description: "Learn directly from industry professionals with real-world experience.",
  },
  {
    icon: TrendingUp,
    title: "Direct Company Referrals",
    description: "Get direct referrals to leading companies looking for skilled professionals.",
  },
  {
    icon: Zap,
    title: "Real-World Projects",
    description: "Build hands-on projects that demonstrate your expertise to potential employers.",
  },
  {
    icon: BookOpen,
    title: "Career Guidance & Support",
    description: "Resume building, interview training, and ongoing career support throughout your journey.",
  },
]

export default function InternshipsPage() {
  const [showFloatingButton, setShowFloatingButton] = useState(false)

  const scrollToForm = () => {
    const formSection = document.getElementById("form")
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      const formSection = document.getElementById("form")
      if (formSection) {
        const rect = formSection.getBoundingClientRect()
        setShowFloatingButton(rect.top > window.innerHeight)
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <StudioPage watermark="ACADEMY">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-12">
        {/* Hero */}
        <StudioReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
            <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
              <span className="sg-tag sg-tag-accent">Certified Internship Programs</span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.0] tracking-tight">
                Launch your career with certified internships.
              </h1>
              <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed max-w-xl">
                Combine industry-recognized certification with guaranteed paid internship placements. Learn from
                practitioners, ship real projects, and accelerate your engineering career.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a href="#courses" className="sg-pill-btn">
                  Explore Programs
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a href="#form" className="sg-pill-btn-outline">
                  Apply Now
                </a>
              </div>

              <div className="sg-spec-grid grid grid-cols-3 divide-x divide-black/10 mt-6">
                <div className="p-5">
                  <span className="sg-mono block mb-1">Alumni</span>
                  <strong className="text-2xl font-semibold text-[#e01e1e]">500+</strong>
                </div>
                <div className="p-5">
                  <span className="sg-mono block mb-1">Success</span>
                  <strong className="text-2xl font-semibold text-[#e01e1e]">95%</strong>
                </div>
                <div className="p-5">
                  <span className="sg-mono block mb-1">Tracks</span>
                  <strong className="text-2xl font-semibold text-[#e01e1e]">05</strong>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="sg-glass p-3">
                <div className="relative h-80 sm:h-[460px] rounded-[20px] overflow-hidden">
                  <Image
                    src="/images/internship-student.jpg"
                    alt="Student Working on Certification Project"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </StudioReveal>

        {/* Benefits */}
        <StudioReveal delay={80}>
          <div className="mb-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="space-y-3">
                <StudioEyebrow>01 — Benefits</StudioEyebrow>
                <h2>Why Choose Our Programs</h2>
              </div>
              <p className="text-sm sm:text-base text-[#4a4a4a] max-w-md">
                Structured mentorship paired with real-world engineering projects and placement support.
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

        {/* Courses */}
        <StudioReveal delay={120}>
          <div id="courses" className="mb-24 scroll-mt-28">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="space-y-3">
                <StudioEyebrow>02 — Curriculum</StudioEyebrow>
                <h2>Certification Tracks</h2>
              </div>
              <p className="text-sm sm:text-base text-[#4a4a4a] max-w-md">
                Five focused 3-month tracks engineered around current production hiring requirements.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certificationCourses.map((course, idx) => (
                <div
                  key={course.id}
                  className="group sg-glass sg-glass-hover p-7 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="sg-mono">Track 0{idx + 1}</span>
                      <span className="sg-tag">{course.duration}</span>
                    </div>

                    <h3 className="text-xl font-semibold group-hover:text-[#e01e1e] transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-sm text-[#4a4a4a] leading-relaxed">{course.description}</p>

                    <div className="py-3 border-y border-black/5 flex items-center justify-between">
                      <span className="sg-mono">Level</span>
                      <span className="text-xs font-semibold text-[#111111]">{course.level}</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {course.technologies.map((tech) => (
                        <span key={tech} className="sg-tag sg-tag-accent">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="space-y-1.5 pt-1">
                      {course.keyTopics.map((topic) => (
                        <div key={topic} className="flex items-center gap-2 text-xs text-[#3a3a3a]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#e01e1e] shrink-0" />
                          <span>{topic}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <a href="#form" className="sg-pill-btn-outline w-full text-sm py-3">
                    Apply for Track
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </StudioReveal>

        {/* Form & Placement Support */}
        <StudioReveal delay={160}>
          <section id="form" className="scroll-mt-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-6">
                <StudioEyebrow>03 — Admissions</StudioEyebrow>
                <h2>Apply for your track.</h2>
                <p className="text-sm sm:text-base text-[#4a4a4a] leading-relaxed">
                  Submit your application below or schedule an introductory call with our program coordinators.
                </p>

                <div>
                  <a
                    href="https://calendly.com/santoge"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sg-pill-btn-outline"
                  >
                    Schedule a Meeting
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                <div className="sg-glass p-7 space-y-4">
                  <span className="sg-mono block">Placement Support</span>
                  <ul className="space-y-3">
                    {[
                      "Dedicated Placement Assistance",
                      "Resume Building & Interview Training",
                      "Internship Opportunities",
                      "Direct Company Referrals",
                      "Career Guidance & Support",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm text-[#3a3a3a]">
                        <CheckCircle2 className="w-4 h-4 text-[#e01e1e] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="sg-spec-grid grid grid-cols-3 divide-x divide-black/10">
                  <div className="p-4 text-center">
                    <strong className="text-xl font-semibold text-[#e01e1e] block">100%</strong>
                    <span className="sg-mono">Placement</span>
                  </div>
                  <div className="p-4 text-center">
                    <strong className="text-xl font-semibold text-[#e01e1e] block">₹5–15L</strong>
                    <span className="sg-mono">Package</span>
                  </div>
                  <div className="p-4 text-center">
                    <strong className="text-xl font-semibold text-[#e01e1e] block">24hrs</strong>
                    <span className="sg-mono">Response</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 sg-glass p-7 sm:p-10">
                <InternshipForm />
              </div>
            </div>
          </section>
        </StudioReveal>

        <div className="mt-20">
          <StudioReveal delay={180}>
            <FaqSection
              eyebrow="04 — Program FAQs"
              heading="Certification & Placement Questions"
              items={internshipFaqs}
            />
          </StudioReveal>
        </div>
      </div>

      {showFloatingButton && (
        <button
          type="button"
          onClick={scrollToForm}
          className="fixed bottom-20 right-5 z-40 sg-pill-btn py-3 px-4 text-xs shadow-xl"
        >
          Apply Now ↓
        </button>
      )}
    </StudioPage>
  )
}
