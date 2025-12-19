"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const destinations = [
  {
    id: "tokyo",
    name: "Tokyo",
    subtitle: "Neon & Tradisjon",
    description: "Dykk ned i en futuristisk metropol der eldgamle templer står side om side med neonskyskrapere.",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200&h=1600&fit=crop",
    color: "#8b5cf6" // Purple
  },
  {
    id: "paris",
    name: "Paris",
    subtitle: "Lysets By",
    description: "Tidløs romantikk. Spaser langs Seinen og nyt kunst i verdensklasse i Louvre.",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&h=1600&fit=crop",
    color: "#f97316" // Orange
  },
  {
    id: "new-york",
    name: "New York",
    subtitle: "Betongjungelen",
    description: "Energien som aldri sover. Fra Broadway til Central Park — byen som lader deg med ambisjoner.",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1200&h=1600&fit=crop",
    color: "#3b82f6" // Blue
  },
  {
    id: "dubai",
    name: "Dubai",
    subtitle: "Ørkenfremtid",
    description: "Luksus midt i ørkenen. Verdens høyeste bygninger, kunstige øyer og shopping i verdensklasse.",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&h=1600&fit=crop",
    color: "#eab308" // Yellow
  },
]

export function ImmersiveDestinations() {
  return (
    <section className="relative bg-background snap-y snap-mandatory">
      <div className="flex flex-col lg:flex-row">
        
        {/* --- LEVAЯ KOLONKA: SKROLL MED SNAP --- */}
        <div className="hidden lg:block lg:w-1/2 relative">
          {destinations.map((dest, index) => (
            <div key={dest.id} className="h-screen snap-start relative">
              <Image
                src={dest.image}
                alt={dest.name}
                fill
                className="object-cover"
                priority={index === 0}
                quality={90}
              />
              {/* Dimming for kontrast */}
              <div className="absolute inset-0 bg-black/20" />
              
              {/* Dekor: Stort nummer på bildet */}
              <div className="absolute bottom-10 left-10 text-white/10 font-bold text-[10rem] leading-none select-none pointer-events-none">
                0{index + 1}
              </div>
            </div>
          ))}
        </div>

        {/* --- HØYRE KOLONKA: SKROLL MED SNAP --- */}
        <div className="w-full lg:w-1/2">
          {destinations.map((dest, index) => (
            <div
              key={dest.id}
              className="h-screen snap-start flex flex-col justify-center px-8 md:px-16 lg:px-24 border-b border-border/5 bg-background relative"
            >
              
              {/* Bilde for mobil (Sticky inni blokken) */}
              <div className="lg:hidden absolute top-0 left-0 w-full h-1/2 z-0">
                 <Image src={dest.image} alt={dest.name} fill className="object-cover opacity-40" />
                 <div className="absolute inset-0 bg-linear-to-b from-transparent to-background" />
              </div>

              {/* TEKSTINNHOLD */}
              <div className="relative z-10 flex flex-col items-start">
                
                {/* Farget stripeindikator */}
                <div 
                  className="h-1 w-20 mb-8 rounded-full"
                  style={{ backgroundColor: dest.color }} 
                />

                <span className="text-sm font-bold uppercase tracking-[0.3em] text-muted-foreground mb-4">
                  {dest.subtitle}
                </span>

                <h2 className="text-6xl md:text-8xl font-bold mb-8 text-foreground leading-[0.9] tracking-tighter">
                  {dest.name}
                </h2>

                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-md mb-10 font-light">
                  {dest.description}
                </p>

                <Link 
                  href={`/destination/${dest.id}`} 
                  className="group flex items-center gap-4 px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium transition-all hover:scale-105 hover:shadow-xl"
                >
                  <span>Utforsk {dest.name}</span>
                  <div className="w-8 h-8 bg-background/20 rounded-full flex items-center justify-center group-hover:translate-x-1 transition-transform">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}