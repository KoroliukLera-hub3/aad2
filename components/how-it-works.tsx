"use client"

import { CONTENT } from "@/lib/content"
import { Plane, Search, CreditCard, CheckCircle } from "lucide-react"

const icons = [Search, Plane, CreditCard, CheckCircle]

export function HowItWorks() {
  return (
    <section className="relative py-32 bg-stone-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-20 relative z-10">
          <p className="text-sm uppercase tracking-[0.3em] text-stone-400 mb-4">{CONTENT.howItWorks.subtitle}</p>
          <h2 className="text-6xl md:text-7xl font-serif italic text-white mb-6">{CONTENT.howItWorks.title}</h2>
          <p className="text-lg text-stone-400 leading-relaxed">{CONTENT.howItWorks.description}</p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 gap-x-20 gap-y-24">
          {CONTENT.howItWorks.steps.map((step, index) => {
            const Icon = icons[index]
            return (
              <div key={step.number} className="group relative pl-4">
                {/* Decorative Line */}
                <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-stone-800 group-hover:bg-accent transition-colors duration-500" />

                <div className="flex justify-between items-start mb-8 relative">
                   {/* Step Number */}
                  <div className="text-[120px] font-bold text-stone-900 leading-[0.8] select-none group-hover:text-stone-800 transition-colors duration-500">
                    {step.number}
                  </div>

                  {/* Icon - УВЕЛИЧЕН И ИСПРАВЛЕН ЦВЕТ */}
                  <div className="w-24 h-24 flex items-center justify-center bg-stone-900 rounded-full border border-stone-800 group-hover:border-accent/50 group-hover:bg-accent/10 transition-all duration-500">
                    {/* Используем text-accent или text-white, чтобы было видно на темном */}
                    <Icon className="w-10 h-10 text-white group-hover:text-accent transition-colors duration-500" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4 relative z-10">
                  <h3 className="text-3xl font-serif italic text-white group-hover:text-accent transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-stone-400 leading-relaxed text-lg">
                    {step.description}
                  </p>
                  <p className="text-sm text-stone-500 leading-relaxed border-l border-stone-800 pl-4 mt-4">
                    {step.details}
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