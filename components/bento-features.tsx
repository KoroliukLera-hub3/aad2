import { Shield, Clock, CreditCard, Headphones, Plane, Globe } from "lucide-react"
import { CONTENT } from "@/lib/content"

const features = [
  {
    icon: Shield,
    title: CONTENT.features.items[0].title,
    description: CONTENT.features.items[0].description,
    size: "col-span-2 row-span-2",
    accent: true,
  },
  {
    icon: Clock,
    title: CONTENT.features.items[1].title,
    description: CONTENT.features.items[1].description,
    size: "col-span-1 row-span-1",
  },
  {
    icon: CreditCard,
    title: CONTENT.features.items[2].title,
    description: CONTENT.features.items[2].description,
    size: "col-span-1 row-span-1",
  },
  {
    icon: Plane,
    title: CONTENT.features.items[4].title,
    description: CONTENT.features.items[4].description,
    size: "col-span-1 row-span-2",
  },
  {
    icon: Globe,
    title: "Global dekning",
    description: "Fly til over 10 000 destinasjoner",
    size: "col-span-2 row-span-1",
  },
  {
    icon: Headphones,
    title: CONTENT.features.items[5].title,
    description: CONTENT.features.items[5].description,
    size: "col-span-1 row-span-1",
  },
]

export function BentoFeatures() {
  return (
    <section className="px-6 md:px-12 lg:px-24 py-24 md:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16 md:mb-24">
          <p className="text-muted-foreground text-sm uppercase tracking-[0.3em] mb-4">{CONTENT.features.subtitle}</p>
          <h2 className="text-foreground max-w-3xl">
            Built for <span className="font-serif italic text-accent">Modern</span> Travelers
          </h2>
        </div>

        {/* Bento grid */}
        <div className="bento-grid">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <div
                key={i}
                className={`
                  ${feature.size}
                  ${feature.accent ? "bg-primary text-primary-foreground" : "bg-card"}
                  p-8 md:p-10 flex flex-col justify-between group hover:shadow-2xl transition-shadow duration-500
                `}
              >
                <div className="flex items-start justify-between">
                  <Icon className={`w-8 h-8 ${feature.accent ? "text-accent" : "text-accent"}`} />
                  <span className="text-xs font-mono opacity-30">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="mt-auto pt-8">
                  <h4 className="mb-2">{feature.title}</h4>
                  <p className={`text-sm ${feature.accent ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                    {feature.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
