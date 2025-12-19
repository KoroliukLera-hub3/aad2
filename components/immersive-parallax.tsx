"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { IMAGES } from "@/lib/images"
import { ArrowRight } from "lucide-react"

export function ImmersiveParallax() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        const scrollProgress = 1 - rect.top / window.innerHeight
        setScrollY(scrollProgress)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const destinations = [
    {
      name: "Tokyo",
      subtitle: "Neon Dreams",
      image: IMAGES.destinations.tokyo,
      color: "from-pink-500/20 to-purple-500/20",
    },
    {
      name: "Paris",
      subtitle: "City of Light",
      image: IMAGES.destinations.paris,
      color: "from-amber-500/20 to-orange-500/20",
    },
    {
      name: "Dubai",
      subtitle: "Future Cities",
      image: IMAGES.destinations.dubai,
      color: "from-blue-500/20 to-cyan-500/20",
    },
  ]

  return (
    <section ref={containerRef} className="relative min-h-[200vh] bg-background">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Background layers with different parallax speeds */}
        <div className="absolute inset-0 grid grid-cols-3 gap-0">
          {destinations.map((dest, i) => (
            <div
              key={dest.name}
              className="relative overflow-hidden group cursor-pointer"
              style={{
                transform: `translateY(${scrollY * (i + 1) * 50}px) scale(${1 + scrollY * 0.1})`,
              }}
            >
              {/* Image */}
              <div className="absolute inset-0">
                <Image
                  src={dest.image || ""}
                  alt={dest.name}
                  fill
                  className="object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-b ${dest.color} mix-blend-multiply`} />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700" />
              </div>

              {/* Content */}
              <div className="relative h-full flex flex-col justify-end p-8 md:p-12">
                <div
                  className="opacity-0 group-hover:opacity-100 transition-all duration-700"
                  style={{
                    transform: `translateY(${20 - scrollY * 40}px)`,
                  }}
                >
                  <p className="text-white/60 text-xs uppercase tracking-[0.3em] mb-2">{dest.subtitle}</p>
                  <h2 className="text-white text-5xl md:text-7xl font-bold mb-4">{dest.name}</h2>
                  <button className="flex items-center gap-2 text-white text-sm uppercase tracking-wider group/btn">
                    <span>Explore</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Vertical text */}
              <div className="absolute left-4 top-1/2 -translate-y-1/2 vertical-text text-white/30 text-xs uppercase tracking-[0.5em]">
                {dest.name}
              </div>
            </div>
          ))}
        </div>

        {/* Center overlay text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h2
            className="text-white text-[20vw] font-bold text-outline opacity-30"
            style={{
              transform: `scale(${1 + scrollY * 0.5})`,
              opacity: 1 - scrollY * 2,
            }}
          >
            EXPLORE
          </h2>
        </div>
      </div>
    </section>
  )
}
