"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Footer } from "@/components/footer"
import { Mail, Lock, AlertCircle } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      // Mock login - In production, use Supabase auth
      if (email && password.length >= 6) {
        // Simulate successful login: persist basic user in localStorage
        const nameRaw = email.split("@")[0] || email
        const name = nameRaw.charAt(0).toUpperCase() + nameRaw.slice(1)
        const user = { name, email }
        try {
          localStorage.setItem("user", JSON.stringify(user))
        } catch (e) {
          // ignore
        }
        router.push("/dashboard")
      } else {
        setError("Skriv inn en gyldig e-post og passord")
      }
    } catch (err) {
      setError("Innlogging mislyktes. Prøv igjen.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main>
      
      <div className="pt-20 pb-12 bg-secondary/50 dark:bg-slate-900/50 min-h-[calc(100vh-200px)]">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
          <div className="premium-card p-8">
            <h1 className="text-3xl font-bold text-foreground mb-2 text-center">Velkommen tilbake</h1>
            <p className="text-center text-muted-foreground mb-8">Logg inn for å få tilgang til bookingene dine</p>

            {/* If user already logged in (mock), show quick account actions */}
            {typeof window !== "undefined" &&
              (localStorage.getItem("user") ? (
                (() => {
                  try {
                    const u = JSON.parse(localStorage.getItem("user") || "null")
                    if (u && u.name) {
                      return (
                        <div className="mb-6 p-4 bg-card/60 rounded-lg">
                          <div className="font-medium">Du er logget inn som <span className="font-bold">{u.name}</span></div>
                          <div className="mt-3 flex gap-3">
                            <Link href="/dashboard" className="px-3 py-2 rounded bg-accent text-accent-foreground">Gå til dashboard</Link>
                            <button
                              onClick={() => { localStorage.removeItem("user"); location.reload() }}
                              className="px-3 py-2 rounded border border-border"
                            >
                              Logg ut
                            </button>
                          </div>
                        </div>
                      )
                    }
                  } catch (e) {
                    // ignore
                  }
                  return null
                })()
              ) : null)}

            {error && (
              <div className="flex gap-3 p-4 bg-destructive/10 border border-destructive rounded-lg mb-6">
                <AlertCircle size={20} className="text-destructive flex-shrink-0" />
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">E-postadresse</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 text-muted-foreground" size={20} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-3 bg-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Passord</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 text-muted-foreground" size={20} />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 bg-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg hover:opacity-90 transition disabled:opacity-50 premium-button"
              >
                {loading ? "Logger inn..." : "Logg inn"}
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-center text-sm text-muted-foreground">
                Har du ikke en konto?{" "}
                <Link href="/signup" className="text-accent hover:opacity-80 transition font-medium">
                  Registrer deg her
                </Link>
              </p>
            </div>

            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg text-xs text-blue-900 dark:text-blue-100">
              Demo credentials: any email + password (6+ chars) works
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
