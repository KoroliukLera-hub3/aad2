"use client"

import { Clock } from "lucide-react"

export function SpecialOffers() {
  const offers = [
    {
      title: "Early Bird Special",
      description: "Book 30 days in advance, save up to 40%",
      price: "from $199",
      image: "https://images.unsplash.com/photo-1436262174933-eb0264b90f50?w=400&h=250&fit=crop",
    },
    {
      title: "Weekend Getaway",
      description: "Perfect for quick trips - New York to Miami",
      price: "from $149",
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=250&fit=crop",
    },
    {
      title: "Transatlantic Deal",
      description: "Fly to Europe from just $450 roundtrip",
      price: "from $450",
      image: "https://images.unsplash.com/photo-1512450859217-7ad4ac8e5e2f?w=400&h=250&fit=crop",
    },
  ]

  return (
    <section className="py-16 bg-gradient-to-b from-accent/5 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Hot Deals This Week</h2>
        <div className="flex items-center gap-2 mb-12">
          <Clock size={20} className="text-accent" />
          <p className="text-muted-foreground">Offers valid until December 31, 2024</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map((offer, idx) => (
            <div key={idx} className="premium-card overflow-hidden hover:shadow-lg transition group">
              <div className="relative h-40 overflow-hidden">
                <img
                  src={offer.image || ""}
                  alt={offer.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition" />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-foreground mb-2">{offer.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{offer.description}</p>
                <p className="text-accent font-bold text-lg">{offer.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
