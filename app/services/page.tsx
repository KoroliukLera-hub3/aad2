import { ServicesSection } from "@/components/services-section"
import { Footer } from "@/components/footer"
import { CONTENT } from "@/lib/content"
import { IMAGES } from "@/lib/images"

export default function ServicesPage() {
  return (
    <main>
      

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center bg-stone-950">
        <div className="absolute inset-0">
          <img
            src={IMAGES.destinations.dubai || ""}
            alt="Services"
            className="w-full h-full object-cover opacity-20"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
          <p className="text-sm uppercase tracking-[0.3em] text-stone-400 mb-6">What We Offer</p>
          <h1 className="text-7xl md:text-9xl font-serif italic text-white mb-8">Our Services</h1>
          <p className="text-xl text-stone-300 max-w-2xl leading-relaxed">{CONTENT.services.description}</p>
        </div>
      </section>

      <ServicesSection />

      <Footer />
    </main>
  )
}
