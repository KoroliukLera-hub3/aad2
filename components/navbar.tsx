"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname, useRouter } from "next/navigation"
import { Menu, X, ArrowUpRight, ChevronDown, User, LogOut } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [user, setUser] = useState<{ name: string; email: string } | null>(null)
  const [accountOpen, setAccountOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const pathname = usePathname()
  const isHome = pathname === "/"
  const router = useRouter()
  const accountRef = useRef<HTMLDivElement | null>(null)
  const closeTimeoutRef = useRef<number | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    try {
      const raw = localStorage.getItem("user")
      if (raw) setUser(JSON.parse(raw))
    } catch (e) {
      setUser(null)
    }
  }, [])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountOpen(false)
      }
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current)
        closeTimeoutRef.current = null
      }
    }
  }, [])

  const openDropdownWithClear = (name: string) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
    setOpenDropdown(name)
  }

  const scheduleCloseDropdown = (delay = 300) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current)
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenDropdown(null)
      closeTimeoutRef.current = null
    }, delay) as unknown as number
  }

  const logout = () => {
    localStorage.removeItem("user")
    setUser(null)
    setAccountOpen(false)
    router.push("/")
  }

  const headerClass = `${
    scrolled || !isHome
      ? "sticky top-0 left-0 right-0 z-50 transition-all duration-300 bg-background/80 backdrop-blur-md border-b border-border py-4"
      : "absolute top-0 left-0 right-0 z-50 transition-all duration-300 bg-transparent py-6 text-white"
  }`

  const linkClass = `text-sm font-medium tracking-wide uppercase hover:text-accent transition-colors editorial-link ${
    scrolled || !isHome ? "text-foreground" : "text-white"
  }`

  const logoClass = `text-xl font-bold tracking-tight ${
    scrolled || !isHome ? "text-foreground" : "text-white"
  }`

  const exploreLinks = [
    { name: "Destinasjoner", href: "/travel-guides" },
    { name: "Reiseguider", href: "/travel-guides" },
    { name: "Journal", href: "/blog" },
  ]

  const planLinks = [
    { name: "Søk", href: "/search" },
    { name: "Tjenester", href: "/services" },
    { name: "Hvordan det fungerer", href: "/how-it-works" },
  ]

  const supportLinks = [
    { name: "FAQ", href: "/faq" },
    { name: "Kontakt", href: "/contact" },
  ]

  return (
    <>
      <header className={headerClass}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <Link href="/" className={`relative z-50 group ${logoClass}`}>
              <Image src="/images/logo.webp" alt="FrostrumVyrk" width={160} height={40} className="object-contain" />
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              <div
                className="relative"
                onMouseEnter={() => openDropdownWithClear("explore")}
                onMouseLeave={() => scheduleCloseDropdown()}
              >
                <button
                  onClick={() => setOpenDropdown((s) => (s === "explore" ? null : "explore"))}
                  className={`${linkClass} flex items-center gap-2`}
                >
                  Utforsk <ChevronDown className="w-4 h-4" />
                </button>

                {openDropdown === "explore" && (
                  <div className="absolute mt-3 w-56 bg-card border border-border rounded-lg shadow-lg py-2 z-50">
                    {exploreLinks.map((l) => (
                      <Link key={l.href} href={l.href} className="block px-4 py-2 text-sm text-muted-foreground hover:bg-card/80">
                        {l.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div
                className="relative"
                onMouseEnter={() => openDropdownWithClear("plan")}
                onMouseLeave={() => scheduleCloseDropdown()}
              >
                <button onClick={() => setOpenDropdown((s) => (s === "plan" ? null : "plan"))} className={`${linkClass} flex items-center gap-2`}>
                  Planlegg <ChevronDown className="w-4 h-4" />
                </button>
                {openDropdown === "plan" && (
                  <div className="absolute mt-3 w-60 bg-card border border-border rounded-lg shadow-lg py-2 z-50">
                    {planLinks.map((l) => (
                      <Link key={l.href} href={l.href} className="block px-4 py-2 text-sm text-muted-foreground hover:bg-card/80">
                        {l.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div
                className="relative"
                onMouseEnter={() => openDropdownWithClear("support")}
                onMouseLeave={() => scheduleCloseDropdown()}
              >
                <button onClick={() => setOpenDropdown((s) => (s === "support" ? null : "support"))} className={`${linkClass} flex items-center gap-2`}>
                  Støtte <ChevronDown className="w-4 h-4" />
                </button>
                {openDropdown === "support" && (
                  <div className="absolute mt-3 w-44 bg-card border border-border rounded-lg shadow-lg py-2 z-50">
                    {supportLinks.map((l) => (
                      <Link key={l.href} href={l.href} className="block px-4 py-2 text-sm text-muted-foreground hover:bg-card/80">
                        {l.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <a href="/travel-guides#top" className={linkClass}>
                Ankere
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-6 whitespace-nowrap">
            <Link
              href="/services"
              className={`hidden md:inline-block text-sm font-medium hover:text-accent transition ${
                scrolled || !isHome ? "text-muted-foreground" : "text-white/80"
              }`}
            >
              Tjenester
            </Link>

            <Link
              href="/faq"
              className={`hidden md:inline-block text-sm font-medium hover:text-accent transition ${
                scrolled || !isHome ? "text-muted-foreground" : "text-white/80"
              }`}
            >
              FAQ
            </Link>

            <Link
              href="/contact"
              className={`hidden md:inline-block text-sm font-medium hover:text-accent transition ${
                scrolled || !isHome ? "text-muted-foreground" : "text-white/80"
              }`}
            >
              Kontakt
            </Link>

            <Link
              href="/search"
              className={`hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all hover:scale-105 ${
                scrolled || !isHome
                  ? "bg-foreground text-background hover:bg-accent hover:text-white"
                  : "bg-white text-black hover:bg-accent hover:text-white"
              }`}
            >
              Bestill nå
            </Link>

            <div className="relative" ref={accountRef}>
              {user ? (
                <button
                  onClick={() => setAccountOpen((s) => !s)}
                  className="flex items-center gap-3 px-4 py-2 rounded-full bg-card/70 text-sm font-medium hover:bg-card/90 transition"
                >
                  <User size={16} />
                  <span className="hidden md:inline">{user.name}</span>
                  <ChevronDown size={16} />
                </button>
              ) : (
                <Link href="/login" className="px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-medium hover:opacity-90 transition">
                  Logg inn
                </Link>
              )}

              {accountOpen && user && (
                <div className="absolute right-0 mt-3 w-56 bg-card border border-border rounded-lg shadow-lg p-3">
                  <div className="mb-2 text-sm text-muted-foreground">Innlogget som</div>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="font-semibold">{user.name}</div>
                      <div className="text-xs text-muted-foreground">{user.email}</div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Link href="/dashboard" className="text-sm px-3 py-2 rounded hover:bg-card/80">Min konto</Link>
                    <Link href="/dashboard/bookings" className="text-sm px-3 py-2 rounded hover:bg-card/80">Mine bestillinger</Link>
                    <Link href="/dashboard/profile" className="text-sm px-3 py-2 rounded hover:bg-card/80">Innstillinger</Link>
                    <button onClick={logout} className="flex items-center gap-2 text-sm px-3 py-2 rounded hover:bg-card/80">
                      <LogOut size={16} /> Logg ut
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => setIsOpen((s) => !s)}
              className={`lg:hidden relative z-50 ${scrolled || !isHome ? "text-foreground" : "text-white"}`}
              aria-label="Open menu"
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 bg-background transition-all duration-500 ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}>
        <div className="h-full flex flex-col justify-center px-8">
          <nav className="space-y-6">
            {[
              { name: "Hjem", href: "/" },
              { name: "Søk flyreiser", href: "/search" },
              { name: "Destinasjoner", href: "/travel-guides" },
              { name: "Journal", href: "/blog" },
              { name: "Kontrollpanel", href: "/dashboard" },
              { name: "Kontakt", href: "/contact" },
              { name: "FAQ", href: "/faq" },
              { name: "Vilkår", href: "/terms" },
              { name: "Personvern", href: "/policy" },
            ].map((item) => (
              <Link key={item.name} href={item.href} onClick={() => setIsOpen(false)} className="block text-2xl font-medium text-foreground hover:text-accent transition-colors">
                {item.name}
              </Link>
            ))}

            <div className="pt-6 border-t border-border">
              {user ? (
                <div className="space-y-3">
                  <div className="font-semibold">Hei, {user.name}</div>
                  <Link href="/dashboard" className="block">Gå til dashboard</Link>
                  <button onClick={logout} className="block text-left">Logg ut</button>
                </div>
              ) : (
                <div className="space-y-3">
                  <Link href="/login" className="block">Logg inn</Link>
                  <Link href="/signup" className="block">Registrer deg</Link>
                </div>
              )}
            </div>
          </nav>
        </div>
      </div>
    </>
  )
}