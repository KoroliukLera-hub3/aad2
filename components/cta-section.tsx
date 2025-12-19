"use client"

import Link from "next/link"

export function CtaSection() {
  return (
    <div className="section-spacing bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10 border-t border-b border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-5xl md:text-6xl font-bold leading-tight">
            Ready to{" "}
            <span
              style={{
                background: "linear-gradient(to right, var(--accent), var(--primary), var(--accent))",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Transformer reisen din?
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Bli med millioner av reisende som har oppdaget smartere, mer overkommelige og uendelig mer givende reiser.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Link
            href="/search"
            className="px-10 py-4 rounded-lg bg-foreground text-background font-bold text-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
          >
            Start din reise
          </Link>
          <Link
            href="/travel-guides"
            className="px-10 py-4 rounded-lg border-2 border-foreground text-foreground font-bold hover:bg-foreground/5 transition-all"
          >
            Få reisetips
          </Link>
        </div>

        {/* Trust indicators */}
        <div className="pt-12 border-t border-border">
          <p className="text-sm text-muted-foreground mb-6">Доверяют ведущие эксперты по путешествиям и организации</p>
          <div className="flex justify-center items-center gap-8 flex-wrap opacity-60">
            <div className="text-2xl font-bold">✈ Awards 2024</div>
            <div className="text-2xl font-bold">🌍 Global Partners</div>
            <div className="text-2xl font-bold">⭐ 4.9/5 Rating</div>
          </div>
        </div>
      </div>
    </div>
  )
}
