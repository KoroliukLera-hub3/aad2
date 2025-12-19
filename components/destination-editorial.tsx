"use client"

import Image from "next/image"
import Link from "next/link"

export function DestinationEditorial() {
  // Данные теперь строго соответствуют ID в твоем JSON
  const destinations = [
    {
      id: "paris",
      name: "Paris",
      subtitle: "City of Light",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=600&fit=crop",
      content:
        "Tidløs eleganse møter moderne luksus. Opplev mat i verdensklasse, ikoniske monumenter og uovertruffen sofistikasjon.",
      price: "From $950",
    },
    {
      id: "new-york",
      name: "New York",
      subtitle: "The Big Apple",
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&h=600&fit=crop",
      content: "Byen som aldri sover tilbyr ikoniske landemerker, Broadway-show og utrolig urbane energi.",
      price: "From $1250",
    },
    {
      id: "tokyo",
      name: "Tokyo",
      subtitle: "Future & Tradition",
      image: "https://images.unsplash.com/photo-1540959375944-7049f642e9f1?w=800&h=600&fit=crop",
      content:
        "Где древние храмы встречаются с неоновыми небоскрёбами. Погрузитесь в завораживающую смесь традиций и инноваций.",
      price: "From $2400",
    },
  ]

  return (
    <div className="py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-1.5 w-16 bg-accent rounded-full"></div>
            <span className="text-sm font-semibold text-accent uppercase tracking-widest">
              Hand-picked Destinations
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold">
            Where Will You{" "}
            <span className="bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent">
              Explore Next?
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {destinations.map((dest) => (
            /* Теперь href использует реальный id (например, /destination/paris) */
            <Link key={dest.id} href={`/destination/${dest.id}`} className="group cursor-pointer">
              <div className="space-y-6">
                <div className="relative h-80 rounded-2xl overflow-hidden bg-muted">
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-accent uppercase tracking-widest mb-1">{dest.subtitle}</p>
                    <h3 className="text-3xl font-bold text-foreground group-hover:text-accent transition-colors">
                      {dest.name}
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{dest.content}</p>
                  <div className="flex justify-between items-center pt-4 border-t border-border">
                    <span className="text-lg font-bold text-accent">{dest.price}</span>
                    <span className="text-xs font-semibold text-muted-foreground group-hover:text-accent transition-colors">
                      EXPLORE →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}