"use client"

import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { TabbedContent } from "@/components/tabbed-content"
import { ContactForm } from "@/components/contact-form"

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <HeroSection />
      <TabbedContent />
      <ContactForm />
    </main>
  )
}
