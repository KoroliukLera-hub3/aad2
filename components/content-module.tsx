"use client"

export function ContentModule() {
  return (
    <div className="section-spacing bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text-heavy editorial content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="accent-line"></div>
                <span className="text-sm font-semibold text-accent uppercase tracking-widest">Why FrostrumVyrk</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-bold">
                Mer enn bare{" "}
                <span
                  style={{
                    background: "linear-gradient(to right, var(--accent), var(--primary), var(--accent))",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Flybestilling
                </span>
              </h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed font-light">
              Vi tror at reise er en transformativ opplevelse. Det er derfor vi har omdesignet flybestilling fra grunnen av.
            </p>

            <div className="space-y-6">
              {[
                {
                  title: "AI-drevne anbefalinger",
                  description:
                    "Maskinlæringsalgoritmer som forstår dine preferanser og foreslår perfekte destinasjoner",
                },
                {
                  title: "Eksklusivt partnerskap",
                  description:
                    "Direkte forhold til flyselskaper og reiseutsendinger for uslåelige priser og fordeler",
                },
                {
                  title: "24/7 reisekonsjerge",
                  description: "Et menneskesentrert supportteam dedikert til å gjøre reisen din sømløs og minneverdig",
                },
                {
                  title: "Bærekraft fokusert",
                  description: "Karbonutligningsmuligheter og miljøvennlige reisetips for bevisste reisende",
                },
              ].map((item, idx) => (
                <div key={idx} className="space-y-2">
                  <h4 className="text-xl font-bold text-foreground">{item.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual element - could be image or data viz */}
          <div className="relative h-96 md:h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-primary/20 rounded-3xl blur-3xl"></div>
            <div className="relative grid grid-cols-2 gap-4 h-full">
              {[
                { number: "98%", label: "Satisfaction Rate" },
                { number: "15min", label: "Avg. Booking Time" },
                { number: "25+", label: "Airlines" },
                { number: "150+", label: "Countries" },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-900 border border-border rounded-2xl p-6 md:p-8 flex flex-col justify-center items-center transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
                >
                  <div
                    className="text-4xl md:text-5xl mb-3 font-bold"
                    style={{
                      background: "linear-gradient(to right, var(--accent), var(--primary), var(--accent))",
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {stat.number}
                  </div>
                  <p className="text-sm md:text-base text-center text-muted-foreground font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
