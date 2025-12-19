"use client"

import type React from "react"
import type { Airline } from "@/types"
import { ChevronDown } from "lucide-react"
import { useState } from "react"

interface SearchFiltersProps {
  airlines: Airline[]
  onFiltersChange: (filters: {
    priceRange: [number, number]
    selectedAirlines: string[]
    stops: number | null
    timeOfDay: string[]
  }) => void
}

export function SearchFilters({ airlines, onFiltersChange }: SearchFiltersProps) {
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000])
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([])
  const [stops, setStops] = useState<number | null>(null)
  const [timeOfDay, setTimeOfDay] = useState<string[]>([])

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMax = Number.parseInt(e.target.value)
    setPriceRange([0, newMax])
    onFiltersChange({ priceRange: [0, newMax], selectedAirlines, stops, timeOfDay })
  }

  const handleAirlineToggle = (airlineId: string) => {
    const newAirlines = selectedAirlines.includes(airlineId)
      ? selectedAirlines.filter((id) => id !== airlineId)
      : [...selectedAirlines, airlineId]
    setSelectedAirlines(newAirlines)
    onFiltersChange({ priceRange, selectedAirlines: newAirlines, stops, timeOfDay })
  }

  const handleTimeOfDayToggle = (time: string) => {
    const newTimes = timeOfDay.includes(time) ? timeOfDay.filter((t) => t !== time) : [...timeOfDay, time]
    setTimeOfDay(newTimes)
    onFiltersChange({ priceRange, selectedAirlines, stops, timeOfDay: newTimes })
  }

  return (
    <div className="space-y-6">
      {/* Price Range */}
      <div className="premium-card p-6">
        <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <ChevronDown size={18} /> Prisområde
        </h3>
        <div className="space-y-3">
          <input
            type="range"
            min="0"
            max="1500"
            step="50"
            value={priceRange[1]}
            onChange={handlePriceChange}
            className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">kr{priceRange[0]}</span>
            <span className="font-semibold text-accent">kr{priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Stops */}
      <div className="premium-card p-6">
        <h3 className="font-semibold text-foreground mb-4">Mellomlandinger</h3>
        <div className="space-y-2">
          {[
            { label: "Direkte", value: 0 },
            { label: "1 mellomlanding", value: 1 },
            { label: "2+ mellomlandinger", value: 2 },
          ].map((option) => (
            <label key={option.value} className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="stops"
                checked={stops === option.value}
                onChange={() => {
                  setStops(option.value)
                  onFiltersChange({ priceRange, selectedAirlines, stops: option.value, timeOfDay })
                }}
                className="w-4 h-4"
              />
              <span className="text-sm text-foreground">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Time of Day */}
      <div className="premium-card p-6">
        <h3 className="font-semibold text-foreground mb-4">Avreisetid</h3>
        <div className="space-y-2">
          {["morning", "afternoon", "evening"].map((time) => (
            <label key={time} className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={timeOfDay.includes(time)}
                onChange={() => handleTimeOfDayToggle(time)}
                className="w-4 h-4 rounded"
              />
              <span className="text-sm text-foreground capitalize">
                {time === "morning" ? "Morgen" : time === "afternoon" ? "Ettermiddag" : "Kveld"}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Airlines */}
      <div className="premium-card p-6">
        <h3 className="font-semibold text-foreground mb-4">Flyselskaper</h3>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {airlines.map((airline) => (
            <label key={airline.id} className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedAirlines.includes(airline.id)}
                onChange={() => handleAirlineToggle(airline.id)}
                className="w-4 h-4 rounded"
              />
              <span className="text-sm text-foreground">{airline.name}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}
