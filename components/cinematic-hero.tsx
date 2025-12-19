"use client"

import { useEffect, useState } from "react"
import { } from "lucide-react"
import { IMAGES } from "@/lib/images"
import { CONTENT } from "@/lib/content"

export function CinematicHero() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <section className="relative min-h-screen bg-primary overflow-hidden">
      {/* Background image with parallax effect */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{
            backgroundImage: `url('${IMAGES.hero.main}')`,
          }}
        />
        <div className="absolute inset-0 bg-primary/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col justify-between px-6 md:px-12 lg:px-24 pt-0 pb-12">
        {/* Main headline */}
        <div className="flex-1 flex items-center">
          <div className="max-w-full">
            <p
              className={`text-white text-sm md:text-base uppercase tracking-[0.3em] mb-6 transition-all duration-1000 ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              {CONTENT.hero.subtitle}
            </p>

            <h1
              className={`text-white leading-none transition-all duration-1000 delay-200 ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
            >
              <span className="block">{CONTENT.hero.title.line1}</span>
              <span className="block font-serif italic text-accent">{CONTENT.hero.title.line2}</span>
              <span className="block">{CONTENT.hero.title.line3}</span>
            </h1>

            <p
              className={`text-white/70 text-lg md:text-xl max-w-md mt-8 leading-relaxed transition-all duration-1000 delay-400 ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              {CONTENT.hero.description}
            </p>
          </div>
        </div>

        {/* Bottom bar (scroll indicator removed) */}
        <div
          className={`flex flex-col md:flex-row items-start md:items-end justify-between gap-8 transition-all duration-1000 delay-500 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div />
        </div>
      </div>

      {/* Play button removed per design request */}

      {/* Stats panel: vertically centered on the right */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 z-20 hidden md:flex flex-col items-end gap-10">
        <div className="text-right">
          <p className="stat-number text-white">
            {CONTENT.hero.stats.destinations.number}
          </p>
          <p className="text-white text-sm uppercase tracking-wider mt-2">{CONTENT.hero.stats.destinations.label}</p>
        </div>

        <div className="text-right">
          <p className="stat-number text-white">{CONTENT.hero.stats.travelers.number}</p>
          <p className="text-white text-sm uppercase tracking-wider mt-2">{CONTENT.hero.stats.travelers.label}</p>
        </div>
      </div>
    </section>
  )
}
