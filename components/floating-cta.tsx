"use client"

import { useEffect, useState } from "react"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

export function FloatingCTA() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary px-6">
      {/* Floating background elements */}
      <div
        className="absolute w-96 h-96 rounded-full blur-3xl opacity-20"
        style={{
          background: "oklch(0.65 0.22 25)",
          transform: `translate(${mousePosition.x * 2}px, ${mousePosition.y * 2}px)`,
          transition: "transform 0.2s ease-out",
          top: "10%",
          right: "10%",
        }}
      />
      <div
        className="absolute w-96 h-96 rounded-full blur-3xl opacity-10"
        style={{
          background: "oklch(0.7 0.15 50)",
          transform: `translate(${-mousePosition.x * 1.5}px, ${-mousePosition.y * 1.5}px)`,
          transition: "transform 0.2s ease-out",
          bottom: "10%",
          left: "10%",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl">
        <div
          className="mb-8 flex items-center justify-center gap-2"
          style={{
            transform: `translateY(${-mousePosition.y * 0.5}px)`,
            transition: "transform 0.2s ease-out",
          }}
        >
          <Sparkles className="w-6 h-6 text-accent" />
          <span className="text-accent text-sm uppercase tracking-[0.3em]">Start din reise</span>
          <Sparkles className="w-6 h-6 text-accent" />
        </div>

        <h2
          className="text-white text-6xl md:text-8xl lg:text-9xl font-bold mb-12 leading-none"
          style={{
            transform: `translateY(${-mousePosition.y * 0.3}px)`,
            transition: "transform 0.2s ease-out",
          }}
        >
          Ready for{" "}
          <span className="font-serif italic relative inline-block">
            <span
              style={{
                background: "linear-gradient(135deg, oklch(0.65 0.22 25), oklch(0.8 0.15 40))",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Eventyr
            </span>
            <svg className="absolute -bottom-4 left-0 w-full" viewBox="0 0 300 12" fill="none">
              <path
                d="M2 10C50 5 150 2 298 8"
                stroke="oklch(0.65 0.22 25)"
                strokeWidth="3"
                strokeLinecap="round"
                className="animate-pulse"
              />
            </svg>
          </span>
          ?
        </h2>

        <p
          className="text-white/70 text-xl md:text-2xl mb-16 max-w-2xl mx-auto"
          style={{
            transform: `translateY(${-mousePosition.y * 0.2}px)`,
            transition: "transform 0.2s ease-out",
          }}
        >
          Bli en av millioner av reisende som stoler på FrostrumVyrk for uforglemmelige reiser rundt om i verden.
        </p>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
          style={{
            transform: `translateY(${-mousePosition.y * 0.1}px)`,
            transition: "transform 0.2s ease-out",
          }}
        >
          <Link
            href="/search"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative px-12 py-6 bg-accent text-white text-lg font-medium overflow-hidden"
            style={{
              transform: isHovered ? "scale(1.05)" : "scale(1)",
              transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <span className="relative z-10 flex items-center gap-3">
              Søk flyreiser
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </span>
            <div
              className="absolute inset-0 bg-white/20"
              style={{
                transform: isHovered ? "translateY(0)" : "translateY(100%)",
                transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            />
          </Link>

          <Link
            href="/about"
            className="px-12 py-6 border-2 border-white text-white text-lg font-medium hover:bg-white hover:text-primary transition-all duration-300"
          >
            Lær mer
          </Link>
        </div>

        {/* Scroll hint */}
        <div
          className="mt-24 text-white/40 text-sm uppercase tracking-[0.3em]"
          style={{
            transform: `translateY(${-mousePosition.y * 0.1}px)`,
            transition: "transform 0.2s ease-out",
          }}
        >
          <div className="inline-block animate-bounce">↓</div>
        </div>
      </div>
    </section>
  )
}
