"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, ArrowUpRight } from "lucide-react"

export function AvantGardeNav() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Fixed top bar */}
      <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference">
        <div className="flex items-center justify-between px-6 md:px-12 py-6">
          {/* Logo */}
          <Link href="/" className="relative z-50">
            <span className="text-white text-xl font-medium tracking-tight">
              Frostrum<span className="font-serif italic">Vyrk</span>
            </span>
          </Link>

          {/* Center links - hidden on mobile */}
          <nav className="hidden lg:flex items-center gap-12">
            {["Discover", "Destinations", "Journal", "About"].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                className="text-white text-sm tracking-wide uppercase editorial-link"
              >
                {item}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-6">
            <Link
              href="/search"
              className="hidden md:flex items-center gap-2 text-white text-sm tracking-wide uppercase"
            >
              Book Now
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <button onClick={() => setIsOpen(!isOpen)} className="relative z-50 text-white" aria-label="Toggle menu">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full screen menu overlay */}
      <div
        className={`fixed inset-0 z-40 bg-primary transition-all duration-700 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="h-full flex flex-col justify-center px-6 md:px-12 lg:px-24">
          <nav className="space-y-2">
            {[
              { name: "Home", href: "/" },
              { name: "Search Flights", href: "/search" },
              { name: "Destinations", href: "/travel-guides" },
              { name: "Journal", href: "/blog" },
              { name: "About Us", href: "/about" },
              { name: "Contact", href: "/contact" },
            ].map((item, i) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block group"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="flex items-baseline gap-4 py-3 border-b border-white/10">
                  <span className="text-white/40 text-sm font-mono">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-white text-4xl md:text-6xl lg:text-7xl font-serif italic group-hover:translate-x-4 transition-transform duration-500">
                    {item.name}
                  </span>
                  <ArrowUpRight className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
                </div>
              </Link>
            ))}
          </nav>

          {/* Bottom info */}
          <div className="absolute bottom-12 left-6 md:left-12 lg:left-24 right-6 md:right-12 lg:right-24">
            <div className="flex flex-col md:flex-row justify-between gap-8 text-white/60 text-sm">
              <div>
                <p className="text-white/40 uppercase text-xs tracking-wider mb-2">Contact</p>
                <p>help@frostrumvyrk.com</p>
              </div>
              <div>
                <p className="text-white/40 uppercase text-xs tracking-wider mb-2">Location</p>
                <p>Strandgaten 10, 5013 Bergen</p>
              </div>
              <div>
                <p className="text-white/40 uppercase text-xs tracking-wider mb-2">Follow</p>
                <div className="flex gap-4">
                  <span className="editorial-link cursor-pointer">Instagram</span>
                  <span className="editorial-link cursor-pointer">Twitter</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
