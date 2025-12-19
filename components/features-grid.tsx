"use client"

import { Shield, Headphones, TrendingDown, Zap, Globe, Award } from "lucide-react"

export function FeaturesGrid() {
  const features = [
    {
      icon: TrendingDown,
      title: "Best Price Guarantee",
      description: "We compare 500+ airlines to find your best deal",
      accent: "from-blue-500 to-blue-600",
    },
    {
      icon: Shield,
      title: "100% Secure",
      description: "Military-grade encryption protects your data",
      accent: "from-green-500 to-green-600",
    },
    {
      icon: Zap,
      title: "Instant Booking",
      description: "Get confirmation in seconds, not minutes",
      accent: "from-yellow-500 to-yellow-600",
    },
    {
      icon: Globe,
      title: "Global Coverage",
      description: "450+ destinations across 6 continents",
      accent: "from-purple-500 to-purple-600",
    },
    {
      icon: Award,
      title: "Premium Rewards",
      description: "Earn points on every booking",
      accent: "from-pink-500 to-pink-600",
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Real humans, real solutions, anytime",
      accent: "from-orange-500 to-orange-600",
    },
  ]

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-accent"></span>
            <span className="text-sm font-semibold text-accent">Why We're Different</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-balance mb-4">Создано для Исследователей, Исследователями</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Мы переосмыслили бронирование авиабилетов, чтобы сделать его умнее, быстрее и более выгодным
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-2xl border border-border p-8 hover:border-accent/50 transition-all duration-300 bg-card hover:shadow-xl"
              >
                {/* Background gradient on hover */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity bg-gradient-to-br ${feature.accent}`}
                ></div>

                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.accent} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <Icon size={28} className="text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>

                {/* Hover accent line */}
                <div className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r from-accent to-primary transition-all duration-300"></div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
