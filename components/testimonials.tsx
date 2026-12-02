"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Shyam Laiju",
    role: "Chairman",
    company: "Adhithyan Institute of Paramedical Science",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DSC_2968%5B1%5D.JPG-EXIM38e72CzSOvRqr8LNqsZ5BoZtcr.jpeg",
    content:
      "SantoGe delivered an exceptional AI-based ERP system for our institution. Their innovative approach transformed our administrative processes, making everything more efficient and streamlined. The AI integration has revolutionized how we manage our paramedical programs and student data.",
    rating: 5,
  },
  {
    id: 2,
    name: "Dr. Anto George",
    role: "Superspecialist Doctor & Historian",
    company: "Medical & Historical Research",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%20%28859%29-nefwOiYjZAdinBi8wIvE5Yp1utto9z.png",
    content:
      "Working with SantoGe was a game-changer for my professional portfolio. They created a high-level website that perfectly showcases my medical expertise and historical research. The AI-based insights and data analytics they provided for my historical research have opened new dimensions in my work.",
    rating: 5,
  },
  {
    id: 3,
    name: "Manager",
    role: "Brand Manager",
    company: "B.Star Food",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%20%281023%29-wOcVvBsV3eVuVvnyMs9yd1Nt4iNNWZ.png",
    content:
      "SantoGe significantly boosted our brand visibility through their expert SEO, digital marketing, and AI-driven techniques. Our online presence has grown tremendously, and we've seen remarkable improvements in customer engagement and sales. Their strategic approach is truly impressive.",
    rating: 5,
  },
  {
    id: 4,
    name: "Mr. Chandru",
    role: "HR Director",
    company: "Niza Group, U.K.",
    image: "/placeholder-user.jpg",
    content:
      "SantoGe delivered a fully automated HR app that transformed our entire recruitment and employee management process. The system is intuitive, scalable, and has significantly reduced our administrative overhead. Their team's expertise in automation is outstanding.",
    rating: 5,
  },
  {
    id: 5,
    name: "Mr. Sunil",
    role: "Hospital Manager",
    company: "Shalom Orthopedic Hospital",
    image: "/placeholder-user.jpg",
    content:
      "The fully automated Hospital Management Software from SantoGe is simply the best solution we've implemented. Patient records, billing, appointments - everything is seamlessly integrated. This software has revolutionized our hospital operations and patient care delivery.",
    rating: 5,
  },
  {
    id: 6,
    name: "Mr. Akhil",
    role: "Editor",
    company: "Nobles Today E-Magazine",
    image: "/placeholder-user.jpg",
    content:
      "Working with SantoGe on our e-magazine platform has been exceptional. Their innovative approach to digital publishing and content management is outstanding. They've helped us streamline our editorial workflow and significantly improve our online presence.",
    rating: 5,
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
    setIsAutoPlaying(false)
  }

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 heading-font">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto body-font">
            Don't just take our word for it. Here's what our satisfied clients have to say about their experience
            working with us.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <div className="relative">
                  <Image
                    src={testimonials[currentIndex].image || "/placeholder.svg"}
                    alt={testimonials[currentIndex].name}
                    width={120}
                    height={120}
                    className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-[#e01e1e]/10"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-[#e01e1e] rounded-full p-2">
                    <Star className="w-4 h-4 text-white fill-current" />
                  </div>
                </div>
              </div>

              <div className="flex-1 text-center md:text-left">
                <div className="flex justify-center md:justify-start mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                <blockquote className="text-lg md:text-xl text-gray-700 mb-6 body-font italic">
                  "{testimonials[currentIndex].content}"
                </blockquote>

                <div>
                  <h4 className="text-xl font-bold text-gray-900 heading-font">{testimonials[currentIndex].name}</h4>
                  <p className="text-[#e01e1e] font-semibold body-font">{testimonials[currentIndex].role}</p>
                  <p className="text-gray-600 body-font">{testimonials[currentIndex].company}</p>
                </div>
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white shadow-lg rounded-full p-2 hover:bg-gray-50 transition-colors duration-200"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>

            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white shadow-lg rounded-full p-2 hover:bg-gray-50 transition-colors duration-200"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "bg-[#e01e1e] scale-125" : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
