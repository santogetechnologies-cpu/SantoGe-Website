"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Calendar, User, Search } from "lucide-react"

const categories = [
  "All",
  "AI Technology",
  "Digital Transformation",
  "Machine Learning",
  "Business Intelligence",
  "Software",
  "Data Analysis",
]

const blogPosts = [
  {
    id: 1,
    title: "The Future of AI in Business Automation",
    slug: "future-ai-business-automation",
    author: "Sneakha SR",
    date: "2024-01-15",
    category: "AI Technology",
    image: "/images/blog-ai-automation.jpg",
    summary:
      "Explore how artificial intelligence is revolutionizing business processes and creating new opportunities for growth and efficiency.",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Machine Learning Models for Predictive Analytics",
    slug: "ml-models-predictive-analytics",
    author: "Sneakha SR",
    date: "2024-01-12",
    category: "Machine Learning",
    image: "/images/blog-ml-analytics.avif",
    summary:
      "Discover how advanced machine learning techniques transform raw data into actionable insights, enabling businesses to predict trends and optimize operations.",
    readTime: "7 min read",
  },
  {
    id: 3,
    title: "Digital Transformation Success Stories",
    slug: "digital-transformation-success",
    author: "Sneakha SR",
    date: "2024-01-10",
    category: "Digital Transformation",
    image: "/images/blog-transformation.jpg",
    summary:
      "Learn from real-world examples of companies that have successfully leveraged digital transformation to achieve remarkable growth and competitive advantage.",
    readTime: "6 min read",
  },
  {
    id: 4,
    title: "Data Analysis in the AI Era",
    slug: "data-analysis-ai-era",
    author: "Sneakha SR",
    date: "2024-01-08",
    category: "Business Intelligence",
    image: "/images/blog-data-analysis.avif",
    summary:
      "Unlock the power of intelligent data analysis with AI-driven insights that transform complex datasets into strategic business decisions and competitive advantages.",
    readTime: "8 min read",
  },
  {
    id: 5,
    title: "Best Practices in Modern Software Development",
    slug: "modern-software-development-practices",
    author: "Sneakha SR",
    date: "2024-01-06",
    category: "Software",
    image: "/images/blog-software-development.jpg",
    summary:
      "Master the essential practices and methodologies that drive successful software development projects in today's fast-paced digital landscape.",
    readTime: "7 min read",
  },
  {
    id: 6,
    title: "Cloud-Native Development: Building for the Future",
    slug: "cloud-native-development-future",
    author: "Sneakha SR",
    date: "2024-01-04",
    category: "Software",
    image: "/images/blog-software-collaboration.jpg",
    summary:
      "Explore cloud-native architecture, containerization, and microservices to build scalable, resilient applications that meet modern business demands.",
    readTime: "8 min read",
  },
  {
    id: 7,
    title: "Advanced Data Analytics Techniques and Tools",
    slug: "advanced-data-analytics-techniques",
    author: "Sneakha SR",
    date: "2024-01-02",
    category: "Data Analysis",
    image: "/images/blog-data-analytics-team.jpg",
    summary:
      "Discover cutting-edge tools and techniques for extracting actionable insights from massive datasets and driving data-informed business strategies.",
    readTime: "9 min read",
  },
  {
    id: 8,
    title: "Big Data Analytics: From Collection to Insights",
    slug: "big-data-analytics-insights",
    author: "Sneakha SR",
    date: "2023-12-30",
    category: "Data Analysis",
    image: "/images/blog-business-analytics.jpg",
    summary:
      "Learn how organizations leverage big data analytics to uncover hidden patterns, predict trends, and make strategic decisions that drive competitive advantage.",
    readTime: "10 min read",
  },
]

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")
  const [isVisible, setIsVisible] = useState(false)
  const pageRef = useRef<HTMLDivElement>(null)

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.1 },
    )

    if (pageRef.current) {
      observer.observe(pageRef.current)
    }

    return () => {
      if (pageRef.current) {
        observer.unobserve(pageRef.current)
      }
    }
  }, [])

  return (
    <div ref={pageRef} className="min-h-screen bg-white pt-32 md:pt-40">
      {/* Background elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#ff6b8b]/10 to-[#e01e1e]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#e01e1e]/5 to-[#ff6b8b]/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 heading-font">
              Our <span className="gradient-text">Blog</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto body-font">
              Insights, trends, and expert perspectives on AI, digital transformation, and the future of technology.
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-12">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full font-medium transition-all duration-300 heading-font ${
                    selectedCategory === category
                      ? "bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white shadow-lg"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {filteredPosts.map((post, index) => (
              <article
                key={post.id}
                className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[#e01e1e] text-white text-xs font-medium rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(post.date).toLocaleDateString()}
                    </div>
                  </div>

                  <h2 className="text-xl font-bold mb-3 heading-font group-hover:text-[#e01e1e] transition-colors duration-300">
                    {post.title}
                  </h2>

                  <p className="text-gray-600 body-font mb-4 line-clamp-3">{post.summary}</p>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{post.readTime}</span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center text-[#e01e1e] hover:text-[#c01818] font-medium transition-colors duration-300 heading-font"
                    >
                      Read More
                      <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Newsletter Signup */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-gray-50 to-white p-8 md:p-12 rounded-2xl shadow-lg border border-gray-100">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 heading-font">
                Stay Updated with Our Latest Insights
              </h2>
              <p className="text-gray-600 body-font mb-8 max-w-2xl mx-auto">
                Subscribe to our newsletter and get the latest AI trends, case studies, and expert insights delivered to
                your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e01e1e] focus:border-transparent"
                />
                <button className="px-6 py-3 bg-gradient-to-r from-[#e01e1e] to-[#ff6b8b] text-white rounded-lg hover:shadow-lg transition-all duration-300 font-medium heading-font">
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
