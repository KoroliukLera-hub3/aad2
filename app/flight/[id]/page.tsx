"use client"

import { useState, use } from "react" // Добавлен import use
import Link from "next/link"
import { Footer } from "@/components/footer"
import { formatTime, calculateDuration, formatDate } from "@/utils/flights"
import { AlertCircle, Luggage, ArrowLeft } from "lucide-react"

// Типизация params как Promise
export default function FlightDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params) // Распаковка params
  const [activeTab, setActiveTab] = useState("info")

  // Mock flight data
  const flight = {
    id: id,
    flight_number: "FV101",
    airline: { name: "FrostrumAir", code: "FV" },
    departure_airport: { iata_code: "JFK", city: "New York", country: "USA" },
    arrival_airport: { iata_code: "LHR", city: "London", country: "UK" },
    departure_time: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    arrival_time: new Date(Date.now() + 30 * 60 * 60 * 1000).toISOString(),
    aircraft_type: "Boeing 787-9",
    base_price: 450,
    available_seats: 120,
    total_seats: 300,
  }

  const duration = calculateDuration(flight.departure_time, flight.arrival_time)
  const departureDate = formatDate(flight.departure_time)

  return (
    <main className="bg-background min-h-screen">
      <div className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <Link href="/search" className="inline-flex items-center gap-2 text-muted-foreground hover:text-accent transition mb-8">
          <ArrowLeft size={16} /> Tilbake til søk
        </Link>

        <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">{flight.airline.name}</h1>
              <span className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-mono">
                {flight.flight_number}
              </span>
            </div>
            <div className="mt-4 md:mt-0 text-right">
               <p className="text-sm text-muted-foreground">Total Price</p>
               <p className="text-4xl font-bold text-accent">${flight.base_price}</p>
            </div>
          </div>

          {/* Main Flight Info */}
          <div className="grid md:grid-cols-3 gap-8 mb-12 pb-8 border-b border-border">
            <div>
              <p className="text-muted-foreground text-sm mb-2">Departure</p>
              <p className="text-4xl font-bold text-foreground">{formatTime(flight.departure_time)}</p>
              <p className="text-xl font-medium mt-1">{flight.departure_airport.city}</p>
              <p className="text-sm text-muted-foreground">{flight.departure_airport.iata_code} • {departureDate}</p>
            </div>

            <div className="flex flex-col justify-center items-center">
              <p className="text-sm text-muted-foreground mb-2">{duration}</p>
              <div className="w-full flex items-center gap-2">
                <div className="h-[2px] flex-1 bg-border relative">
                    <div className="absolute right-0 -top-1 w-2 h-2 rounded-full bg-accent"></div>
                </div>
                <AlertCircle className="text-accent shrink-0" size={20} />
                <div className="h-[2px] flex-1 bg-border relative">
                    <div className="absolute left-0 -top-1 w-2 h-2 rounded-full bg-accent"></div>
                </div>
              </div>
              <p className="text-xs text-accent uppercase tracking-widest mt-2">Direct Flight</p>
            </div>

            <div className="text-right">
              <p className="text-muted-foreground text-sm mb-2">Arrival</p>
              <p className="text-4xl font-bold text-foreground">{formatTime(flight.arrival_time)}</p>
              <p className="text-xl font-medium mt-1">{flight.arrival_airport.city}</p>
              <p className="text-sm text-muted-foreground">{flight.arrival_airport.iata_code}</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="mb-8">
            <div className="flex gap-8 border-b border-border mb-6">
              {["Info", "Baggage", "Rules"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab.toLowerCase())}
                  className={`pb-4 text-sm font-medium uppercase tracking-wider transition-all relative ${
                    activeTab === tab.toLowerCase()
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab}
                  {activeTab === tab.toLowerCase() && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent"></span>
                  )}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === "info" && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <h3 className="font-semibold text-lg">Aircraft Details</h3>
                <p className="text-muted-foreground">Operert av {flight.aircraft_type}. Inneholder premium økonomisetaler, trådløs internett ombord og personlige underholdningsskjermer.</p>
              </div>
            )}

            {activeTab === "baggage" && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="flex gap-4 items-start">
                  <Luggage className="text-accent mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold">Baggage Allowance</h3>
                    <p className="text-muted-foreground">1x Cabin Bag (7kg) included</p>
                    <p className="text-muted-foreground">1x Checked Bag (23kg) included</p>
                  </div>
                </div>
              </div>
            )}
            
             {activeTab === "rules" && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                 <h3 className="font-semibold">Cancellation Policy</h3>
                 <p className="text-muted-foreground">Refundable with a fee of $50 up to 24 hours before departure.</p>
              </div>
            )}
          </div>

          <div className="flex justify-end pt-4">
             <Link
              href={`/checkout/${flight.id}`}
              className="px-10 py-4 bg-foreground text-background font-bold text-lg rounded-lg hover:bg-accent hover:text-white transition-all duration-300"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}