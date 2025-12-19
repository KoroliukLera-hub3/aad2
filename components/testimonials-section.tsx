"use client"

import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"
import { testimonials } from "@/lib/testimonials-data"

export function TestimonialsSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center gap-2 mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight">Trusted by Millions</h2>
          <p className="text-muted-foreground max-w-2xl">Real testimonials from our community of travelers</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="p-6 glass-effect">
              <div className="flex gap-4 mb-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={testimonial.image || ""}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-3">
                {Array(testimonial.rating)
                  .fill(0)
                  .map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
              </div>

              <p className="text-sm text-card-foreground/80">{testimonial.content}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
