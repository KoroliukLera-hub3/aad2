"use client"

import Image from "next/image"
 
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { getDestination } from "@/lib/destinations-utils"
import { MapPin, Thermometer, Calendar, Plane, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { use } from "react" // Импортируем use

export default function DestinationPage({ params }: { params: Promise<{ id: string }> }) {
  // В клиентском компоненте Next.js 15 используем React.use() для получения параметров
  const { id } = use(params)
  const destination = getDestination(id)

  if (!destination) {
    notFound()
  }

  return (
    <main>
      
      <div className="pt-32 pb-20">
        {/* Hero */}
        <div className="relative h-96 w-full overflow-hidden mb-12">
          <Image
            src={destination.image || ""}
            alt={destination.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <Link href="/">
              <Button variant="ghost" className="gap-2 mb-4 text-white hover:bg-white/20">
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
            </Link>
            <h1 className="text-4xl font-bold text-white">{destination.name}</h1>
            <p className="text-white/80 flex items-center gap-2 mt-2">
              <MapPin className="w-5 h-5" />
              {destination.country}
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="w-5 h-5 text-accent" />
                <span className="font-semibold">Best Time</span>
              </div>
              <p className="text-lg">{destination.bestTime}</p>
            </Card>
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <Thermometer className="w-5 h-5 text-accent" />
                <span className="font-semibold">Temperature</span>
              </div>
              <p className="text-lg">{destination.temperature}</p>
            </Card>
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <Plane className="w-5 h-5 text-accent" />
                <span className="font-semibold">Starting Price</span>
              </div>
              <p className="text-lg font-bold text-accent">${destination.flights}</p>
            </Card>
          </div>

          {/* Description */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Om</h2>
            <p className="text-lg leading-relaxed text-muted-foreground mb-8">{destination.description}</p>
          </div>

          {/* Highlights */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Must-See Highlights</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {destination.highlights.map((highlight) => (
                <Card key={highlight} className="p-6 glass-effect">
                  <h3 className="font-semibold flex items-center gap-2">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    {highlight}
                  </h3>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-primary to-primary/80 rounded-xl p-8 text-primary-foreground text-center">
            <h3 className="text-2xl font-bold mb-2">Ready to Explore?</h3>
            <p className="mb-6">Find the best flights to {destination.name} and start your adventure today.</p>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Search Flights to {destination.name}
            </Button>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}