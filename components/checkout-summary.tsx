"use client"

import type { Flight } from "@/types"
import { formatTime, formatDate } from "@/utils/flights"

interface CheckoutSummaryProps {
  flight: Flight
  passengers: number
  subtotal: number
  taxes: number
  total: number
}

export function CheckoutSummary({ flight, passengers, subtotal, taxes, total }: CheckoutSummaryProps) {
  return (
    <div className="premium-card p-6 sticky top-24 space-y-6">
      {/* Flight Summary */}
      <div>
        <h3 className="font-semibold text-foreground mb-4">Flight Summary</h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Flight</span>
            <span className="font-medium text-foreground">{flight.flight_number}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Departure</span>
            <span className="font-medium text-foreground">{formatTime(flight.departure_time)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Date</span>
            <span className="font-medium text-foreground">{formatDate(flight.departure_time)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Passengers</span>
            <span className="font-medium text-foreground">{passengers}</span>
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-6 space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Subtotal ({passengers}x)</span>
          <span className="text-foreground">${subtotal}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Taxes & Fees</span>
          <span className="text-foreground">${taxes}</span>
        </div>
        <div className="border-t border-border pt-3 flex justify-between font-bold">
          <span className="text-foreground">Total</span>
          <span className="text-accent text-xl">${total}</span>
        </div>
      </div>

      <div className="bg-accent/10 p-3 rounded-lg text-xs text-accent">✓ Secure payment • ✓ Money-back guarantee</div>
    </div>
  )
}
