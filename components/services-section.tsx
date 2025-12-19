"use client"

import { CONTENT } from "@/lib/content"
import { Check } from "lucide-react"

export function ServicesSection() {
  return (
    <section className="relative py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <p className="text-sm uppercase tracking-[0.3em] text-stone-600 mb-4">{CONTENT.services.subtitle}</p>
          <h2 className="text-6xl md:text-7xl font-serif italic text-stone-950 mb-6">{CONTENT.services.title}</h2>
          <p className="text-lg text-stone-600 leading-relaxed">{CONTENT.services.description}</p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {CONTENT.services.offerings.map((service, index) => (
            <div key={index} className="group bg-stone-50 p-12 hover:bg-stone-100 transition-colors">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-coral-500 flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  {(index + 1).toString().padStart(2, "0")}
                </div>

                <div className="flex-1">
                  <h3 className="text-3xl font-serif italic text-stone-950 mb-4">{service.title}</h3>
                  <p className="text-stone-600 mb-6 leading-relaxed">{service.description}</p>

                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-sm text-stone-700">
                        <Check className="w-4 h-4 text-coral-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
