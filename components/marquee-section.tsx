"use client"

import { useState } from "react"

export function MarqueeSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const words = [
    "TOKYO",
    "PARIS",
    "NEW YORK",
    "DUBAI",
    "LONDON",
    "SYDNEY",
    "BARCELONA",
    "SINGAPORE",
    "MALDIVES",
    "BALI",
  ]

  return (
    <section className="py-12 bg-primary overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-transparent to-primary pointer-events-none" />

      <div className="flex animate-marquee whitespace-nowrap">
        {[...words, ...words, ...words].map((word, i) => (
          <span
            key={i}
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="mx-8 text-6xl md:text-8xl lg:text-9xl font-serif italic transition-all duration-500 cursor-default"
            style={{
              color: hoveredIndex === i ? "oklch(0.65 0.22 25)" : "rgba(255, 255, 255, 0.1)",
              transform: hoveredIndex === i ? "scale(1.1) rotate(-2deg)" : "scale(1)",
              textShadow: hoveredIndex === i ? "0 0 40px oklch(0.65 0.22 25 / 0.5)" : "none",
            }}
          >
            {word}
          </span>
        ))}
      </div>

      <div className="flex animate-marquee whitespace-nowrap mt-4" style={{ animationDirection: "reverse" }}>
        {[...words, ...words, ...words].map((word, i) => (
          <span
            key={`reverse-${i}`}
            className="mx-8 text-4xl md:text-6xl lg:text-7xl font-bold text-white/5 cursor-default"
          >
            {word}
          </span>
        ))}
      </div>
    </section>
  )
}
