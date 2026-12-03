"use client"

import { useState } from "react"
import { CheckCircle2, Loader2 } from "lucide-react"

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
  { id: "1", title: "Full Stack Development Program" },
  { id: "2", title: "Data Analytics & Data Science Program" },
  { id: "3", title: "Medical Coding Professional Program" },
  { id: "4", title: "AI & Machine Learning Engineer Program" },
  { id: "5", title: "Cloud Engineering & DevOps Program" },
]

export default function InternshipForm() {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    course: "",
    experience: "",
    startDate: "",
    company: "",
    message: "",
  })

  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [errors, setErrors] = useState<Partial<FormData>>({})

  const validateForm = () => {
    const newErrors: Partial<FormData> = {}

    if (!formData.firstName.trim()) newErrors.firstName = "First name is required"
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required"
    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email"
    }
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required"
    if (!formData.course) newErrors.course = "Please select a course"
    if (!formData.experience) newErrors.experience = "Please select your experience level"
    if (!formData.startDate) newErrors.startDate = "Start date is required"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setLoading(true)
    setSubmitError(null)
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "f8a5aa5a-9060-46de-bef6-cea11428b474",
          subject: `Internship Application: ${formData.firstName} ${formData.lastName} — ${formData.course}`,
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone,
          course: formData.course,
          experience: formData.experience,
          start_date: formData.startDate,
          company: formData.company || "N/A",
          message: formData.message || "None provided",
          form_type: "internship_application",
        }),
      })
      const result = await response.json()
      if (!result.success) {
        throw new Error(result.message || "Submission failed")
      }

      setSubmitted(true)
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        course: "",
        experience: "",
        startDate: "",
        company: "",
        message: "",
      })
    } catch (error) {
      console.error("Form submission error:", error)
      setSubmitError("Could not send application right now. Please try WhatsApp (+91 7708807942) or email hello@santoge.com.")
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }))
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-14 px-4 text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-[#e01e1e]/10 flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8 text-[#e01e1e]" />
        </div>
        <h3 className="text-2xl font-semibold text-[#111111]">Application received.</h3>
        <p className="text-[#4a4a4a] text-base max-w-md">
          We&apos;ve received your application. Our admissions team will review it and reach out within 24 hours.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {submitError && (
        <div className="p-3.5 rounded-xl bg-[#e01e1e]/10 border border-[#e01e1e]/30 text-sm text-[#b91c1c]">
          {submitError}
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="firstName" className="sg-mono block">
            First Name *
          </label>
          <input
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="John"
            className={`sg-input ${errors.firstName ? "border-[#e01e1e]" : ""}`}
          />
          {errors.firstName && <p className="text-[#e01e1e] text-xs">{errors.firstName}</p>}
        </div>
        <div className="space-y-1.5">
          <label htmlFor="lastName" className="sg-mono block">
            Last Name *
          </label>
          <input
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Doe"
            className={`sg-input ${errors.lastName ? "border-[#e01e1e]" : ""}`}
          />
          {errors.lastName && <p className="text-[#e01e1e] text-xs">{errors.lastName}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="email" className="sg-mono block">
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            className={`sg-input ${errors.email ? "border-[#e01e1e]" : ""}`}
          />
          {errors.email && <p className="text-[#e01e1e] text-xs">{errors.email}</p>}
        </div>
        <div className="space-y-1.5">
          <label htmlFor="phone" className="sg-mono block">
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className={`sg-input ${errors.phone ? "border-[#e01e1e]" : ""}`}
          />
          {errors.phone && <p className="text-[#e01e1e] text-xs">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="course" className="sg-mono block">
            Select Course *
          </label>
          <select
            id="course"
            name="course"
            value={formData.course}
            onChange={handleChange}
            className={`sg-input ${errors.course ? "border-[#e01e1e]" : ""}`}
          >
            <option value="">Choose a certification...</option>
            {certificationCourses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}
          </select>
          {errors.course && <p className="text-[#e01e1e] text-xs">{errors.course}</p>}
        </div>
        <div className="space-y-1.5">
          <label htmlFor="experience" className="sg-mono block">
            Experience Level *
          </label>
          <select
            id="experience"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            className={`sg-input ${errors.experience ? "border-[#e01e1e]" : ""}`}
          >
            <option value="">Select your level...</option>
            <option value="beginner">Beginner (0-1 years)</option>
            <option value="intermediate">Intermediate (1-3 years)</option>
            <option value="advanced">Advanced (3-5 years)</option>
            <option value="expert">Expert (5+ years)</option>
          </select>
          {errors.experience && <p className="text-[#e01e1e] text-xs">{errors.experience}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="startDate" className="sg-mono block">
            Preferred Start Date *
          </label>
          <input
            id="startDate"
            name="startDate"
            type="date"
            value={formData.startDate}
            onChange={handleChange}
            className={`sg-input ${errors.startDate ? "border-[#e01e1e]" : ""}`}
          />
          {errors.startDate && <p className="text-[#e01e1e] text-xs">{errors.startDate}</p>}
        </div>
        <div className="space-y-1.5">
          <label htmlFor="company" className="sg-mono block">
            Current Company (Optional)
          </label>
          <input
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Your organization"
            className="sg-input"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="message" className="sg-mono block">
          Tell Us About Your Goals (Optional)
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Share your career goals, specific interests, or any questions..."
          rows={4}
          className="sg-input resize-none"
        />
      </div>

      <label htmlFor="terms" className="flex items-start gap-3 p-4 rounded-2xl bg-black/[0.03] cursor-pointer">
        <input
          type="checkbox"
          id="terms"
          required
          className="w-4 h-4 mt-0.5 accent-[#e01e1e] rounded"
        />
        <span className="text-xs sm:text-sm text-[#4a4a4a]">
          I agree to the{" "}
          <a href="#" className="text-[#e01e1e] font-semibold hover:underline">
            terms and conditions
          </a>{" "}
          and{" "}
          <a href="#" className="text-[#e01e1e] font-semibold hover:underline">
            privacy policy
          </a>
          .
        </span>
      </label>

      <button type="submit" disabled={loading} className="sg-pill-btn w-full disabled:opacity-60">
        {loading ? (
          <span className="inline-flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            Processing...
          </span>
        ) : (
          "Submit Application"
        )}
      </button>

      <div className="flex items-center justify-center gap-6 pt-2 sg-mono">
        <span>100% Confidential</span>
        <span>No Spam</span>
        <span>Quick Response</span>
      </div>
    </form>
  )
}
