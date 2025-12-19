export type CookieCategory = "essential" | "analytics" | "marketing" | "preferences"

export const COOKIE_POLICY_URL = "/policy"

export const COOKIE_STORAGE_KEY = "cookie_consent"

export const COOKIE_CATEGORIES: { key: CookieCategory; label: string; description: string }[] = [
  {
    key: "essential",
    label: "Nødvendige",
    description: "Essensielle cookies som kreves for at nettstedet skal fungere korrekt.",
  },
  {
    key: "analytics",
    label: "Analyse",
    description: "Cookies som hjelper oss forstå hvordan brukere benytter nettstedet, for å forbedre tjenesten.",
  },
  {
    key: "marketing",
    label: "Markedsføring",
    description: "Cookies brukt for målrettet markedsføring og levere relevant innhold.",
  },
  {
    key: "preferences",
    label: "Preferanser",
    description: "Cookies som lagrer dine språk- og visningsvalg for bedre brukeropplevelse.",
  },
]

export const DEFAULT_CONSENT: Record<CookieCategory, boolean> = {
  essential: true,
  analytics: false,
  marketing: false,
  preferences: true,
}

export function getStoredConsent(): Record<string, boolean> | null {
  try {
    const raw = localStorage.getItem(COOKIE_STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch (e) {
    return null
  }
}

export function setStoredConsent(consent: Record<string, boolean>) {
  try {
    localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(consent))
  } catch (e) {
    // ignore
  }
}

export function hasConsent(category: CookieCategory) {
  try {
    const raw = localStorage.getItem(COOKIE_STORAGE_KEY)
    if (!raw) return DEFAULT_CONSENT[category]
    const obj = JSON.parse(raw)
    return Boolean(obj[category])
  } catch (e) {
    return DEFAULT_CONSENT[category]
  }
}
