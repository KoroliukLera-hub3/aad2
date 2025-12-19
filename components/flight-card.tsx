"use client"

import Link from "next/link"
import type { Flight, Airline, Airport } from "@/types"
import { formatTime, calculateDuration } from "@/utils/flights"
import { Plane } from "lucide-react"

interface FlightCardProps {
  flight: Flight & { airline?: Airline; departure_airport?: Airport; arrival_airport?: Airport }
}

export function FlightCard({ flight }: FlightCardProps) {
  const depTime = new Date(flight.departure_time)
  const arrTime = new Date(flight.arrival_time)
  const duration = calculateDuration(flight.departure_time, flight.arrival_time)

  return (
    <div className="premium-card p-6 hover:shadow-lg transition">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Left: Flight Info */}
        <div className="flex-1">
          <div className="grid grid-cols-3 gap-4 items-center mb-4">
            {/* Departure */}
            <div>
              <p className="text-2xl font-bold text-foreground">{formatTime(flight.departure_time)}</p>
              <p className="text-sm text-muted-foreground">{flight.departure_airport?.iata_code}</p>
            </div>

            {/* Duration & Route */}
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-2">{duration}</p>
              <div className="flex items-center justify-center gap-2">
                <Plane size={16} className="text-accent" />
                <span className="text-xs text-muted-foreground">Direkte</span>
              </div>
            </div>

            {/* Arrival */}
            <div className="text-right">
              <p className="text-2xl font-bold text-foreground">{formatTime(flight.arrival_time)}</p>
              <p className="text-sm text-muted-foreground">{flight.arrival_airport?.iata_code}</p>
            </div>
          </div>

          {/* Route visual */}
          <div className="text-xs text-muted-foreground">
            {flight.departure_airport?.city} → {flight.arrival_airport?.city}
          </div>
        </div>

        {/* Middle: Airlines & Details */}
        <div className="md:border-l md:border-border md:pl-6">
          <p className="text-sm text-muted-foreground mb-1">{flight.airline?.name}</p>
          <p className="text-xs text-muted-foreground">{flight.flight_number}</p>
          <p className="text-xs text-muted-foreground mt-2">{flight.available_seats} seter tilgjengelig</p>
        </div>

        {/* Right: Price & CTA */}
        <div className="md:text-right md:border-l md:border-border md:pl-6">
          <p className="text-3xl font-bold text-accent mb-3">kr{flight.base_price}</p>
          <Link
            href={`/flight/${flight.id}`}
            className="inline-block px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition premium-button"
          >
            Velg
          </Link>
        </div>
      </div>
    </div>
  )
}
