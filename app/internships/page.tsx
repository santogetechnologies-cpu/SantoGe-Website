'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Header from '@/components/header'
import Footer from '@/components/footer'
import InternshipForm from '@/components/internship-form'
import { CheckCircle2, Briefcase, Award, Users, Zap, TrendingUp, BookOpen } from 'lucide-react'

interface Course {
  id: string
  title: string
  description: string
  duration: string
  level: string
  technologies: string[]
  keyTopics: string[]
  projects: string[]
}

const certificationCourses: Course[] = [
  {
    id: 1,
    title: 'Full Stack Development Program',
    description: 'Master frontend and backend development with modern technologies to build complete web applications.',
    duration: '3 Months',
    level: 'Beginner to Intermediate',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Python'],
    keyTopics: ['Frontend', 'Backend', 'APIs', 'Responsive Design'],
    projects: ['Websites', 'Full Stack Apps'],
  },
  {
    id: 2,
    title: 'Data Analytics & Data Science Program',
    description: 'Transform raw data into actionable insights with advanced analytics, visualization, and statistical modeling.',
    duration: '3 Months',
    level: 'Intermediate',
    technologies: ['Excel', 'SQL', 'Python', 'NumPy', 'Pandas', 'Power BI', 'Tableau', 'MATLAB'],
    keyTopics: ['Data Analysis', 'Visualization', 'Dashboards', 'Statistics'],
    projects: ['Dashboards', 'Data Analysis Projects'],
  },
  {
    id: 3,
    title: 'Medical Coding Professional Program',
    description: 'Become a certified medical coder with expertise in billing, coding standards, and healthcare documentation.',
    duration: '3 Months',
    level: 'Beginner to Intermediate',
    technologies: ['ICD-10', 'CPT', 'HCPCS', 'EHR Systems'],
    keyTopics: ['Medical Terminology', 'Anatomy', 'Billing', 'Insurance', 'EHR', 'Documentation'],
    projects: ['Case Studies', 'Coding Practice'],
  },
  {
    id: 4,
    title: 'AI & Machine Learning Engineer Program',
    description: 'Master artificial intelligence and machine learning from fundamentals to advanced implementations with real-world projects.',
    duration: '3 Months',
    level: 'Intermediate',
    technologies: ['Python', 'TensorFlow', 'PyTorch', 'NumPy', 'Pandas', 'OpenAI APIs'],
    keyTopics: ['Machine Learning', 'Deep Learning', 'NLP', 'Generative AI'],
    projects: ['AI Models', 'NLP Apps'],
  },
  {
    id: 5,
    title: 'Cloud Engineering & DevOps Program',
    description: 'Build, deploy, and manage scalable cloud infrastructure with industry-leading platforms and DevOps practices.',
    duration: '3 Months',
    level: 'Intermediate to Advanced',
    technologies: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform'],
    keyTopics: ['Cloud Architecture', 'CI/CD', 'IaC', 'Security'],
    projects: ['Cloud Deployment', 'DevOps Pipelines'],
  },
]

const benefits = [
  {
    icon: Award,
    title: 'Industry-Relevant Curriculum',
    description: 'Learn skills that are in high demand with curriculum designed by industry experts.',
  },
  {
    icon: Briefcase,
    title: 'Guaranteed Internship Placement',
    description: 'Complete your certification and secure a paid internship with top companies.',
  },
  {
    icon: Users,
    title: 'Expert Guidance',
    description: 'Learn directly from industry professionals with real-world experience.',
  },
  {
    icon: TrendingUp,
    title: 'Direct Company Referrals',
    description: 'Get direct referrals to leading companies looking for skilled professionals.',
  },
  {
    icon: Zap,
    title: 'Real-World Projects',
    description: 'Build hands-on projects that demonstrate your expertise to potential employers.',
  },
  {
    icon: BookOpen,
    title: 'Career Guidance & Support',
    description: 'Resume building, interview training, and ongoing career support throughout your journey.',
  },
]

