"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { SearchWidget } from "@/components/search-widget"
import { FlightCard } from "@/components/flight-card"
import { SearchFilters } from "@/components/search-filters"
import { Footer } from "@/components/footer"
import { AlertCircle } from "lucide-react"

export default function SearchPage() {
  const searchParams = useSearchParams()
  const [flights, setFlights] = useState<any[]>([])
  const [filteredFlights, setFilteredFlights] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [airlines, setAirlines] = useState<any[]>([])
  const [filters, setFilters] = useState({
    priceRange: [0, 1000] as [number, number],
    selectedAirlines: [] as string[],
    stops: null as number | null,
    timeOfDay: [] as string[],
  })

  const from = searchParams.get("from")
  const to = searchParams.get("to")
  const date = searchParams.get("date")

  useEffect(() => {
    const fetchFlights = async () => {
      try {
        setLoading(true)
        // Mock data - In production, fetch from API based on search params
        const mockFlights = [
          {
            id: "1",
            flight_number: "FV101",
            airline: { id: "1", name: "FrostrumAir", code: "FV" },
            departure_airport: { id: "1", iata_code: "JFK", city: "New York", country: "USA" },
            arrival_airport: { id: "2", iata_code: "LHR", city: "London", country: "UK" },
            departure_time: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
            arrival_time: new Date(Date.now() + 30 * 60 * 60 * 1000).toISOString(),
            aircraft_type: "Boeing 787",
            base_price: 450,
            available_seats: 120,
            total_seats: 300,
          },
          {
            id: "2",
            flight_number: "FV102",
            airline: { id: "2", name: "SkyWings", code: "SW" },
            departure_airport: { id: "1", iata_code: "JFK", city: "New York", country: "USA" },
            arrival_airport: { id: "2", iata_code: "LHR", city: "London", country: "UK" },
            departure_time: new Date(Date.now() + 26 * 60 * 60 * 1000).toISOString(),
            arrival_time: new Date(Date.now() + 32 * 60 * 60 * 1000).toISOString(),
            aircraft_type: "Airbus A380",
            base_price: 520,
            available_seats: 200,
            total_seats: 350,
          },
          {
            id: "3",
            flight_number: "FV103",
            airline: { id: "3", name: "AeroGlobal", code: "AG" },
            departure_airport: { id: "1", iata_code: "JFK", city: "New York", country: "USA" },
            arrival_airport: { id: "2", iata_code: "LHR", city: "London", country: "UK" },
            departure_time: new Date(Date.now() + 28 * 60 * 60 * 1000).toISOString(),
            arrival_time: new Date(Date.now() + 34 * 60 * 60 * 1000).toISOString(),
            aircraft_type: "Boeing 777",
            base_price: 380,
            available_seats: 85,
            total_seats: 300,
          },
        ]

        setFlights(mockFlights)
        setFilteredFlights(mockFlights)
        setAirlines([...new Map(mockFlights.map((f) => [f.airline.id, f.airline])).values()])
      } catch (error) {
        console.error("Error fetching flights:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchFlights()
  }, [from, to, date])

  useEffect(() => {
    let result = flights

    // Filter by price
    result = result.filter((f) => f.base_price >= filters.priceRange[0] && f.base_price <= filters.priceRange[1])

    // Filter by airlines
    if (filters.selectedAirlines.length > 0) {
      result = result.filter((f) => filters.selectedAirlines.includes(f.airline.id))
    }

    // Filter by time of day
    if (filters.timeOfDay.length > 0) {
      result = result.filter((f) => {
        const hour = new Date(f.departure_time).getHours()
        const isMatching = filters.timeOfDay.some((time) => {
          if (time === "morning") return hour >= 6 && hour < 12
          if (time === "afternoon") return hour >= 12 && hour < 18
          if (time === "evening") return hour >= 18 || hour < 6
          return false
        })
        return isMatching
      })
    }

    setFilteredFlights(result)
  }, [filters, flights])

  return (
    <main>
      
      <div className="pt-20 pb-12 bg-secondary/50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground mb-2">Søkeresultater</h1>
            <p className="text-muted-foreground">
              {from} til {to} • {date}
            </p>
          </div>
          <SearchWidget compact />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <SearchFilters airlines={airlines} onFiltersChange={setFilters} />
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
                <p className="mt-4 text-muted-foreground">Laster flyreiser...</p>
              </div>
            ) : filteredFlights.length > 0 ? (
              <div className="space-y-4">
                {filteredFlights.map((flight) => (
                  <FlightCard key={flight.id} flight={flight} />
                ))}
              </div>
            ) : (
              <div className="premium-card p-12 text-center">
                <AlertCircle size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Ingen flyreiser funnet</h3>
                <p className="text-muted-foreground">Prøv å justere filtrene dine eller søkeparametrene</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
