import { Footer } from "@/components/footer"
import { CinematicHero } from "@/components/cinematic-hero"
import { ImmersiveDestinations } from "@/components/immersive-destinations" // <--- Импортируем новый компонент
import { MagneticCards } from "@/components/magnetic-cards"
import { SplitReveal } from "@/components/split-reveal"
import { FloatingCTA } from "@/components/floating-cta"
import { NumbersSection } from "@/components/numbers-section"
import { HowItWorks } from "@/components/how-it-works"
import { MarqueeSection } from "@/components/marquee-section"
import { BentoFeatures } from "@/components/bento-features"
import { ServicesSection } from "@/components/services-section"
import { LuxuryExperience } from "@/components/luxury-experience"

import { FaqSection } from "@/components/faq-section"
import { EditorialJournal } from "@/components/editorial-journal"
import { TestimonialStrip } from "@/components/testimonial-strip"
import { PremiumBookingForm } from "@/components/premium-booking-form"

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <CinematicHero />
      <PremiumBookingForm />
      
      {/* Заменяем старую секцию на новую */}
      <ImmersiveDestinations /> 
      
      <MarqueeSection />
      <MagneticCards />
      <NumbersSection />
      <HowItWorks />
      <BentoFeatures />
      <ServicesSection />
      <LuxuryExperience />
      <SplitReveal />
     
      <EditorialJournal />
      <TestimonialStrip />
      <FaqSection />
      <FloatingCTA />
      <Footer />
    </main>
  )
}