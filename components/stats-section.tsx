"use client"

import type React from "react"

import { stats } from "@/lib/stats-data"
import { Users, Ticket, Globe, DollarSign } from "lucide-react"

const iconMap: Record<string, React.ReactNode> = {
  Users: <Users className="w-8 h-8" />,
  Ticket: <Ticket className="w-8 h-8" />,
  Globe: <Globe className="w-8 h-8" />,
  DollarSign: <DollarSign className="w-8 h-8" />,
}

export function StatsSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center gap-3">
              <div className="text-accent">{iconMap[stat.icon]}</div>
              <div className="text-3xl font-bold">{stat.value}</div>
              <p className="text-primary-foreground/80 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
