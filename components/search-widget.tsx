"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { MapPin, Calendar, Users, Plane } from "lucide-react"

export function SearchWidget({ compact = false }) {
  const router = useRouter()
  const [from, setFrom] = useState("")
  const [to, setTo] = useState("")
  const [date, setDate] = useState("")
  const [passengers, setPassengers] = useState("1")
  const [tripType, setTripType] = useState("round")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams({
      from: from || "",
      to: to || "",
      date: date || "",
      passengers: passengers || "1",
      tripType: tripType || "round",
    })
    router.push(`/search?${params.toString()}`)
  }

  if (compact) {
    return (
      <form
        onSubmit={handleSearch}
        className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-border flex flex-wrap gap-2"
      >
        <input
          type="text"
          placeholder="Fra"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="flex-1 min-w-[100px] px-3 py-2 bg-secondary rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent"
        />
        <input
          type="text"
          placeholder="Til"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="flex-1 min-w-[100px] px-3 py-2 bg-secondary rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent"
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="flex-1 min-w-[100px] px-3 py-2 bg-secondary rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent"
        />
        <button
          type="submit"
          className="px-6 py-2 bg-accent text-accent-foreground rounded-lg font-medium hover:opacity-90 transition"
        >
          Søk
        </button>
      </form>
    )
  }

  return (
    <form
      onSubmit={handleSearch}
      className="bg-white dark:bg-slate-900 border border-border rounded-2xl p-8 max-w-5xl mx-auto shadow-lg"
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Plane className="text-accent" size={24} />
            <h2 className="text-2xl font-bold text-foreground">Søk din flyreise</h2>
          </div>

          {/* Trip Type Toggle */}
          <div className="flex gap-2 bg-secondary rounded-lg p-1">
            <button
              type="button"
              onClick={() => setTripType("round")}
              className={`px-4 py-2 rounded-md font-medium transition ${
                tripType === "round"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Tur/Retur
            </button>
            <button
              type="button"
              onClick={() => setTripType("one-way")}
              className={`px-4 py-2 rounded-md font-medium transition ${
                tripType === "one-way"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              En vei
            </button>
          </div>
        </div>

        {/* Search Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* From */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-foreground flex items-center gap-2">
              <MapPin size={16} className="text-accent" />
              Fra
            </label>
            <input
              type="text"
              placeholder="Avgangsby"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full px-4 py-3 bg-secondary rounded-xl focus:outline-none focus:ring-2 focus:ring-accent transition placeholder:text-muted-foreground"
            />
          </div>

          {/* To */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-foreground flex items-center gap-2">
              <MapPin size={16} className="text-accent" />
              Til
            </label>
            <input
              type="text"
              placeholder="Ankomstby"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full px-4 py-3 bg-secondary rounded-xl focus:outline-none focus:ring-2 focus:ring-accent transition placeholder:text-muted-foreground"
            />
          </div>

          {/* Date */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-foreground flex items-center gap-2">
              <Calendar size={16} className="text-accent" />
              Avreise
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-3 bg-secondary rounded-xl focus:outline-none focus:ring-2 focus:ring-accent transition"
            />
          </div>

          {/* Passengers */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-foreground flex items-center gap-2">
              <Users size={16} className="text-accent" />
              Passasjerer
            </label>
            <select
              value={passengers}
              onChange={(e) => setPassengers(e.target.value)}
              className="w-full px-4 py-3 bg-secondary rounded-xl focus:outline-none focus:ring-2 focus:ring-accent transition"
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
        <button
          type="submit"
          className="w-full py-4 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-xl hover:shadow-lg transition-all duration-300 text-lg"
        >
          Utforsk flyreiser
        </button>
      </div>
    </form>
  )
}
