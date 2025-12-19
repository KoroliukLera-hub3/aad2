"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { CheckCircle, Download, Share2 } from "lucide-react"

export default function BookingSuccessPage() {
  const searchParams = useSearchParams()
  const bookingRef = searchParams.get("ref") || "FV1A2B3C"

  return (
    <main>
      <div className="pt-20 pb-12 bg-gradient-to-b from-accent/10 to-transparent min-h-[calc(100vh-400px)]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center">
                <CheckCircle size={48} className="text-accent" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Booking Confirmed!</h1>
            <p className="text-lg text-muted-foreground">Your flight has been successfully booked</p>
          </div>

          <div className="premium-card p-8 mb-8">
            <div className="text-center mb-8">
              <p className="text-sm text-muted-foreground mb-2">Booking Reference</p>
              <p className="text-3xl font-bold text-accent font-mono">{bookingRef}</p>
            </div>

            <div className="space-y-4 text-sm mb-8">
              <div className="flex justify-between pb-4 border-b border-border">
                <span className="text-muted-foreground">Flight Number</span>
                <span className="font-semibold text-foreground">FV101</span>
              </div>
              <div className="flex justify-between pb-4 border-b border-border">
                <span className="text-muted-foreground">Departure</span>
                <span className="font-semibold text-foreground">Dec 20, 2024 • 10:30 AM</span>
              </div>
              <div className="flex justify-between pb-4 border-b border-border">
                <span className="text-muted-foreground">Route</span>
                <span className="font-semibold text-foreground">JFK → LHR</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Paid</span>
                <span className="font-bold text-accent text-lg">$504</span>
              </div>
            </div>

            <div className="flex gap-4">
              <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-secondary rounded-lg hover:bg-secondary/80 transition font-medium">
                <Download size={20} />
                Download Ticket
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-secondary rounded-lg hover:bg-secondary/80 transition font-medium">
                <Share2 size={20} />
                Share Booking
              </button>
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-8">
            <p className="text-sm text-blue-900 dark:text-blue-100 mb-2 font-medium">What happens next?</p>
            <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1 list-disc list-inside">
              <li>Check your email for booking confirmation and receipt</li>
              <li>Download or print your boarding pass 24h before departure</li>
              <li>Arrive at the airport 2-3 hours before your flight</li>
            </ul>
          </div>

          <div className="flex gap-4">
            <Link
              href="/search"
              className="flex-1 py-3 border border-border rounded-lg text-center font-semibold hover:bg-secondary transition"
            >
              Search More Flights
            </Link>
            <Link
              href="/"
              className="flex-1 py-3 bg-primary text-primary-foreground rounded-lg text-center font-semibold hover:opacity-90 transition premium-button"
            >
              Return to Home
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
