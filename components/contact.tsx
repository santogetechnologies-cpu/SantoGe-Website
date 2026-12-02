"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Send, Mail, Phone, MapPin } from "lucide-react"

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  })

  const sectionRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const infoRef = useRef<HTMLDivElement>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Form submission logic would go here
    alert("Form submitted! This is a demo.")
    setFormState({
      name: "",
      email: "",
      message: "",
    })
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-text")
          }
        })
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    if (formRef.current) observer.observe(formRef.current)
    if (infoRef.current) observer.observe(infoRef.current)

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current)
      if (formRef.current) observer.unobserve(formRef.current)
      if (infoRef.current) observer.unobserve(infoRef.current)
    }
  }, [])

  return (
    <div className="w-full bg-white">
      <div className="w-full px-4 py-20">
        <div ref={sectionRef} className="text-center max-w-3xl mx-auto mb-16 opacity-0">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 gradient-text heading-font">Contact Us</h2>
          <p className="text-lg text-gray-600 body-font">
            Ready to transform your digital presence? Get in touch with our team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 px-4">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 opacity-0"
          >
            <div className="mb-6">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2 heading-font">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formState.name}
                onChange={handleChange}
                required
                className="w-full bg-gray-50 border border-gray-200 rounded-md px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent transition-all duration-300 body-font"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2 heading-font">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formState.email}
                onChange={handleChange}
                required
                className="w-full bg-gray-50 border border-gray-200 rounded-md px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent transition-all duration-300 body-font"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2 heading-font">
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formState.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full bg-gray-50 border border-gray-200 rounded-md px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent transition-all duration-300 body-font"
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-md hover:shadow-[0_5px_15px_rgba(224,30,30,0.3)] transition-all duration-300 text-sm uppercase tracking-wider flex items-center justify-center heading-font"
            >
              Send Message <Send className="ml-2 w-4 h-4" />
            </button>
          </form>

          <div ref={infoRef} className="opacity-0">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 mb-8">
              <h3 className="text-xl font-bold mb-6 gradient-text heading-font">Get In Touch</h3>

              <div className="space-y-6">
                <div className="flex items-start">
                  <Mail className="w-5 h-5 text-[#e01e1e] mt-1 mr-4" />
                  <div>
                    <p className="font-medium heading-font">Email Us</p>
                    <p className="text-gray-600 body-font">info@santoge.com</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="w-5 h-5 text-[#e01e1e] mt-1 mr-4" />
                  <div>
                    <p className="font-medium heading-font">Call Us</p>
                    <p className="text-gray-600 body-font">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <MapPin className="w-5 h-5 text-[#e01e1e] mt-1 mr-4" />
                  <div>
                    <p className="font-medium heading-font">Visit Us</p>
                    <p className="text-gray-600 body-font">123 Digital Avenue, Tech City, CA 94103</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-4 heading-font">Start Your Futuristic Campaign</h3>
              <p className="text-gray-600 mb-6 body-font">
                Subscribe to our newsletter for digital marketing insights.
              </p>

              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-grow bg-gray-50 border border-gray-200 rounded-md rounded-r-none px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent transition-all duration-300 body-font"
                />
                <button className="bg-[#e01e1e] px-4 py-3 rounded-md rounded-l-none hover:bg-[#c01818] transition-colors duration-300 text-white heading-font">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
