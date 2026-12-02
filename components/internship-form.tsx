'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { CheckCircle2, Loader2 } from 'lucide-react'

interface FormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  course: string
  experience: string
  startDate: string
  company?: string
  message: string
}

interface CourseOption {
  id: string
  title: string
}

const certificationCourses: CourseOption[] = [
  { id: '1', title: 'Full Stack Development Program' },
  { id: '2', title: 'Data Analytics & Data Science Program' },
  { id: '3', title: 'Medical Coding Professional Program' },
  { id: '4', title: 'AI & Machine Learning Engineer Program' },
  { id: '5', title: 'Cloud Engineering & DevOps Program' },
]

export default function InternshipForm() {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    course: '',
    experience: '',
    startDate: '',
    company: '',
    message: '',
  })

  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Partial<FormData>>({})

  const validateForm = () => {
    const newErrors: Partial<FormData> = {}

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required'
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    if (!formData.course) newErrors.course = 'Please select a course'
    if (!formData.experience) newErrors.experience = 'Please select your experience level'
    if (!formData.startDate) newErrors.startDate = 'Start date is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))
      setSubmitted(true)
      setTimeout(() => {
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          course: '',
          experience: '',
          startDate: '',
          company: '',
          message: '',
        })
        setSubmitted(false)
      }, 3000)
    } catch (error) {
      console.error('Form submission error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="text-center space-y-6">
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#e01e1e] to-red-600 rounded-full blur-xl opacity-30 animate-pulse"></div>
              <CheckCircle2 className="w-16 h-16 text-[#e01e1e] relative" />
            </div>
          </div>
          <div>
            <h3 className="heading-font text-3xl font-bold text-gray-900 mb-2">
              Perfect! You're all set
            </h3>
            <p className="text-gray-600 text-lg max-w-md mx-auto">
              We've received your application. Our team will review it and contact you within 24 hours.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-50/50 via-white to-orange-50/30 rounded-2xl -z-10"></div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="firstName" className="text-sm font-semibold text-gray-900">
              First Name
            </Label>
            <Input
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="John"
              className={`h-12 bg-white/80 backdrop-blur border-0 rounded-lg focus:ring-2 focus:ring-[#e01e1e]/30 focus:bg-white transition-all ${
                errors.firstName ? 'ring-2 ring-red-500' : ''
              }`}
            />
            {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName" className="text-sm font-semibold text-gray-900">
              Last Name
            </Label>
            <Input
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Doe"
              className={`h-12 bg-white/80 backdrop-blur border-0 rounded-lg focus:ring-2 focus:ring-[#e01e1e]/30 focus:bg-white transition-all ${
                errors.lastName ? 'ring-2 ring-red-500' : ''
              }`}
            />
            {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
          </div>
        </div>

        {/* Email and Phone Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-semibold text-gray-900">
              Email Address
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className={`h-12 bg-white/80 backdrop-blur border-0 rounded-lg focus:ring-2 focus:ring-[#e01e1e]/30 focus:bg-white transition-all ${
                errors.email ? 'ring-2 ring-red-500' : ''
              }`}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-sm font-semibold text-gray-900">
              Phone Number
            </Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 (555) 000-0000"
              className={`h-12 bg-white/80 backdrop-blur border-0 rounded-lg focus:ring-2 focus:ring-[#e01e1e]/30 focus:bg-white transition-all ${
                errors.phone ? 'ring-2 ring-red-500' : ''
              }`}
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>
        </div>

        {/* Course and Experience Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="course" className="text-sm font-semibold text-gray-900">
              Select Course
            </Label>
            <select
              id="course"
              name="course"
              value={formData.course}
              onChange={handleChange}
              className={`w-full h-12 bg-white/80 backdrop-blur border-0 rounded-lg focus:ring-2 focus:ring-[#e01e1e]/30 focus:bg-white transition-all px-4 text-gray-700 appearance-none ${
                errors.course ? 'ring-2 ring-red-500' : ''
              }`}
            >
              <option value="">Choose a certification...</option>
              {certificationCourses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>
            {errors.course && <p className="text-red-500 text-xs mt-1">{errors.course}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="experience" className="text-sm font-semibold text-gray-900">
              Experience Level
            </Label>
            <select
              id="experience"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              className={`w-full h-12 bg-white/80 backdrop-blur border-0 rounded-lg focus:ring-2 focus:ring-[#e01e1e]/30 focus:bg-white transition-all px-4 text-gray-700 appearance-none ${
                errors.experience ? 'ring-2 ring-red-500' : ''
              }`}
            >
              <option value="">Select your level...</option>
              <option value="beginner">Beginner (0-1 years)</option>
              <option value="intermediate">Intermediate (1-3 years)</option>
              <option value="advanced">Advanced (3-5 years)</option>
              <option value="expert">Expert (5+ years)</option>
            </select>
            {errors.experience && <p className="text-red-500 text-xs mt-1">{errors.experience}</p>}
          </div>
        </div>

        {/* Start Date and Company Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="startDate" className="text-sm font-semibold text-gray-900">
              Preferred Start Date
            </Label>
            <Input
              id="startDate"
              name="startDate"
              type="date"
              value={formData.startDate}
              onChange={handleChange}
              className={`h-12 bg-white/80 backdrop-blur border-0 rounded-lg focus:ring-2 focus:ring-[#e01e1e]/30 focus:bg-white transition-all ${
                errors.startDate ? 'ring-2 ring-red-500' : ''
              }`}
            />
            {errors.startDate && <p className="text-red-500 text-xs mt-1">{errors.startDate}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="company" className="text-sm font-semibold text-gray-900">
              Current Company (Optional)
            </Label>
            <Input
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Your company name"
              className="h-12 bg-white/80 backdrop-blur border-0 rounded-lg focus:ring-2 focus:ring-[#e01e1e]/30 focus:bg-white transition-all"
            />
          </div>
        </div>

        {/* Message */}
        <div className="space-y-2">
          <Label htmlFor="message" className="text-sm font-semibold text-gray-900">
            Tell Us About Your Goals (Optional)
          </Label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Share your career goals, specific interests, or any questions..."
            rows={4}
            className="w-full bg-white/80 backdrop-blur border-0 rounded-lg focus:ring-2 focus:ring-[#e01e1e]/30 focus:bg-white transition-all px-4 py-3 text-gray-700 resize-none"
          />
        </div>

        {/* Terms */}
        <div className="flex items-start gap-3 p-4 bg-gray-50/50 rounded-lg">
          <input
            type="checkbox"
            id="terms"
            required
            className="w-5 h-5 mt-0.5 accent-[#e01e1e] cursor-pointer rounded"
          />
          <label htmlFor="terms" className="text-sm text-gray-600 cursor-pointer">
            I agree to the{' '}
            <a href="#" className="text-[#e01e1e] font-semibold hover:underline">
              terms and conditions
            </a>{' '}
            and{' '}
            <a href="#" className="text-[#e01e1e] font-semibold hover:underline">
              privacy policy
            </a>
          </label>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={loading}
          className="w-full h-12 bg-gradient-to-r from-[#e01e1e] to-red-600 hover:from-red-700 hover:to-red-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-75"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <Loader2 className="w-5 h-5 animate-spin" />
              Processing...
            </span>
          ) : (
            'Submit Application'
          )}
        </Button>

        {/* Trust indicators */}
        <div className="flex items-center justify-center gap-6 pt-4 text-xs text-gray-500 border-t border-gray-200">
          <div className="flex items-center gap-1">
            <span className="text-lg">✓</span>
            <span>100% Confidential</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-lg">✓</span>
            <span>No Spam</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-lg">✓</span>
            <span>Quick Response</span>
          </div>
        </div>
      </form>
    </div>
  )
}
