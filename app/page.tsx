"use client"
import { Canvas } from "@/components/canvas"
import { EffectsContainer } from "@/components/effects-container"
import HeroSection from "@/components/hero-section"
import Testimonials from "@/components/testimonials"
import WhyChooseUs from "@/components/why-choose-us"
import FuturisticFooter from "@/components/futuristic-footer"
import ContactCTA from "@/components/contact-cta"

export default function Home() {
  return (
    <>
      {/* Canvas animation in the background */}
      <Canvas />

      <main className="relative z-10">
        {/* Hero section */}
        <HeroSection />

        {/* Services section */}
        <EffectsContainer />

        {/* Testimonials section */}
        <div className="relative z-10 bg-gray-50/90">
          <Testimonials />
        </div>

        <WhyChooseUs />
        <ContactCTA />
      </main>

      <FuturisticFooter />
    </>
  )
}
