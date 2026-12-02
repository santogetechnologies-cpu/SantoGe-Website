import Link from "next/link"
import { ArrowRight } from "lucide-react"

const services = [
  {
    id: 0,
    title: "Custom AI and ML Solutions",
    description: "Intelligent websites and apps with integrated machine learning, adaptive automation, and intelligent user engagement.",
    color: "#ff3333",
  },
  {
    id: 1,
    title: "Advanced Data Analysis & Intelligence",
    description:
      "Transform raw data into strategic insights with AI-driven analytics, predictive modeling, and real-time reporting dashboards.",
    color: "#ff4d4d",
  },
  {
    id: 2,
    title: "Custom Software Development",
    description: "Smart software, dashboards, and internal tools built with adaptive technology tailored to your business logic.",
    color: "#ff6666",
  },
  {
    id: 3,
    title: "Automated Marketing Engine",
    description:
      "AI-powered campaigns with auto-optimized funnels, lead generation, and performance across platforms like Google.",
    color: "#ff8080",
  },
  {
    id: 4,
    title: "Business Process Automation Suite",
    description:
      "Streamline operations with AI-based task scheduling, onboarding, reminders, and system-wide workflow automation.",
    color: "#ff9999",
  },
  {
    id: 5,
    title: "AI Insights And Analytics",
    description:
      "Real-time dashboards and automated reports powered by AI for smarter decisions and performance tracking.",
    color: "#ffb3b3",
  },
]

export function EffectsContainer() {
  return (
    <div className="futuristic-services" id="services">
      <div className="services-grid">
        {services.map((service) => (
          <div
            key={service.id}
            className="service-card"
            data-effect={service.id}
            data-color-test={service.color}
            data-description-test={service.title}
          >
            <div className="service-card-inner">
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <Link href="/blog" className="service-link">
                <span>Learn More</span>
                <ArrowRight className="service-arrow" />
              </Link>
            </div>
            <div className="service-card-glow"></div>
          </div>
        ))}
      </div>
    </div>
  )
}
