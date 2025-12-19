"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { COOKIE_CATEGORIES, COOKIE_POLICY_URL, COOKIE_STORAGE_KEY, DEFAULT_CONSENT, getStoredConsent, setStoredConsent } from "@/utils/cookies"

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)
  const [consent, setConsent] = useState<Record<string, boolean>>(DEFAULT_CONSENT)
  const [openSettings, setOpenSettings] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(COOKIE_STORAGE_KEY)
      if (!raw) {
        setVisible(true)
        setConsent(DEFAULT_CONSENT)
      } else {
        setConsent(JSON.parse(raw))
        setVisible(false)
      }
    } catch (e) {
      setVisible(true)
    }
  }, [])

  const acceptAll = () => {
    const allTrue = COOKIE_CATEGORIES.reduce((acc, c) => ({ ...acc, [c.key]: true }), {} as Record<string, boolean>)
    setConsent(allTrue)
    setStoredConsent(allTrue)
    setVisible(false)
  }

  const rejectNonEssential = () => {
    const obj: Record<string, boolean> = { ...(DEFAULT_CONSENT as Record<string, boolean>) }
    // keep only essential true, others false
    Object.keys(obj).forEach((k) => {
      if (k !== "essential") obj[k] = false
    })
    setConsent(obj)
    setStoredConsent(obj)
    setVisible(false)
  }

  const toggleCategory = (key: string) => {
    const next = { ...consent, [key]: !consent[key] }
    setConsent(next)
  }

  const saveSettings = () => {
    setStoredConsent(consent)
    setOpenSettings(false)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed inset-x-4 bottom-6 z-50">
      <div className="max-w-4xl mx-auto bg-card border border-border rounded-lg shadow-lg p-5 lg:p-6 flex flex-col lg:flex-row items-start gap-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-2">Vi bruker cookies</h3>
          <p className="text-sm text-muted-foreground mb-3">Vi og våre partnere bruker cookies for å gi deg en bedre opplevelse, analysere trafikk og vise relevant innhold. Les mer i vår <Link href={COOKIE_POLICY_URL} className="underline text-accent">Personvernregler</Link>.</p>

          {!openSettings ? (
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <button onClick={acceptAll} className="px-4 py-2 bg-accent text-accent-foreground rounded-md font-semibold">Aksepter alle</button>
              <button onClick={rejectNonEssential} className="px-4 py-2 bg-transparent border border-border rounded-md text-sm">Avslå ikke-essensielle</button>
              <button onClick={() => setOpenSettings(true)} className="ml-auto text-sm text-muted-foreground underline">Administrer innstillinger</button>
            </div>
          ) : (
            <div className="space-y-3">
              {COOKIE_CATEGORIES.map((c) => (
                <div key={c.key} className="flex items-center justify-between gap-4">
                  <div>
                    <div className="font-medium">{c.label}</div>
                    <div className="text-xs text-muted-foreground">{c.description}</div>
                  </div>
                  <div>
                    {c.key === "essential" ? (
                      <span className="text-xs text-muted-foreground">Nødvendig</span>
                    ) : (
                      <label className="inline-flex items-center cursor-pointer">
                        <input type="checkbox" checked={Boolean(consent[c.key])} onChange={() => toggleCategory(c.key)} className="sr-only" />
                        <span className={`w-10 h-6 inline-block rounded-full transition-colors ${consent[c.key] ? "bg-accent" : "bg-border"}`}></span>
                      </label>
                    )}
                  </div>
                </div>
              ))}

              <div className="flex gap-3 pt-2">
                <button onClick={saveSettings} className="px-4 py-2 bg-accent text-accent-foreground rounded-md font-semibold">Lagre</button>
                <button onClick={() => setOpenSettings(false)} className="px-4 py-2 border border-border rounded-md">Avbryt</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
