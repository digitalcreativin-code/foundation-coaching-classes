import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { CoursesSection } from "@/components/courses-section"
import { PricingSection } from "@/components/pricing-section"
import { WhyChooseSection } from "@/components/why-choose-section"
import { ActivitiesSection } from "@/components/activities-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { FaqSection } from "@/components/faq-section"
import { CtaSection } from "@/components/cta-section"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <CoursesSection />
      <PricingSection />
      <WhyChooseSection />
      <ActivitiesSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
