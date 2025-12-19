import { FaqSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"
import { CONTENT } from "@/lib/content"

export default function FaqPage() {
  return (
    <main>
      

      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center bg-white">
        <div className="max-w-7xl mx-auto px-6 py-32">
          <p className="text-sm uppercase tracking-[0.3em] text-stone-600 mb-6">Got Questions?</p>
          <h1 className="text-7xl md:text-9xl font-serif italic text-stone-950 mb-8">FAQ</h1>
          <p className="text-xl text-stone-600 max-w-2xl leading-relaxed">{CONTENT.faq.subtitle}</p>
        </div>
      </section>

      <FaqSection />

      <Footer />
    </main>
  )
}
