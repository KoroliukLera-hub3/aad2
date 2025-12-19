"use client"

import { useState } from "react"
import { CONTENT } from "@/lib/content"
import { ChevronDown } from "lucide-react"

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="relative py-32 bg-stone-950">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-sm uppercase tracking-[0.3em] text-stone-400 mb-4">{CONTENT.faq.subtitle}</p>
          <h2 className="text-6xl md:text-7xl font-serif italic text-white">{CONTENT.faq.title}</h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {CONTENT.faq.questions.map((item, index) => {
            const isOpen = openIndex === index

            return (
              <div key={index} className="border border-stone-800 bg-stone-900/50">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-stone-900/80 transition-colors"
                >
                  <span className="text-xl text-white font-medium pr-8">{item.q}</span>
                  <ChevronDown
                    className={`w-6 h-6 text-coral-500 flex-shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && <div className="px-8 pb-6 text-stone-400 leading-relaxed">{item.a}</div>}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
