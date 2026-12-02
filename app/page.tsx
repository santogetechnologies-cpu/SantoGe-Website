import type { Metadata } from "next"
import HomeExperience from "@/components/home-experience"

export const metadata: Metadata = {
  title: "SantoGe — Software, Engineered",
  description:
    "SantoGe designs and builds web applications, custom software and AI systems with engineering precision.",
}

export default function Home() {
  return <HomeExperience />
}
