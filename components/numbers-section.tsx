"use client"

import { useEffect, useState } from "react"

export function NumbersSection() {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    setInView(true)
  }, [])

  const stats = [
    { number: "500", suffix: "+", label: "Globale destinasjoner" },
    { number: "2.5", suffix: "M", label: "Fornøyde reisende" },
    { number: "150", suffix: "+", label: "Partner-flyselskaper" },
    { number: "99.8", suffix: "%", label: "Kundetilfredshet" },
    { number: "24", suffix: "/7", label: "Kundeservice" },
    { number: "1", suffix: "M+", label: "Flyreiser bestilt" },
  ]

  return (
    <section className="py-32 bg-primary text-white">
      <div className="container-custom">
        <div className="text-center mb-20">
          <p className="text-sm uppercase tracking-[0.3em] text-white/60 mb-4">I tall</p>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-serif italic mb-6">
            Stolt på av <span className="text-accent">Millioner</span>
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Vår forpliktelse til kvalitet gjenspeiles i hver bestilling og hver reise
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className={`text-center transition-all duration-1000 delay-${idx * 100} ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="text-5xl md:text-6xl font-bold mb-3">
                {stat.number}
                <span className="text-accent">{stat.suffix}</span>
              </div>
              <p className="text-sm uppercase tracking-wider text-white/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}