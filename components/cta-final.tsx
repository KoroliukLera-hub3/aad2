import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { IMAGES } from "@/lib/images"
import { CONTENT } from "@/lib/content"

export function CtaFinal() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('${IMAGES.hero.cta}')`,
        }}
      />
      <div className="absolute inset-0 bg-primary/70" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 md:px-12 max-w-4xl">
        <p className="text-white/60 text-sm uppercase tracking-[0.3em] mb-6">Start din reise</p>
        <h2 className="text-white mb-8">
          {CONTENT.cta.title.split(" ")[0]} {CONTENT.cta.title.split(" ")[1]}
          <br />
          <span className="font-serif italic text-accent">{CONTENT.cta.title.split(" ")[2]}</span>?
        </h2>
        <p className="text-white/70 text-lg md:text-xl max-w-xl mx-auto mb-12">{CONTENT.cta.description}</p>
        <Link
          href="/search"
          className="inline-flex items-center gap-4 bg-white text-primary px-10 py-5 text-lg font-medium hover:bg-accent hover:text-accent-foreground transition-colors group"
        >
          {CONTENT.cta.button}
          <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
        </Link>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-12 left-12 text-white/20 text-sm font-mono hidden lg:block">
        <p>52.5200° N</p>
        <p>13.4050° E</p>
      </div>
      <div className="absolute bottom-12 right-12 text-white/20 text-sm font-mono hidden lg:block">
        <p>© 2025</p>
        <p>FrostrumVyrk</p>
      </div>
    </section>
  )
}