export default function InternshipsPage() {
  const [visibleBenefits, setVisibleBenefits] = useState<number[]>([])
  const [visibleCourses, setVisibleCourses] = useState<number[]>([])
  const [showFloatingButton, setShowFloatingButton] = useState(false)

  const scrollToForm = () => {
    const formSection = document.getElementById('form')
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px',
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = parseInt(entry.target.getAttribute('data-index') || '0')
          if (entry.target.classList.contains('benefit-card')) {
            setVisibleBenefits((prev) => [...new Set([...prev, index])])
          } else if (entry.target.classList.contains('course-card')) {
            setVisibleCourses((prev) => [...new Set([...prev, index])])
          }
        }
      })
    }, observerOptions)

    document.querySelectorAll('.benefit-card, .course-card').forEach((el) => {
      observer.observe(el)
    })

    // Handle floating button visibility
    const handleScroll = () => {
      const formSection = document.getElementById('form')
      if (formSection) {
        const rect = formSection.getBoundingClientRect()
        setShowFloatingButton(rect.top > window.innerHeight)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-32 bg-white">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 order-2 lg:order-1">
              <div className="inline-block">
                <span className="text-sm font-semibold text-[#e01e1e] bg-red-50 px-4 py-2 rounded-full">
                  ✓ Premium Certification Programs
                </span>
              </div>

              <h1 className="heading-font text-5xl lg:text-6xl font-bold leading-tight text-gray-900">
                Launch Your Career with{' '}
                <span className="gradient-text">Certified Internships</span>
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
                Combine industry-recognized certification with guaranteed paid internship placements. Learn from experts, build real projects, and accelerate your professional growth.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href="#courses"
                  className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-[#e01e1e] to-red-600 text-white font-semibold rounded-lg hover:from-red-700 hover:to-red-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Explore Programs
                </a>
                <a
                  href="#form"
                  className="inline-flex items-center justify-center px-8 py-3 bg-gray-100 text-gray-900 font-semibold rounded-lg hover:bg-gray-200 transition-all duration-300"
                >
                  Apply Now
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
                <div>
                  <p className="text-3xl font-bold text-[#e01e1e]">500+</p>
                  <p className="text-sm text-gray-600">Alumni Placed</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-[#e01e1e]">95%</p>
                  <p className="text-sm text-gray-600">Success Rate</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-[#e01e1e]">5</p>
                  <p className="text-sm text-gray-600">Programs</p>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative order-1 lg:order-2">
              <div className="relative h-96 md:h-full min-h-96 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/internship-student.jpg"
                  alt="Student Working at Outdoor Cafe"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-font text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose Our Programs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive learning combined with guaranteed internship placement and career support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              const isVisible = visibleBenefits.includes(index)
              return (
                <div
                  key={index}
                  data-index={index}
                  className={`benefit-card p-8 rounded-xl border border-gray-200 bg-white hover:border-[#e01e1e]/30 transition-all duration-500 transform ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
                  }`}
                >
                  <div className="mb-4">
                    <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center">
                      <Icon className="w-7 h-7 text-[#e01e1e]" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Certification Courses Section */}
      <section id="courses" className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-font text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Certification Courses
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from industry-leading programs designed to match today's market demands.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificationCourses.map((course, index) => {
              const isVisible = visibleCourses.includes(index)
              return (
                <div
                  key={course.id}
                  data-index={index}
                  className={`course-card group relative overflow-hidden rounded-xl border border-gray-200 bg-white hover:border-[#e01e1e]/50 hover:shadow-xl transition-all duration-500 transform ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
                  }`}
                >
                  {/* Gradient accent */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-red-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <div className="relative p-6 space-y-4">
                    {/* Header */}
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#e01e1e] transition-colors">
                        {course.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {course.description}
                    </p>

                    {/* Duration & Level */}
                    <div className="flex gap-4 text-sm text-gray-500 py-3 border-y border-gray-100">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">⏱</span>
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">📊</span>
                        <span className="text-xs">{course.level}</span>
                      </div>
                    </div>

                    {/* Technologies */}
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-gray-700">Technologies:</p>
                      <div className="flex flex-wrap gap-2">
                        {course.technologies.map((tech, idx) => (
                          <span key={idx} className="text-xs bg-red-50 text-[#e01e1e] px-2 py-1 rounded">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Key Topics */}
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-gray-700">Key Topics:</p>
                      <div className="space-y-1">
                        {course.keyTopics.map((topic, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#e01e1e] flex-shrink-0" />
                            <span className="text-sm text-gray-600">{topic}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA */}
                    <a
                      href="#form"
                      className="block w-full mt-6 text-center px-4 py-2 bg-gradient-to-r from-[#e01e1e]/10 to-red-600/10 text-[#e01e1e] font-semibold rounded-lg hover:from-[#e01e1e]/20 hover:to-red-600/20 transition-all duration-300"
                    >
                      Learn More
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section id="form" className="py-20 md:py-32 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="heading-font text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Apply for Your Dream Program
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              Currently, we don&apos;t have specific open positions. However, we&apos;re always looking for talented professionals! Submit your general application below, and we&apos;ll keep your information on file for future opportunities.
            </p>
            <a
              href="https://calendly.com/santoge"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-[#e01e1e] to-red-600 text-white font-semibold rounded-lg hover:from-red-700 hover:to-red-700 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Schedule a Meeting
            </a>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-200">
            <InternshipForm />
          </div>

          {/* Placement Support Section */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-red-50 to-orange-50 p-8 rounded-xl border border-red-100">
              <h3 className="heading-font text-2xl font-bold text-gray-900 mb-4">Our Placement Support</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#e01e1e] flex-shrink-0" />
                  <span className="text-gray-700">Dedicated Placement Assistance</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#e01e1e] flex-shrink-0" />
                  <span className="text-gray-700">Resume Building & Interview Training</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#e01e1e] flex-shrink-0" />
                  <span className="text-gray-700">Internship Opportunities</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#e01e1e] flex-shrink-0" />
                  <span className="text-gray-700">Direct Company Referrals</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#e01e1e] flex-shrink-0" />
                  <span className="text-gray-700">Career Guidance & Support</span>
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <div className="text-center p-6 bg-white rounded-xl border border-gray-200">
                <p className="text-4xl font-bold text-[#e01e1e] mb-2">100%</p>
                <p className="text-gray-600 font-semibold">Job Placement Rate</p>
              </div>
              <div className="text-center p-6 bg-white rounded-xl border border-gray-200">
                <p className="text-4xl font-bold text-[#e01e1e] mb-2">₹5-15L</p>
                <p className="text-gray-600 font-semibold">Average Salary Package</p>
              </div>
              <div className="text-center p-6 bg-white rounded-xl border border-gray-200">
                <p className="text-4xl font-bold text-[#e01e1e] mb-2">24hrs</p>
                <p className="text-gray-600 font-semibold">Response Time</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Apply Now Button */}
      {showFloatingButton && (
        <button
          onClick={scrollToForm}
          className="fixed bottom-8 right-8 px-6 py-3 bg-gradient-to-r from-[#e01e1e] to-red-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:from-red-700 hover:to-red-700 transition-all duration-300 z-40 animate-pulse"
        >
          Apply Now ↓
        </button>
      )}

      <Footer />
    </main>
  )
}
