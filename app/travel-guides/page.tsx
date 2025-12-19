"use client"

import { travelGuides } from "@/lib/travel-guides-data"
import Link from "next/link"
import { useState } from "react"
import { Footer } from "@/components/footer"

export default function TravelGuidesPage() {
  const categories = [
    { key: "all", label: "Alle" },
    { key: "luxury", label: "Luksus" },
    { key: "budget", label: "Budsjett" },
    { key: "family", label: "Familie" },
    { key: "adventure", label: "Eventyr" },
    { key: "solo-female", label: "Solo (kvinner)" },
  ]

  const categoryLabelMap: Record<string, string> = {
    all: "Alle",
    luxury: "Luksus",
    budget: "Budsjett",
    family: "Familie",
    adventure: "Eventyr",
    "solo-female": "Solo (kvinner)",
  }

  const [selectedCategory, setSelectedCategory] = useState("all")

  const filteredGuides =
    selectedCategory === "all" ? travelGuides : travelGuides.filter((g) => g.category === selectedCategory)

  return (
    <main className="bg-background min-h-screen">
      
      {/* Hero */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h1 className="text-5xl sm:text-6xl font-bold text-foreground">
            <span className="text-balance">Reiseguider og innsikt</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ekspertråd og detaljerte guider for alle typer reisende. Fra luksusopphold til budsjettventyr, familieferier
            til soloreiser.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-200 capitalize ${
                  selectedCategory === cat.key
                    ? "bg-accent text-accent-foreground shadow-lg"
                    : "bg-card text-muted-foreground hover:bg-card/90"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredGuides.map((guide) => (
              <Link key={guide.id} href={`/guide/${guide.slug}`} className="group">
                <div className="bg-card/50 hover:bg-card border border-border hover:border-accent/50 rounded-lg overflow-hidden transition-all duration-300 h-full flex flex-col">
                  {/* Image */}
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={guide.image || ""}
                      alt={guide.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-1 bg-accent/20 text-accent-foreground text-xs font-semibold rounded">
                        {categoryLabelMap[guide.category] ? categoryLabelMap[guide.category].toUpperCase() : guide.category.toUpperCase()}
                      </span>
                      <span className="text-xs text-muted-foreground">{guide.readTime} min</span>
                    </div>

                    <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors leading-tight">
                      {guide.title}
                    </h3>

                    <p className="text-sm text-muted-foreground flex-1">{guide.excerpt}</p>

                    <div className="flex flex-wrap gap-1 pt-2">
                      {guide.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="text-xs bg-card/60 text-muted-foreground px-2 py-1 rounded">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-border flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{guide.author}</span>
                      <span className="text-accent group-hover:text-accent-foreground">→</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filteredGuides.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">Ingen guider funnet i denne kategorien.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
