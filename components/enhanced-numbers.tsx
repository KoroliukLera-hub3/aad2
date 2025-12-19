"use client"

import { useEffect, useRef, useState } from "react"

export function EnhancedNumbers() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [counts, setCounts] = useState({ destinations: 0, travelers: 0, satisfaction: 0, support: 0 })

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
          animateNumbers()
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [isVisible])

  const animateNumbers = () => {
    const duration = 2000
    const steps = 60
    const interval = duration / steps

    let step = 0
    const timer = setInterval(() => {
      step++
      const progress = step / steps

      setCounts({
        destinations: Math.floor(450 * progress),
        travelers: Math.floor(2.5 * progress * 10) / 10,
        satisfaction: Math.floor(98 * progress),
        support: step > steps / 2 ? 24 : 0,
      })

      if (step >= steps) clearInterval(timer)
    }, interval)
  }

  return (
    <section ref={sectionRef} className="py-32 px-6 md:px-12 lg:px-24 bg-foreground text-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-20">
          {/* Destinations */}
          <div className="text-center">
            <div className="stat-number mb-4 relative">
              <span className="reveal-up">{counts.destinations}</span>
              <span
                className="text-accent reveal-up delay-100"
                style={{
                  background: "linear-gradient(135deg, oklch(0.65 0.22 25), oklch(0.8 0.15 40))",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                +
              </span>
            </div>
            <p className="text-background/60 text-sm uppercase tracking-[0.3em] reveal-up delay-200">Destinations</p>
          </div>

          {/* Travelers */}
          <div className="text-center">
            <div className="stat-number mb-4 relative">
              <span className="reveal-up">{counts.travelers}</span>
              <span
                className="text-accent reveal-up delay-100"
                style={{
                  background: "linear-gradient(135deg, oklch(0.65 0.22 25), oklch(0.8 0.15 40))",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                M
              </span>
            </div>
            <p className="text-background/60 text-sm uppercase tracking-[0.3em] reveal-up delay-200">Happy Travelers</p>
          </div>

          {/* Satisfaction */}
          <div className="text-center">
            <div className="stat-number mb-4 relative">
              <span className="reveal-up">{counts.satisfaction}</span>
              <span
                className="text-accent reveal-up delay-100"
                style={{
                  background: "linear-gradient(135deg, oklch(0.65 0.22 25), oklch(0.8 0.15 40))",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                %
              </span>
            </div>
            <p className="text-background/60 text-sm uppercase tracking-[0.3em] reveal-up delay-200">Satisfaction</p>
          </div>

          {/* Support */}
          <div className="text-center">
            <div className="stat-number mb-4 relative">
              <span className="reveal-up">{counts.support}</span>
              <span className="text-accent reveal-up delay-100">/</span>
              <span className="reveal-up delay-100">7</span>
            </div>
            <p className="text-background/60 text-sm uppercase tracking-[0.3em] reveal-up delay-200">24/7 Support</p>
          </div>
        </div>

        {/* Bottom text */}
        <div className="text-center mt-20 reveal-up delay-300">
          <p className="text-2xl md:text-3xl text-background/80 max-w-3xl mx-auto leading-relaxed">
            Join millions of travelers who trust{" "}
            <span
              className="font-serif italic"
              style={{
                background: "linear-gradient(135deg, oklch(0.65 0.22 25), oklch(0.8 0.15 40))",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              FrostrumVyrk
            </span>{" "}
            for sj\u00f8ml\u00f8se bookingopplevelser
          </p>
        </div>
      </div>
    </section>
  )
}
