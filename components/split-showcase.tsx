"use client"

import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { IMAGES } from "@/lib/images"
import { CONTENT } from "@/lib/content"

const destinations = [
  {
    city: "Tokyo",
    country: "Japan",
    price: "from $899",
    image: IMAGES.destinations.tokyo,
    description: "Where ancient tradition meets ultramodern innovation",
  },
  {
    city: "Santorini",
    country: "Greece",
    price: "from $649",
    image: IMAGES.destinations.santorini,
    description: "Iconic sunsets over whitewashed cliffs",
  },
  {
    city: "New York",
    country: "United States",
    price: "from $399",
    image: IMAGES.destinations.newYork,
    description: "Город, который никогда не спит, ждёт вас",
  },
]

export function SplitShowcase() {
  return (
    <section className="bg-background">
      {/* Section header */}
      <div className="px-6 md:px-12 lg:px-24 py-24 md:py-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <p className="text-muted-foreground text-sm uppercase tracking-[0.3em] mb-4">
              {CONTENT.destinations.title}
            </p>
            <h2 className="text-foreground">
              Where Will
              <br />
              <span className="font-serif italic text-accent">You</span> Go?
            </h2>
          </div>
          <Link
            href="/travel-guides"
            className="flex items-center gap-2 text-foreground hover:text-accent transition-colors group"
          >
            <span className="text-sm uppercase tracking-wider">{CONTENT.destinations.viewAll}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Destination cards - horizontal scroll on mobile, grid on desktop */}
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex lg:grid lg:grid-cols-3 gap-0">
          {destinations.map((dest, i) => (
            <Link
              key={dest.city}
              href={`/destination/${dest.city.toLowerCase()}`}
              className="group relative flex-shrink-0 w-[85vw] md:w-[50vw] lg:w-auto aspect-[3/4] overflow-hidden"
            >
              {/* Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                style={{ backgroundImage: `url('${dest.image}')` }}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Number */}
              <span className="absolute top-6 left-6 text-white/30 font-mono text-sm">
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                <p className="text-white/60 text-sm uppercase tracking-wider mb-2">{dest.country}</p>
                <h3 className="text-white text-4xl md:text-5xl font-serif italic mb-4">{dest.city}</h3>
                <p className="text-white/70 text-sm mb-4 max-w-xs opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {dest.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-accent font-medium">{dest.price}</span>
                  <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:translate-x-2">
                    <ArrowRight className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>

              {/* Hover line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
