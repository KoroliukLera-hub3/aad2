"use client"

import { Crown, Sparkles, Wine, Plane } from "lucide-react"
import { IMAGES } from "@/lib/images"
import Image from "next/image"
import Link from "next/link"

export function LuxuryExperience() {
  const experiences = [
    {
      icon: Crown,
      title: "Førsteklasses fortreffelighet", // First Class Excellence
      subtitle: "Uovertruffen komfort", // Unmatched Comfort
      description: "Opplev enestående komfort med lie-flat seter, gourmetmat og tilgang til eksklusive lounger over hele verden.",
      image: IMAGES.blog.luxury,
      href: "/search",
    },
    {
      icon: Wine,
      title: "Premium fasiliteter", // Premium Amenities
      subtitle: "Kuratert utvalg", // Curated Selection
      description: "Gratis champagne, designersett med toalettsaker og personlig service gjennom hele reisen din.",
      image: IMAGES.destinations.dubai,
      href: "/services",
    },
    {
      icon: Sparkles,
      title: "VIP-behandling", // VIP Treatment
      subtitle: "Prioritert tilgang", // Priority Access
      description: "Prioritert ombordstigning, dedikert innsjekking og tilgang til private terminaler på utvalgte flyplasser.",
      image: IMAGES.blog.business,
      href: "/services",
    },
    {
      icon: Plane,
      title: "Elite flyselskaper", // Elite Airlines
      subtitle: "Globale partnere", // Global Partners
      description: "Fly med prisvinnende selskaper som Emirates, Singapore Airlines og Qatar Airways.",
      image: IMAGES.destinations.maldives,
      href: "/about",
    },
  ]

  return (
    <section className="py-24 md:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-12 bg-accent"></span>
              <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Luksusreiser</p>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold leading-tight text-foreground">
              Eksklusive <br />
              <span className="font-serif italic text-accent">Opplevelser</span>
            </h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-md pb-2">
            Unn deg det aller beste innen flyreiser. Vi skreddersyr førsteklasses reiser som begynner lenge før avgang.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {experiences.map((exp, idx) => {
            const Icon = exp.icon
            return (
              <Link
                key={idx}
                href={exp.href}
                className="group relative h-[60vh] min-h-[500px] w-full overflow-hidden bg-primary cursor-pointer block"
              >
                {/* Background Image with Zoom Effect */}
                <Image
                  src={exp.image || ""}
                  alt={exp.title}
                  fill
                  className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110 opacity-90"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-90" />

                {/* Content Container */}
                <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
                  
                  {/* Top Icon (Floating) */}
                  <div className="absolute top-8 right-8 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center rounded-full transition-all duration-500 group-hover:bg-accent group-hover:border-accent group-hover:scale-110">
                    <Icon className="w-5 h-5 text-white" strokeWidth={1.5} />
                  </div>

                  {/* Text Content */}
                  <div className="transform transition-transform duration-500 ease-out group-hover:-translate-y-4">
                    <p className="text-accent text-xs font-bold uppercase tracking-[0.2em] mb-3 opacity-0 translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 delay-100">
                      {exp.subtitle}
                    </p>
                    
                    <h3 className="text-3xl md:text-4xl font-serif italic text-white mb-4">
                      {exp.title}
                    </h3>

                    <div className="overflow-hidden max-h-0 opacity-0 transition-all duration-500 group-hover:max-h-40 group-hover:opacity-100">
                      <p className="text-white/80 leading-relaxed text-lg border-l-2 border-accent pl-4">
                        {exp.description}
                      </p>
                    </div>
                  </div>

                  {/* Decorative Bottom Line */}
                  <div className="absolute bottom-0 left-0 h-1 bg-accent w-0 transition-all duration-700 ease-out group-hover:w-full" />
                </div>

                {/* Border Frame */}
                <div className="absolute inset-4 border border-white/10 pointer-events-none transition-colors duration-500 group-hover:border-white/30" />
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}