export function AirlinePartners() {
  const airlines = [
    "Emirates",
    "Lufthansa",
    "Singapore Airlines",
    "Qatar Airways",
    "British Airways",
    "Etihad",
    "Air France",
    "KLM",
    "Turkish Airlines",
    "Cathay Pacific",
    "ANA",
    "Virgin Atlantic",
  ]

  return (
    <section className="py-20 bg-white border-y border-primary/10">
      <div className="container-custom">
        <p className="text-center text-sm uppercase tracking-[0.3em] text-secondary mb-12">Trusted Partner Airlines</p>

        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16">
          {airlines.map((airline, idx) => (
            <div
              key={idx}
              className="text-xl font-light text-secondary/40 hover:text-primary transition-colors duration-300 cursor-pointer"
            >
              {airline}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
