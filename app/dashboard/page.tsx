"use client"

import { Ticket, Calendar, MapPin, TrendingUp } from "lucide-react"

export default function DashboardPage() {
  const upcomingBookings = [
    {
      id: "1",
      flight_number: "FV101",
      departure: "Dec 20, 2024",
      from: "New York (JFK)",
      to: "London (LHR)",
      time: "10:30 AM",
      status: "confirmed",
    },
    {
      id: "2",
      flight_number: "FV205",
      departure: "Jan 10, 2025",
      from: "London (LHR)",
      to: "Paris (CDG)",
      time: "2:15 PM",
      status: "confirmed",
    },
  ]

  const stats = [
    { label: "Totale bookinger", value: "12", icon: Ticket },
    { label: "Mil innvunnet", value: "15,420", icon: TrendingUp },
    { label: "Kommende turer", value: "2", icon: Calendar },
  ]

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-foreground mb-2">Velkommen tilbake, John!</h1>
        <p className="text-muted-foreground mb-8">Her er oversikten over bookingene dine</p>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <div key={idx} className="premium-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  </div>
                  <div className="p-3 bg-accent/20 rounded-lg">
                    <Icon size={28} className="text-accent" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Upcoming Bookings */}
        <div className="premium-card p-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Kommende turer</h2>

          <div className="space-y-4">
            {upcomingBookings.map((booking) => (
              <div key={booking.id} className="border border-border rounded-lg p-6 hover:bg-secondary/50 transition">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <p className="font-semibold text-foreground mb-2">{booking.flight_number}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin size={16} />
                        {booking.from}
                      </div>
                      <div className="hidden sm:block">→</div>
                      <div className="flex items-center gap-2 text-muted-foreground">{booking.to}</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-sm text-muted-foreground mb-1">{booking.departure}</p>
                    <p className="font-semibold text-foreground">{booking.time}</p>
                  </div>

                  <div>
                    <span className="inline-block px-4 py-2 bg-accent/20 text-accent rounded-full text-xs font-semibold">
                      {booking.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
