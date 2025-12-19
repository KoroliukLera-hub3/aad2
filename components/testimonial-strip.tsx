"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { testimonials } from "@/lib/testimonials-data"
import { IMAGES } from "@/lib/images"
import { CONTENT } from "@/lib/content"

export function TestimonialStrip() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length)
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section className="bg-primary text-primary-foreground">
      <div className="split-section">
        {/* Left side - static content */}
        <div className="bg-accent p-12 md:p-16 lg:p-24 flex flex-col justify-center">
          <Quote className="w-16 h-16 text-accent-foreground/20 mb-8" />
          <p className="text-accent-foreground/60 text-sm uppercase tracking-[0.3em] mb-4">
            {CONTENT.testimonials.title}
          </p>
          <h2 className="text-accent-foreground">
            What Our
            <br />
            Travelers
            <br />
            <span className="font-serif italic">Say</span>
          </h2>

          {/* Navigation */}
          <div className="flex gap-4 mt-12">
            <button
              onClick={prev}
              className="w-12 h-12 border border-accent-foreground/30 flex items-center justify-center hover:bg-accent-foreground/10 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-accent-foreground" />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 border border-accent-foreground/30 flex items-center justify-center hover:bg-accent-foreground/10 transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-accent-foreground" />
            </button>
          </div>
        </div>

        {/* Right side - testimonial carousel */}
        <div className="p-12 md:p-16 lg:p-24 flex flex-col justify-center">
          <div className="relative overflow-hidden">
            <div
              className="transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              <div className="flex">
                {testimonials.map((testimonial, i) => (
                  <div key={i} className="w-full flex-shrink-0 pr-8">
                    <p className="text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed mb-8">
                      "{testimonial.content}"
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full overflow-hidden">
                        <img
                          src={testimonial.avatar || IMAGES.avatars.male1}
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-medium">{testimonial.name}</p>
                        <p className="text-primary-foreground/60 text-sm">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Dots indicator */}
          <div className="flex gap-2 mt-12">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === current ? "bg-accent w-8" : "bg-primary-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
