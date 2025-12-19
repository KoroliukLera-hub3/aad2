"use client"

import type React from "react"

import Link from "next/link"
import { ArrowUpRight, Instagram, Twitter, Linkedin, Youtube } from "lucide-react"
import { useState } from "react"

export function AvantGardeFooter() {
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Newsletter subscription:", email)
    setEmail("")
  }

  return (
    <footer className="bg-primary text-primary-foreground relative overflow-hidden">
      {/* Decorative gradient background */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      {/* Main footer content */}
      <div className="relative px-6 md:px-12 lg:px-24 py-24 md:py-32">
        {/* Large brand text */}
        <div className="mb-24">
          <h2 className="text-primary-foreground/10 select-none hover:text-primary-foreground/20 transition-colors duration-700">
            Frostrum<span className="font-serif italic">Vyrk</span>
          </h2>
          <p className="text-primary-foreground/40 text-lg mt-4 max-w-md">
            Ваш шлюз к экстраординарным путешествиям. Исследуйте мир с уверенностью и стилем.
          </p>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-24">
          <div>
            <p className="text-primary-foreground/40 text-xs uppercase tracking-[0.3em] mb-6">Navigate</p>
            <nav className="space-y-4">
              {[
                { label: "Home", href: "/" },
                { label: "Search Flights", href: "/search" },
                { label: "Destinations", href: "/travel-guides" },
                { label: "About", href: "/about" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="block text-primary-foreground/80 hover:text-accent transition-colors editorial-link text-sm"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-primary-foreground/40 text-xs uppercase tracking-[0.3em] mb-6">Resources</p>
            <nav className="space-y-4">
              {[
                { label: "Journal", href: "/blog" },
                { label: "Travel Guides", href: "/travel-guides" },
                { label: "FAQ", href: "/faq" },
                { label: "Support", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="block text-primary-foreground/80 hover:text-accent transition-colors editorial-link text-sm"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-primary-foreground/40 text-xs uppercase tracking-[0.3em] mb-6">Services</p>
            <nav className="space-y-4">
              {[
                { label: "Flybestilling", href: "/services" },
                { label: "Slik fungerer det", href: "/how-it-works" },
                { label: "Spesielle tilbud", href: "/search" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="block text-primary-foreground/80 hover:text-accent transition-colors editorial-link text-sm"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-primary-foreground/40 text-xs uppercase tracking-[0.3em] mb-6">Legal</p>
            <nav className="space-y-4">
              {[
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms of Service", href: "/terms" },
                { label: "Cookie Policy", href: "/cookies" },
                { label: "Sitemap", href: "/sitemap" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="block text-primary-foreground/80 hover:text-accent transition-colors editorial-link text-sm"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-primary-foreground/40 text-xs uppercase tracking-[0.3em] mb-6">Connect</p>
            <nav className="space-y-4">
              {[
                { name: "Instagram", icon: Instagram, url: "#" },
                { name: "Twitter", icon: Twitter, url: "#" },
                { name: "LinkedIn", icon: Linkedin, url: "#" },
                { name: "YouTube", icon: Youtube, url: "#" },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-primary-foreground/80 hover:text-accent transition-all duration-300 group"
                  >
                    <Icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    <span className="text-sm">{item.name}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                )
              })}
            </nav>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-primary-foreground/10 pt-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="flex-1 max-w-xl">
              <p className="text-2xl md:text-3xl font-medium mb-3">
                Subscribe to our{" "}
                <span
                  className="font-serif italic"
                  style={{
                    background: "linear-gradient(135deg, oklch(0.65 0.22 25), oklch(0.8 0.15 40))",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  newsletter
                </span>
              </p>
              <p className="text-primary-foreground/60">
                Получайте эксклюзивные предложения путешествий, путеводители по направлениям и инсайдерские советы прямо в ваш почтовый ящик.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="flex w-full md:w-auto md:flex-1 max-w-md">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 bg-transparent border-b border-primary-foreground/30 text-primary-foreground placeholder:text-primary-foreground/40 px-4 py-4 focus:outline-none focus:border-accent transition-colors"
              />
              <button
                type="submit"
                className="ml-4 px-8 py-4 bg-accent text-accent-foreground text-sm uppercase tracking-wider hover:bg-accent/90 transition-all duration-300 hover:scale-105"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-primary-foreground/10 px-6 md:px-12 lg:px-24 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/40">
          <p>© 2025 FrostrumVyrk. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span>Designed with</span>
            <span className="text-accent">♥</span>
            <span>in Copenhagen</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
