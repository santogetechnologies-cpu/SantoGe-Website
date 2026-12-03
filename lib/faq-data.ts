export interface FaqItem {
  question: string
  answer: string
}

export const homeFaqs: FaqItem[] = [
  {
    question: "What services does SantoGe Technologies specialize in?",
    answer:
      "SantoGe Technologies engineers high-performance web applications (React, Next.js, Node.js), custom enterprise software and APIs, and production AI/ML systems including LLM agents, RAG pipelines, MCP integrations, and business process automation.",
  },
  {
    question: "How quickly can SantoGe deliver a custom software or AI MVP?",
    answer:
      "Our disciplined four-stage method moves from Discovery (Week 1) and System Design (Weeks 2–3) through Development (Weeks 4–10) and Deployment (Week 11), with initial scope, team, and timeline returned within one working day of your enquiry.",
  },
  {
    question: "Where is SantoGe Technologies located and do you serve international clients?",
    answer:
      "Our engineering hub is at 4th Floor, Capital Towers, Statue, Palayam, Thiruvananthapuram, Kerala 695001, and we serve clients across India, the United Kingdom, the United States, and the Middle East with 24/7 operational monitoring.",
  },
  {
    question: "Do we get full source code ownership and ongoing SLA support?",
    answer:
      "Yes. Every enterprise software, web app, and AI automation build includes 100% IP and source-code ownership under NDA, plus optional 24/7 SLA monitoring with 99.9% uptime targets.",
  },
]

export const servicesFaqs: FaqItem[] = [
  {
    question: "Do I own 100% of the source code and intellectual property?",
    answer:
      "Yes. All custom software, web applications, APIs, and bespoke AI workflows built for your project are delivered with full source-code ownership, clean documentation, and NDA protection.",
  },
  {
    question: "Can you integrate AI automation and MCP agents into our existing ERP or CRM?",
    answer:
      "Yes. We build API connectors, RAG pipelines, and Model Context Protocol (MCP) integrations that plug directly into your existing databases, CRMs, ERPs, and customer support workflows without disrupting live operations.",
  },
  {
    question: "How much does a custom web application or AI automation project cost?",
    answer:
      "Pricing depends on scope, integrations, and timeline. Share your requirements through our 15-second enquiry or demo form and our engineering lead will return a transparent fixed-scope or dedicated-team estimate within 24 hours.",
  },
  {
    question: "Do you provide post-launch support and SLA monitoring?",
    answer:
      "Every production deployment includes CI/CD pipelines, automated observability, security hardening, and optional 24/7 maintenance SLAs with 99.9% uptime targets.",
  },
]

export const internshipFaqs: FaqItem[] = [
  {
    question: "What is the duration and format of SantoGe certification programs?",
    answer:
      "Each certification program runs for 3 months with hands-on, mentor-led engineering projects, code reviews, and real-world deployment training in Thiruvananthapuram or hybrid remote formats.",
  },
  {
    question: "How does the guaranteed paid internship placement work?",
    answer:
      "Graduates who complete all 3-month project milestones receive direct paid internship placement and referrals through SantoGe's hiring network across India, backed by a 95% placement track record.",
  },
  {
    question: "Which courses are available right now?",
    answer:
      "We enroll cohorts in Full Stack Development (React, Next.js, Node.js, Python), Data Analytics & Data Science (SQL, Python, Power BI, Tableau), AI & Machine Learning Engineering, Cloud Engineering & DevOps (AWS, Docker, Kubernetes), and Medical Coding (ICD-10, CPT).",
  },
  {
    question: "Who is eligible to apply and how fast will admissions respond?",
    answer:
      "Final-year students, fresh graduates, and career switchers from any technical or analytical background can apply. Our admissions team reviews applications and calls back within 24 hours.",
  },
]

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }
}
