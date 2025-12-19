"use client"
import Link from "next/link"

export function HeroSection() {
  return (
    <div className="relative w-full overflow-hidden pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Dominant Typography */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="accent-line"></div>
                <span className="text-sm font-semibold text-accent uppercase tracking-widest">Reiser redefinert</span>
              </div>

              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-none text-balance">
                <Link href="/travel-guides" className="inline-block text-white">
                  Utforsk
                </Link>
                <br />
                <span className="text-foreground">Uten</span>
                <br />
                <span className="text-accent">Grenser</span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl font-light">
                Oppdag verdens mest ekstraordinære destinasjoner med personlige anbefalinger, eksklusive partnerskaper og intelligent prissetting. Hver reise forteller en historie.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/search"
                className="px-8 py-4 rounded-lg bg-foreground text-background font-bold text-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                Begynn utforsking
              </Link>
              <Link
                href="/travel-guides"
                className="px-8 py-4 rounded-lg border-2 border-foreground text-foreground font-bold hover:bg-foreground/5 transition-all"
              >
                Les historier
              </Link>
            </div>
          </div>

          {/* Right: Stats & Quick Facts */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="text-xs font-semibold text-accent uppercase tracking-wider">Betrodd verden over</div>
                <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
                  2,5M<span className="text-accent">+</span>
                </div>
                <p className="text-muted-foreground">reisende har funnet sin perfekte reise</p>
              </div>

              <div className="editorial-divider"></div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-5xl font-bold text-white">450<span className="text-accent">+</span></div>
                  <p className="text-sm text-muted-foreground mt-2">Globale destinasjoner</p>
                </div>
                <div>
                  <div className="text-5xl font-bold text-white">$2B<span className="text-accent">+</span></div>
                  <p className="text-sm text-muted-foreground mt-2">Sparst sammen</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-border"></div>
    </div>
  )
}
