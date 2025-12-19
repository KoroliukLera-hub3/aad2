"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { destinations } from "@/lib/destinations-utils"
import { MapPin, Thermometer, Calendar, Plane } from "lucide-react"

export function DestinationsShowcase() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-start gap-2 mb-12">
          <h2 className="text-3xl font-bold tracking-tight">Explore Top Destinations</h2>
          <p className="text-muted-foreground">Discover your next adventure with insider details</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((destination) => (
            <Link key={destination.id} href={`/destination/${destination.id}`}>
              <Card className="overflow-hidden hover:shadow-lg transition-all cursor-pointer h-full flex flex-col">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={destination.image || ""}
                    alt={destination.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-xl font-bold text-white">{destination.name}</h3>
                    <p className="text-white/80 text-sm flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {destination.country}
                    </p>
                  </div>
                </div>

                <div className="p-4 flex-grow flex flex-col">
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{destination.description}</p>

                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>Best: {destination.bestTime}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Thermometer className="w-4 h-4" />
                      <span>{destination.temperature}</span>
                    </div>
                    <div className="flex items-center gap-2 text-accent font-semibold">
                      <Plane className="w-4 h-4" />
                      <span>From ${destination.flights}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {destination.highlights.slice(0, 3).map((highlight) => (
                      <span key={highlight} className="text-xs bg-secondary px-2 py-1 rounded">
                        {highlight}
                      </span>
                    ))}
                  </div>

                  <Button className="w-full mt-auto">Explore</Button>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
