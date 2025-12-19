"use client"

import { useRef, useState, type MouseEvent } from "react"
import { Plane, Users, Shield, Clock } from "lucide-react"

const features = [
  {
    icon: Plane,
    title: "Øyeblikkelig bestilling",
    description: "Bestill flyreisen på under 60 sekunder med vår effektive og sømløse prosess",
  },
  {
    icon: Users,
    title: "24/7 Support",
    description: "Vårt team er alltid tilgjengelig for å hjelpe deg med spørsmål, uansett tid på døgnet",
  },
  {
    icon: Shield,
    title: "Prisgaranti",
    description: "Vi garanterer den beste prisen på markedet, eller så refunderer vi differansen umiddelbart",
  },
  {
    icon: Clock,
    title: "Fleksible endringer",
    description: "Endre flyreisen når som helst uten stress eller skjulte gebyrer",
  },
]

export function MagneticCards() {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-24 bg-muted">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <p className="text-muted-foreground text-sm uppercase tracking-[0.3em] mb-4">Hvorfor velge oss</p>
          <h2 className="text-6xl md:text-8xl font-bold max-w-4xl">
            Premium opplevelse,{" "}
            <span
              className="font-serif italic"
              style={{
                background: "linear-gradient(135deg, oklch(0.65 0.22 25), oklch(0.8 0.15 40))",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Uovertruffen
            </span>{" "}
            service
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((feature, i) => (
            <MagneticCard key={i} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function MagneticCard({ feature, index }: { feature: (typeof features)[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const deltaX = (e.clientX - centerX) * 0.08
    const deltaY = (e.clientY - centerY) * 0.08

    setPosition({ x: deltaX, y: deltaY })
  }

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 })
    setIsHovered(false)
  }

  const Icon = feature.icon

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative p-12 bg-background border border-border overflow-hidden group cursor-pointer"
      style={{
        transform: `translate(${position.x}px, ${position.y}px) scale(${isHovered ? 1.02 : 1})`,
        transition: isHovered ? "transform 0.1s ease-out" : "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {/* Corner accent */}
      <div
        className="absolute top-0 right-0 w-24 h-24 transition-all duration-700"
        style={{
          background: "oklch(0.65 0.22 25)",
          clipPath: "polygon(100% 0, 0 0, 100% 100%)",
          opacity: isHovered ? 1 : 0,
        }}
      />

      {/* Icon */}
      <div
        className="w-16 h-16 mb-6 flex items-center justify-center border-2 border-foreground/10 transition-all duration-500"
        style={{
          transform: `rotate(${isHovered ? "12deg" : "0deg"}) scale(${isHovered ? 1.1 : 1})`,
        }}
      >
        <Icon
          className="w-8 h-8 transition-colors duration-500"
          style={{ color: isHovered ? "oklch(0.65 0.22 25)" : "currentColor" }}
        />
      </div>

      {/* Content */}
      <h3
        className="text-3xl font-bold mb-4 transition-transform duration-500"
        style={{ transform: `translateX(${isHovered ? "8px" : "0"})` }}
      >
        {feature.title}
      </h3>
      <p
        className="text-muted-foreground leading-relaxed transition-transform duration-500 delay-75"
        style={{ transform: `translateX(${isHovered ? "8px" : "0"})` }}
      >
        {feature.description}
      </p>

      {/* Number indicator */}
      <div
        className="absolute bottom-8 right-12 text-8xl font-bold text-foreground/5 transition-all duration-700"
        style={{ transform: `scale(${isHovered ? 1.2 : 1})` }}
      >
        {String(index + 1).padStart(2, "0")}
      </div>
    </div>
  )
}