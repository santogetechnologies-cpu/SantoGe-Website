"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle, AlertCircle, Upload, Lock, Plus, Minus, FileText, Briefcase } from "lucide-react"

const GITHUB_TOKEN = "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"
const GITHUB_REPO = "teotoksglobal/new"

const blogCategories = [
  "AI Technology",
  "Digital Transformation",
  "Machine Learning",
  "Business Intelligence",
  "Automation",
  "Industry Insights",
]

interface CaseStudy {
  title: string
  slug: string
  client: string
  industry: string
  challenge: string
  solution: string
  results: string[]
  technologies: string[]
  duration: string
  content: string
  image: File | null
}

interface BlogPost {
  title: string
  slug: string
  author: string
  category: string
  summary: string
  content: string
  image: File | null
}

export default function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [activeTab, setActiveTab] = useState<"case-study" | "blog">("case-study")
  const [loginForm, setLoginForm] = useState({ username: "", password: "" })

  const [caseStudy, setCaseStudy] = useState<CaseStudy>({
    title: "",
    slug: "",
    client: "",
    industry: "",
    challenge: "",
    solution: "",
    results: [""],
    technologies: [""],
    duration: "",
    content: "",
    image: null,
  })

  const [blogPost, setBlogPost] = useState<BlogPost>({
    title: "",
    slug: "",
    author: "",
    category: blogCategories[0],
    summary: "",
    content: "",
    image: null,
  })

  const [isUploading, setIsUploading] = useState(false)
  const [alert, setAlert] = useState<{ type: "success" | "error"; message: string } | null>(null)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (loginForm.username === "santogeadmin" && loginForm.password === "santogesite@123") {
      setIsAuthenticated(true)
      setAlert(null)
    } else {
      setAlert({ type: "error", message: "Invalid credentials. Please try again." })
    }
  }

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => {
        const base64 = reader.result as string
        resolve(base64.split(",")[1])
      }
      reader.onerror = (error) => reject(error)
    })
  }

  const uploadToGitHub = async (path: string, content: string, message: string) => {
    const response = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/${path}`, {
      method: "PUT",
      headers: {
        Authorization: `token ${GITHUB_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        content: btoa(content),
      }),
    })

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.statusText}`)
    }

    return response.json()
  }

  const uploadImageToGitHub = async (path: string, base64Content: string, message: string) => {
    const response = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/${path}`, {
      method: "PUT",
      headers: {
        Authorization: `token ${GITHUB_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        content: base64Content,
      }),
    })

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.statusText}`)
    }

    return response.json()
  }

  const handleCaseStudySubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const requiredFields = [
      caseStudy.title,
      caseStudy.slug,
      caseStudy.client,
      caseStudy.industry,
      caseStudy.challenge,
      caseStudy.solution,
      caseStudy.duration,
      caseStudy.content,
    ]

    if (requiredFields.some((field) => !field) || !caseStudy.image) {
      setAlert({ type: "error", message: "Please fill in all required fields and select an image." })
      return
    }

    if (!caseStudy.image.type.includes("jpeg") && !caseStudy.image.type.includes("jpg")) {
      setAlert({ type: "error", message: "Only .jpg images are supported." })
      return
    }

    setIsUploading(true)
    setAlert(null)

    try {
      const imageBase64 = await convertToBase64(caseStudy.image)
      const imagePath = `public/blog/${caseStudy.slug}.jpg`
      await uploadImageToGitHub(imagePath, imageBase64, `Add image for case study: ${caseStudy.title}`)

      const currentDate = new Date().toISOString()
      const markdownContent = `---
title: "${caseStudy.title}"
slug: "${caseStudy.slug}"
date: "${currentDate}"
image: "/blog/${caseStudy.slug}.jpg"
client: "${caseStudy.client}"
industry: "${caseStudy.industry}"
challenge: "${caseStudy.challenge}"
solution: "${caseStudy.solution}"
results: ${JSON.stringify(caseStudy.results.filter((r) => r.trim()))}
technologies: ${JSON.stringify(caseStudy.technologies.filter((t) => t.trim()))}
duration: "${caseStudy.duration}"
---

${caseStudy.content}`

      const markdownPath = `data/blog/${caseStudy.slug}.md`
      await uploadToGitHub(markdownPath, markdownContent, `Add case study: ${caseStudy.title}`)

      setAlert({ type: "success", message: "Case study uploaded to GitHub successfully." })

      setCaseStudy({
        title: "",
        slug: "",
        client: "",
        industry: "",
        challenge: "",
        solution: "",
        results: [""],
        technologies: [""],
        duration: "",
        content: "",
        image: null,
      })

      const fileInput = document.getElementById("case-study-image") as HTMLInputElement
      if (fileInput) fileInput.value = ""
    } catch (error) {
      console.error("Upload error:", error)
      setAlert({
        type: "error",
        message: `Upload failed: ${error instanceof Error ? error.message : "Unknown error"}`,
      })
    } finally {
      setIsUploading(false)
    }
  }

  const handleBlogSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const requiredFields = [
      blogPost.title,
      blogPost.slug,
      blogPost.author,
      blogPost.category,
      blogPost.summary,
      blogPost.content,
    ]

    if (requiredFields.some((field) => !field) || !blogPost.image) {
      setAlert({ type: "error", message: "Please fill in all required fields and select an image." })
      return
    }

    if (!blogPost.image.type.includes("jpeg") && !blogPost.image.type.includes("jpg")) {
      setAlert({ type: "error", message: "Only .jpg images are supported." })
      return
    }

    setIsUploading(true)
    setAlert(null)

    try {
      const imageBase64 = await convertToBase64(blogPost.image)
      const imagePath = `public/blog/${blogPost.slug}.jpg`
      await uploadImageToGitHub(imagePath, imageBase64, `Add image for blog post: ${blogPost.title}`)

      const currentDate = new Date().toISOString()
      const markdownContent = `---
title: "${blogPost.title}"
slug: "${blogPost.slug}"
date: "${currentDate}"
image: "/blog/${blogPost.slug}.jpg"
author: "${blogPost.author}"
category: "${blogPost.category}"
summary: "${blogPost.summary}"
---

${blogPost.content}`

      const markdownPath = `data/blog/${blogPost.slug}.md`
      await uploadToGitHub(markdownPath, markdownContent, `Add blog post: ${blogPost.title}`)

      setAlert({ type: "success", message: "Blog post uploaded to GitHub successfully." })

      setBlogPost({
        title: "",
        slug: "",
        author: "",
        category: blogCategories[0],
        summary: "",
        content: "",
        image: null,
      })

      const fileInput = document.getElementById("blog-image") as HTMLInputElement
      if (fileInput) fileInput.value = ""
    } catch (error) {
      console.error("Upload error:", error)
      setAlert({
        type: "error",
        message: `Upload failed: ${error instanceof Error ? error.message : "Unknown error"}`,
      })
    } finally {
      setIsUploading(false)
    }
  }

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim()
  }

  const handleCaseStudyTitleChange = (title: string) => {
    setCaseStudy((prev) => ({
      ...prev,
      title,
      slug: generateSlug(title),
    }))
  }

  const handleBlogTitleChange = (title: string) => {
    setBlogPost((prev) => ({
      ...prev,
      title,
      slug: generateSlug(title),
    }))
  }

  const addArrayItem = (field: "results" | "technologies") => {
    setCaseStudy((prev) => ({
      ...prev,
      [field]: [...prev[field], ""],
    }))
  }

  const removeArrayItem = (field: "results" | "technologies", index: number) => {
    setCaseStudy((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }))
  }

  const updateArrayItem = (field: "results" | "technologies", index: number, value: string) => {
    setCaseStudy((prev) => ({
      ...prev,
      [field]: prev[field].map((item, i) => (i === index ? value : item)),
    }))
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <Lock className="w-6 h-6 text-red-600" />
            </div>
            <CardTitle className="text-2xl font-bold">SantoGe Admin</CardTitle>
            <CardDescription>Please sign in to access the admin panel</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  type="text"
                  value={loginForm.username}
                  onChange={(e) => setLoginForm((prev) => ({ ...prev, username: e.target.value }))}
                  placeholder="Enter username"
                  required
                />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm((prev) => ({ ...prev, password: e.target.value }))}
                  placeholder="Enter password"
                  required
                />
              </div>
              {alert && (
                <Alert variant={alert.type === "error" ? "destructive" : "default"}>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{alert.message}</AlertDescription>
                </Alert>
              )}
              <Button type="submit" className="w-full bg-red-600 hover:bg-red-700">
                Sign In
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">SantoGe Admin Panel</h1>
          <Button
            onClick={() => setIsAuthenticated(false)}
            variant="outline"
            className="text-red-600 border-red-600 hover:bg-red-50"
          >
            Sign Out
          </Button>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 mb-8 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab("case-study")}
            className={`flex-1 flex items-center justify-center px-4 py-2 rounded-md font-medium transition-colors ${
              activeTab === "case-study" ? "bg-white text-red-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <Briefcase className="w-4 h-4 mr-2" />
            Case Studies
          </button>
          <button
            onClick={() => setActiveTab("blog")}
            className={`flex-1 flex items-center justify-center px-4 py-2 rounded-md font-medium transition-colors ${
              activeTab === "blog" ? "bg-white text-red-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <FileText className="w-4 h-4 mr-2" />
            Blog Posts
          </button>
        </div>

        {alert && (
          <Alert className={`mb-6 ${alert.type === "success" ? "border-green-200 bg-green-50" : ""}`}>
            {alert.type === "success" ? (
              <CheckCircle className="h-4 w-4 text-green-600" />
            ) : (
              <AlertCircle className="h-4 w-4" />
            )}
            <AlertDescription className={alert.type === "success" ? "text-green-800" : ""}>
              {alert.message}
            </AlertDescription>
          </Alert>
        )}

        {activeTab === "case-study" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Briefcase className="w-5 h-5 mr-2" />
                Upload Case Study
              </CardTitle>
              <CardDescription>Create and publish a new case study to GitHub</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCaseStudySubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="case-study-title">Case Study Title *</Label>
                    <Input
                      id="case-study-title"
                      value={caseStudy.title}
                      onChange={(e) => handleCaseStudyTitleChange(e.target.value)}
                      placeholder="e.g., MCP-Based Marketing Automation"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="case-study-slug">Slug *</Label>
                    <Input
                      id="case-study-slug"
                      value={caseStudy.slug}
                      onChange={(e) => setCaseStudy((prev) => ({ ...prev, slug: e.target.value }))}
                      placeholder="Auto-generated from title"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="client">Client *</Label>
                    <Input
                      id="client"
                      value={caseStudy.client}
                      onChange={(e) => setCaseStudy((prev) => ({ ...prev, client: e.target.value }))}
                      placeholder="e.g., GrowthLab Digital"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="industry">Industry *</Label>
                    <Input
                      id="industry"
                      value={caseStudy.industry}
                      onChange={(e) => setCaseStudy((prev) => ({ ...prev, industry: e.target.value }))}
                      placeholder="e.g., Digital Marketing"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="duration">Duration *</Label>
                    <Input
                      id="duration"
                      value={caseStudy.duration}
                      onChange={(e) => setCaseStudy((prev) => ({ ...prev, duration: e.target.value }))}
                      placeholder="e.g., 4 months"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="challenge">Challenge *</Label>
                  <Textarea
                    id="challenge"
                    value={caseStudy.challenge}
                    onChange={(e) => setCaseStudy((prev) => ({ ...prev, challenge: e.target.value }))}
                    placeholder="Describe the main challenge or problem"
                    rows={3}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="solution">Solution *</Label>
                  <Textarea
                    id="solution"
                    value={caseStudy.solution}
                    onChange={(e) => setCaseStudy((prev) => ({ ...prev, solution: e.target.value }))}
                    placeholder="Describe the solution provided"
                    rows={3}
                    required
                  />
                </div>

                <div>
                  <Label>Key Results *</Label>
                  {caseStudy.results.map((result, index) => (
                    <div key={index} className="flex gap-2 mb-2">
                      <Input
                        value={result}
                        onChange={(e) => updateArrayItem("results", index, e.target.value)}
                        placeholder="e.g., 450% ROI improvement"
                      />
                      {caseStudy.results.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={() => removeArrayItem("results", index)}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => addArrayItem("results")}
                    className="mt-2"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Result
                  </Button>
                </div>

                <div>
                  <Label>Technologies Used *</Label>
                  {caseStudy.technologies.map((tech, index) => (
                    <div key={index} className="flex gap-2 mb-2">
                      <Input
                        value={tech}
                        onChange={(e) => updateArrayItem("technologies", index, e.target.value)}
                        placeholder="e.g., MCP Systems"
                      />
                      {caseStudy.technologies.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={() => removeArrayItem("technologies", index)}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => addArrayItem("technologies")}
                    className="mt-2"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Technology
                  </Button>
                </div>

                <div>
                  <Label htmlFor="case-study-content">Full Content *</Label>
                  <Textarea
                    id="case-study-content"
                    value={caseStudy.content}
                    onChange={(e) => setCaseStudy((prev) => ({ ...prev, content: e.target.value }))}
                    placeholder="Write the detailed case study content in Markdown format"
                    rows={8}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="case-study-image">Featured Image (.jpg only) *</Label>
                  <Input
                    id="case-study-image"
                    type="file"
                    accept=".jpg,.jpeg"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null
                      setCaseStudy((prev) => ({ ...prev, image: file }))
                    }}
                    required
                  />
                </div>

                <Button type="submit" disabled={isUploading} className="w-full bg-red-600 hover:bg-red-700">
                  {isUploading ? (
                    <>
                      <Upload className="w-4 h-4 mr-2 animate-spin" />
                      Uploading Case Study...
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Case Study
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {activeTab === "blog" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                Upload Blog Post
              </CardTitle>
              <CardDescription>Create and publish a new blog post to GitHub</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleBlogSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="blog-title">Blog Title *</Label>
                    <Input
                      id="blog-title"
                      value={blogPost.title}
                      onChange={(e) => handleBlogTitleChange(e.target.value)}
                      placeholder="e.g., The Future of AI in Business"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="blog-slug">Slug *</Label>
                    <Input
                      id="blog-slug"
                      value={blogPost.slug}
                      onChange={(e) => setBlogPost((prev) => ({ ...prev, slug: e.target.value }))}
                      placeholder="Auto-generated from title"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="author">Author Name *</Label>
                    <Input
                      id="author"
                      value={blogPost.author}
                      onChange={(e) => setBlogPost((prev) => ({ ...prev, author: e.target.value }))}
                      placeholder="e.g., Dr. Sarah Chen"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="category">Category *</Label>
                    <select
                      id="category"
                      value={blogPost.category}
                      onChange={(e) => setBlogPost((prev) => ({ ...prev, category: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      required
                    >
                      {blogCategories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="summary">Summary *</Label>
                  <Textarea
                    id="summary"
                    value={blogPost.summary}
                    onChange={(e) => setBlogPost((prev) => ({ ...prev, summary: e.target.value }))}
                    placeholder="Brief summary of the blog post"
                    rows={3}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="blog-content">Full Article *</Label>
                  <Textarea
                    id="blog-content"
                    value={blogPost.content}
                    onChange={(e) => setBlogPost((prev) => ({ ...prev, content: e.target.value }))}
                    placeholder="Write the full blog post content in Markdown format"
                    rows={12}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="blog-image">Featured Image (.jpg only) *</Label>
                  <Input
                    id="blog-image"
                    type="file"
                    accept=".jpg,.jpeg"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null
                      setBlogPost((prev) => ({ ...prev, image: file }))
                    }}
                    required
                  />
                </div>

                <Button type="submit" disabled={isUploading} className="w-full bg-red-600 hover:bg-red-700">
                  {isUploading ? (
                    <>
                      <Upload className="w-4 h-4 mr-2 animate-spin" />
                      Uploading Blog Post...
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Blog Post
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
