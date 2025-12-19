"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { MapPin, Calendar, Users, ArrowRight } from "lucide-react"
import { CONTENT } from "@/lib/content"

export function PremiumBookingForm() {
  const router = useRouter()
  const [from, setFrom] = useState("")
  const [to, setTo] = useState("")
  const [date, setDate] = useState("")
  const [returnDate, setReturnDate] = useState("")
  const [passengers, setPassengers] = useState("1")
  const [tripType, setTripType] = useState("round")
  const [isHovering, setIsHovering] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams({
      from: from || "",
      to: to || "",
      date: date || "",
      returnDate: returnDate || "",
      passengers: passengers || "1",
      tripType: tripType || "round",
    })
    router.push(`/search?${params.toString()}`)
  }

  return (
    <section className="relative -mt-24 z-20 px-6 md:px-12 lg:px-24 pb-24">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl bg-accent" />
      </div>

      {/* Form Container */}
      <form
        onSubmit={handleSearch}
        className="relative max-w-6xl mx-auto bg-white backdrop-blur-xl border border-black/5 rounded-none p-8 md:p-12 shadow-2xl hover:shadow-3xl transition-all duration-700"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {/* Decorative corner accent */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-accent/5 clip-path-polygon" />
        <div className="absolute bottom-0 left-0 w-16 h-16 border-l-2 border-t-2 border-accent/20" />

        {/* Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-2">Start din reise</h2>
            <p className="text-muted-foreground text-lg">Finn og bestill din perfekte flyreise på sekunder</p>
          </div>

          {/* Trip Type Toggle */}
          <div className="mt-6 md:mt-0 flex gap-2 bg-secondary rounded-none p-1 inline-flex">
            <button
              type="button"
              onClick={() => setTripType("round")}
              className={`px-6 py-2 font-semibold transition-all duration-300 ${
                tripType === "round" ? "bg-primary text-white shadow-lg" : "text-foreground hover:bg-white/50"
              }`}
            >
              Round Trip
            </button>
            <button
              type="button"
              onClick={() => setTripType("one-way")}
              className={`px-6 py-2 font-semibold transition-all duration-300 ${
                tripType === "one-way" ? "bg-primary text-white shadow-lg" : "text-foreground hover:bg-white/50"
              }`}
            >
              One Way
            </button>
          </div>
        </div>

        {/* Search Fields Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {/* From */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
              <MapPin size={16} className="text-accent" />
              Fra
            </label>
            <input
              type="text"
              placeholder="Avreiseby"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full px-4 py-3 bg-secondary border-b-2 border-transparent focus:border-accent outline-none transition-colors text-foreground placeholder:text-muted-foreground font-medium"
            />
          </div>

          {/* To */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
              <MapPin size={16} className="text-accent" />
              Til
            </label>
            <input
              type="text"
              placeholder="Ankomstby"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full px-4 py-3 bg-secondary border-b-2 border-transparent focus:border-accent outline-none transition-colors text-foreground placeholder:text-muted-foreground font-medium"
            />
          </div>

          {/* Departure Date */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
              <Calendar size={16} className="text-accent" />
              Avreise
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-3 bg-secondary border-b-2 border-transparent focus:border-accent outline-none transition-colors text-foreground font-medium"
            />
          </div>

          {/* Return Date (conditional) */}
          {tripType === "round" && (
            <div className="space-y-2">
              <label className="block text-sm font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
                <Calendar size={16} className="text-accent" />
                Retur
              </label>
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full px-4 py-3 bg-secondary border-b-2 border-transparent focus:border-accent outline-none transition-colors text-foreground font-medium"
              />
            </div>
          )}

          {/* Passengers */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
              <Users size={16} className="text-accent" />
              Passasjerer
            </label>
            <select
              value={passengers}
              onChange={(e) => setPassengers(e.target.value)}
              className="w-full px-4 py-3 bg-secondary border-b-2 border-transparent focus:border-accent outline-none transition-colors text-foreground font-medium cursor-pointer"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} Passasjer{n > 1 ? "er" : ""}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Search Button */}
        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-1 py-4 px-8 bg-accent text-white font-bold text-lg uppercase tracking-wider hover:bg-accent/90 transition-all duration-300 flex items-center justify-center gap-3 group shadow-lg hover:shadow-2xl"
          >
            Søk flyreiser
            <ArrowRight
              size={20}
              className={`transition-transform duration-300 ${isHovering ? "translate-x-2" : ""}`}
            />
          </button>

          {/* Secondary button */}
          <button
            type="button"
            onClick={() => router.push("/travel-guides")}
            className="px-8 py-4 border-2 border-foreground text-foreground font-bold uppercase tracking-wider hover:bg-foreground hover:text-white transition-all duration-300"
          >
            Utforsk
          </button>
        </div>

        {/* Trust indicators */}
        <div className="mt-8 pt-8 border-t border-black/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-accent" />
            <span>{CONTENT.cta.guarantee}</span>
          </div>
          <div className="flex gap-6 text-xs uppercase tracking-wider">
            <span className="font-semibold text-foreground">500+ Destinasjoner</span>
            <span className="font-semibold text-foreground">150+ Flyselskaper</span>
            <span className="font-semibold text-foreground">Beste priser</span>
          </div>
        </div>
      </form>
    </section>
  )
}
