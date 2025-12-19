"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link" // Добавил Link
import { IMAGES } from "@/lib/images" // Подключили наши картинки
import { ArrowUpRight, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"

export function SplitReveal() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-32 overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* --- LEFT SIDE: IMAGE COMPOSITION --- */}
          <div className="relative">
            {/* Main Image Container */}
            <div className="relative aspect-[3/4] md:aspect-[4/5] overflow-hidden rounded-sm">
              <Image 
                src={IMAGES.about.team} // Используем сгенерированное фото команды
                alt="Vårt team" 
                fill 
                className={cn(
                  "object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,1,0.5,1)]",
                  isVisible ? "scale-100" : "scale-110"
                )}
              />
              
              {/* Curtain Effect */}
              <div className={cn(
                "absolute inset-0 bg-background z-10 transition-transform duration-[1.2s] ease-[cubic-bezier(0.83,0,0.17,1)] origin-bottom",
                isVisible ? "scale-y-0" : "scale-y-100"
              )} />
            </div>

            {/* Decorative Floating Element (Stats) */}
            <div className={cn(
              "absolute -bottom-8 -right-8 md:right-[-2rem] md:bottom-12 bg-white dark:bg-card p-6 md:p-8 shadow-2xl border border-border/50 max-w-xs z-20 transition-all duration-1000 delay-500",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            )}>
              <p className="text-4xl font-bold text-accent mb-2">98%</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Av våre reisende anbefaler FrostrumVyrk til venner og familie.
              </p>
            </div>
          </div>

          {/* --- RIGHT SIDE: CONTENT --- */}
          <div className="relative pt-8 lg:pt-0">
            <div className={cn(
              "transition-all duration-1000 delay-300",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            )}>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-12 h-[1px] bg-accent"></span>
                <span className="text-sm font-bold uppercase tracking-widest text-accent">Hvem vi er</span>
              </div>

              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-[0.95]">
                Reise <br />
                <span className="font-serif italic text-muted-foreground">Redefinert</span>
              </h2>

              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Vi mener at å bestille en flyreise skal være like spennende som selve reisen. Derfor har vi bygget en plattform som kombinerer banebrytende teknologi med en lidenskap for eksepsjonell service.
                </p>
                <p>
                  Vårt team av reiseeksperter jobber utrettelig for å gi deg de beste flytilbudene, sømløse bestillingsopplevelser og 24/7 support når du trenger det.
                </p>
              </div>

              {/* Feature List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10 mb-10">
                {[
                  "Global support 24/7",
                  "Beste prisgaranti",
                  "Sikre betalinger",
                  "Øyeblikkelig bekreftelse"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-foreground font-medium">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                    {item}
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-6">
                <Link 
                  href="/about" 
                  className="group px-8 py-4 bg-foreground text-background font-bold text-sm uppercase tracking-wider hover:bg-accent hover:text-white transition-all duration-300 flex items-center gap-3"
                >
                  Les vår historie
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}