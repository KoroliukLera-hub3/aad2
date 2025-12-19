import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import ChatWidget from "@/components/chat-widget" // fixed import path to match lowercase filename
import { Navbar } from "@/components/navbar"
import CookieConsent from "@/components/cookie-consent"

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
})

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700", "800", "900"],
})

export const metadata: Metadata = {
  title: "FrostrumVyrk — Kuraterte reiser & enkel flybooking",
  description:
    "FrostrumVyrk — kuraterte reiser med klare priser, personlig service og bærekraftige valg. Finn, sammenlign og bestill fly raskt og trygt.",
  keywords: ["reise", "fly", "booking", "FrostrumVyrk", "søk fly", "kundeservice", "bærekraft"],
  generator: "behance",
  openGraph: {
    title: "FrostrumVyrk — Kuraterte reiser",
    description:
      "Vi kombinerer menneskelig service og smarte søk for å finne de beste reisealternativene uten skjulte gebyrer.",
    siteName: "FrostrumVyrk",
    type: "website",
    images: [
      {
        url: "/images/logo.webp",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FrostrumVyrk — Kuraterte reiser",
    description:
      "Kombinerer menneskelig service med smarte søk for bedre reisevalg. Finn og bestill fly uten skjulte gebyrer.",
    images: ["/images/logo.webp"],
  },
  icons: {
    icon: [
      {
        url: "/images/logo.webp",
        type: "image/webp",
      },
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="no" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased selection:bg-accent selection:text-accent-foreground">
        <Navbar />
        <main className="pt-0">
          {children}
        </main>
        <ChatWidget />
        <CookieConsent />
        <Analytics />
      </body>
    </html>
  )
}
