"use client"

export default function BookingsPage() {
  const bookings = [
    {
      id: "1",
      reference: "FV1A2B3C",
      flight_number: "FV101",
      date: "Dec 20, 2024",
      route: "JFK → LHR",
      price: 504,
      status: "confirmed",
    },
    {
      id: "2",
      reference: "FV4D5E6F",
      flight_number: "FV205",
      date: "Jan 10, 2025",
      route: "LHR → CDG",
      price: 320,
      status: "confirmed",
    },
    {
      id: "3",
      reference: "FV7G8H9I",
      flight_number: "FV310",
      date: "Nov 15, 2024",
      route: "LAX → SFO",
      price: 150,
      status: "completed",
    },
  ]

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-foreground mb-8">Mine bookinger</h1>

        <div className="premium-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-secondary/50 border-b border-border">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Referanse</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Fly</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Rute</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Dato</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Pris</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Handling</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-secondary/30 transition">
                    <td className="px-6 py-4 text-sm font-mono text-accent">{booking.reference}</td>
                    <td className="px-6 py-4 text-sm font-medium text-foreground">{booking.flight_number}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{booking.route}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{booking.date}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-foreground">${booking.price}</td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                          booking.status === "confirmed" ? "bg-accent/20 text-accent" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-accent hover:opacity-80 transition font-medium text-sm">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
