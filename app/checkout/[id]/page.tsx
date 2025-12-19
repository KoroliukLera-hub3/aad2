"use client"

import { useState, use } from "react"
import { useRouter } from "next/navigation"
import { Footer } from "@/components/footer"
import { CheckoutSummary } from "@/components/checkout-summary"
import { generateBookingReference } from "@/utils/flights"
import { ChevronRight, Phone, User, Calendar, CheckCircle2, Clock, ShieldCheck } from "lucide-react"

export default function CheckoutPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const [step, setStep] = useState(1)
  
  // Изменили стейт: убрали паспорт, добавили телефон
  const [passengers, setPassengers] = useState({
    first_name: "",
    last_name: "",
    phone: "", 
    date_of_birth: "",
  })
  
  const [extras, setExtras] = useState({
    insurance: false,
    meals: false,
    extra_baggage: false,
  })

  // Mock Flight Data
  const mockFlight = {
    id: id,
    flight_number: "FV101",
    airline: { name: "FrostrumAir" },
    departure_airport: { iata_code: "JFK", city: "New York" },
    arrival_airport: { iata_code: "LHR", city: "London" },
    departure_time: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    base_price: 450,
  }

  const subtotal = mockFlight.base_price
  const extrasTotal = (extras.insurance ? 25 : 0) + (extras.meals ? 40 : 0) + (extras.extra_baggage ? 60 : 0)
  const taxes = Math.round((subtotal + extrasTotal) * 0.12)
  const total = subtotal + extrasTotal + taxes

  const handleReserve = async () => {
    const bookingRef = generateBookingReference()
    // Здесь мы просто редиректим на успех, так как оплаты нет
    router.push(`/booking-success?ref=${bookingRef}&type=reservation`)
  }

  return (
    <main className="bg-background min-h-screen">
            <div className="pt-32 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
            <h1 className="text-4xl font-bold">Flight Reservation</h1>
            <p className="text-muted-foreground mt-2">Book now, pay later. Secure your seat instantly.</p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Form Area */}
          <div className="lg:col-span-2">
            
            {/* Steps Indicator */}
            <div className="flex items-center gap-4 mb-10 text-sm font-medium">
                <div className={`flex items-center gap-2 ${step >= 1 ? 'text-accent' : 'text-muted-foreground'}`}>
                    <span className={`w-8 h-8 rounded-full border flex items-center justify-center ${step >= 1 ? 'border-accent bg-accent text-white' : 'border-border'}`}>1</span>
                    Passenger
                </div>
                <div className="w-12 h-[1px] bg-border"></div>
                <div className={`flex items-center gap-2 ${step >= 2 ? 'text-accent' : 'text-muted-foreground'}`}>
                    <span className={`w-8 h-8 rounded-full border flex items-center justify-center ${step >= 2 ? 'border-accent bg-accent text-white' : 'border-border'}`}>2</span>
                    Add-ons
                </div>
                <div className="w-12 h-[1px] bg-border"></div>
                <div className={`flex items-center gap-2 ${step >= 3 ? 'text-accent' : 'text-muted-foreground'}`}>
                    <span className={`w-8 h-8 rounded-full border flex items-center justify-center ${step >= 3 ? 'border-accent bg-accent text-white' : 'border-border'}`}>3</span>
                    Confirm
                </div>
            </div>

            {/* --- STEP 1: PASSENGER DETAILS --- */}
            {step === 1 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="bg-secondary/30 p-8 rounded-2xl border border-border">
                        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                            <User className="text-accent" /> Passenger Details
                        </h2>
                        
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">First Name</label>
                                <input 
                                    type="text" 
                                    placeholder="e.g. John" 
                                    className="w-full p-4 bg-background rounded-lg outline-none border border-border focus:border-accent transition-colors" 
                                    value={passengers.first_name} 
                                    onChange={e => setPassengers({...passengers, first_name: e.target.value})} 
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Last Name</label>
                                <input 
                                    type="text" 
                                    placeholder="e.g. Doe" 
                                    className="w-full p-4 bg-background rounded-lg outline-none border border-border focus:border-accent transition-colors" 
                                    value={passengers.last_name} 
                                    onChange={e => setPassengers({...passengers, last_name: e.target.value})} 
                                />
                            </div>
                            
                            {/* ТЕЛЕФОН ВМЕСТО ПАСПОРТА */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Phone Number</label>
                                <div className="relative">
                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <input 
                                        type="tel" 
                                        placeholder="+1 (555) 000-0000" 
                                        className="w-full pl-12 p-4 bg-background rounded-lg outline-none border border-border focus:border-accent transition-colors" 
                                        value={passengers.phone} 
                                        onChange={e => setPassengers({...passengers, phone: e.target.value})} 
                                    />
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">We'll send booking confirmation via SMS</p>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Date of Birth</label>
                                <div className="relative">
                                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <input 
                                        type="date" 
                                        className="w-full pl-12 p-4 bg-background rounded-lg outline-none border border-border focus:border-accent transition-colors" 
                                        value={passengers.date_of_birth} 
                                        onChange={e => setPassengers({...passengers, date_of_birth: e.target.value})} 
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <button 
                        onClick={() => setStep(2)} 
                        className="w-full md:w-auto px-10 py-4 bg-foreground text-background font-bold rounded-lg hover:bg-accent hover:text-white transition-all duration-300 shadow-lg"
                    >
                        Continue to Extras
                    </button>
                </div>
            )}

            {/* --- STEP 2: EXTRAS --- */}
            {step === 2 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="bg-secondary/30 p-8 rounded-2xl border border-border">
                        <h2 className="text-2xl font-semibold mb-6">Enhance Your Trip</h2>
                        <div className="space-y-4">
                            <label className={`flex items-center justify-between p-5 border rounded-xl cursor-pointer transition-all duration-300 ${extras.insurance ? 'border-accent bg-accent/5' : 'border-border bg-background hover:border-accent/50'}`}>
                                <div className="flex items-center gap-4">
                                    <input type="checkbox" checked={extras.insurance} onChange={e => setExtras({...extras, insurance: e.target.checked})} className="w-5 h-5 accent-accent" />
                                    <div>
                                        <p className="font-bold text-lg">Travel Insurance</p>
                                        <p className="text-sm text-muted-foreground">Full refund if you cancel 24h prior</p>
                                    </div>
                                </div>
                                <span className="font-bold text-accent">+$25</span>
                            </label>

                            <label className={`flex items-center justify-between p-5 border rounded-xl cursor-pointer transition-all duration-300 ${extras.extra_baggage ? 'border-accent bg-accent/5' : 'border-border bg-background hover:border-accent/50'}`}>
                                <div className="flex items-center gap-4">
                                    <input type="checkbox" checked={extras.extra_baggage} onChange={e => setExtras({...extras, extra_baggage: e.target.checked})} className="w-5 h-5 accent-accent" />
                                    <div>
                                        <p className="font-bold text-lg">Extra Baggage</p>
                                        <p className="text-sm text-muted-foreground">Additional 23kg check-in bag</p>
                                    </div>
                                </div>
                                <span className="font-bold text-accent">+$60</span>
                            </label>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <button onClick={() => setStep(1)} className="px-8 py-4 border border-foreground font-bold rounded-lg hover:bg-secondary transition">Back</button>
                        <button onClick={() => setStep(3)} className="flex-1 px-8 py-4 bg-foreground text-background font-bold rounded-lg hover:bg-accent hover:text-white transition-all shadow-lg">Review Reservation</button>
                    </div>
                </div>
            )}

            {/* --- STEP 3: RESERVATION CONFIRMATION (NO CARD) --- */}
            {step === 3 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="bg-secondary/30 p-8 rounded-2xl border border-border">
                        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                            <CheckCircle2 className="text-accent" /> Confirm Reservation
                        </h2>
                        
                        <div className="bg-background p-6 rounded-xl border border-border mb-6">
                            <h3 className="font-bold text-lg mb-4">Reservation Policy</h3>
                            <ul className="space-y-3">
                                <li className="flex gap-3 text-sm text-muted-foreground">
                                    <Clock className="w-5 h-5 text-accent shrink-0" />
                                    <span>This reservation holds your seat for <strong>24 hours</strong>. Price is locked.</span>
                                </li>
                                <li className="flex gap-3 text-sm text-muted-foreground">
                                    <ShieldCheck className="w-5 h-5 text-accent shrink-0" />
                                    <span><strong>No immediate payment required.</strong> You can pay later via link or at the airport.</span>
                                </li>
                                <li className="flex gap-3 text-sm text-muted-foreground">
                                    <Phone className="w-5 h-5 text-accent shrink-0" />
                                    <span>Our concierge will contact you at <strong>{passengers.phone || "your number"}</strong> to finalize the booking.</span>
                                </li>
                            </ul>
                        </div>

                        <div className="flex flex-col gap-2 p-4 bg-accent/10 border border-accent/20 rounded-lg text-sm text-accent-foreground">
                            <p><strong>Note:</strong> By clicking confirm, you agree to our reservation terms.</p>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <button onClick={() => setStep(2)} className="px-8 py-4 border border-foreground font-bold rounded-lg hover:bg-secondary transition">Back</button>
                        <button 
                            onClick={handleReserve} 
                            className="flex-1 px-8 py-4 bg-gradient-to-r from-accent to-red-600 text-white font-bold rounded-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
                        >
                            Reserve for ${total}
                        </button>
                    </div>
                </div>
            )}
          </div>

          {/* Sidebar Summary */}
          <div className="lg:col-span-1">
             <CheckoutSummary
              flight={mockFlight as any}
              passengers={1}
              subtotal={subtotal}
              taxes={taxes}
              total={total}
            />
            {/* Дополнительный бейдж под саммари */}
            <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-center">
                <p className="text-sm font-semibold text-green-800 dark:text-green-300">Free Reservation</p>
                <p className="text-xs text-green-700 dark:text-green-400 mt-1">Pay 0$ today</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}