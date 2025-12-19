"use client"

export function PopularDestinations() {
  const destinations = [
    {
      city: "New York",
      country: "USA",
      minPrice: 299,
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=300&fit=crop",
    },
    {
      city: "Paris",
      country: "France",
      minPrice: 349,
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&h=300&fit=crop",
    },
    {
      city: "Tokyo",
      country: "Japan",
      minPrice: 599,
      image: "https://images.unsplash.com/photo-1540959375944-7049f642e9a5?w=400&h=300&fit=crop",
    },
    {
      city: "Dubai",
      country: "UAE",
      minPrice: 399,
      image: "https://images.unsplash.com/photo-1512453475868-a34144816ea3?w=400&h=300&fit=crop",
    },
  ]

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-foreground">Popular Destinations</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="relative h-48 rounded-lg overflow-hidden mb-4">
                <img
                  src={dest.image || ""}
                  alt={dest.city}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition" />
              </div>
              <h3 className="font-bold text-lg text-foreground">{dest.city}</h3>
              <p className="text-sm text-muted-foreground mb-2">{dest.country}</p>
              <p className="text-accent font-semibold">From ${dest.minPrice}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
