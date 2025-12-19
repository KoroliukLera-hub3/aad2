import type { Metadata } from "next"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { Users, Globe, Award } from "lucide-react"

export const metadata: Metadata = {
  title: "Om oss — FrostrumVyrk",
  description:
    "FrostrumVyrk — kuraterte reiser med klare priser og ekte menneskelig støtte. Les mer om vår tilnærming, team og verdier.",
  keywords: ["reise", "fly", "FrostrumVyrk", "booking", "kundeservice", "bærekraft"],
  openGraph: {
    title: "Om FrostrumVyrk — kuraterte reiser",
    description:
      "Vi kombinerer menneskelig service med smarte søk for å finne de beste reisealternativene — uten skjulte gebyrer.",
    siteName: "FrostrumVyrk",
    type: "website",
    images: ["/images/logo.webp"],
    url: "/about",
  },
  twitter: {
    title: "Om FrostrumVyrk",
    card: "summary_large_image",
    images: ["/images/logo.webp"],
  },
}

export default function AboutPage() {
  return (
    <main>
      <section className="relative bg-gradient-to-b from-background/60 via-background to-transparent pt-24 pb-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4">Om FrostrumVyrk</h1>
              <p className="text-lg text-muted-foreground mb-6 max-w-2xl">
                Kuratert reiseopplevelse — klare priser, menneskelig service og teknikk som finner de beste rutene
                for deg. Vi kombinerer nordisk enkelhet med en verdensomspennende rekkevidde.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/search"
                  className="inline-flex items-center gap-3 px-6 py-3 bg-primary text-white rounded-md font-semibold shadow hover:opacity-95"
                >
                  Finn flyvninger
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-3 px-6 py-3 border border-input rounded-md">
                  Kontakt oss
                </Link>
              </div>
            </div>

            {/* Image removed as requested; text column remains full-width on small screens */}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {[
            {
              icon: Users,
              title: "Vår misjon",
              description:
                "Gjøre reiseplanlegging enkel, trygg og inspirerende. Vi hjelper deg å finne reiser som betyr noe — uten skjulte gebyrer.",
            },
            {
              icon: Globe,
              title: "Globalt nettverk",
              description: "Søker gjennom hundrevis av flyselskaper og samarbeidspartnere for å finne de beste rutene og prisene.",
            },
            {
              icon: Award,
              title: "Kvalitet & omtanke",
              description: "Personlig support, bærekraftige valg og fokus på detaljer i hver reservasjon.",
            },
          ].map((item, idx) => {
            const Icon = item.icon
            return (
              <div key={idx} className="premium-card p-8 text-center">
                <Icon className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            )
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start mb-12">
          <div className="premium-card p-10">
            <h2 className="text-2xl font-bold mb-4">Vår historie</h2>
            <p className="text-foreground leading-relaxed mb-4">
              FrostrumVyrk ble startet i 2020 av et lite team som var lei av kompleksiteten i flybestillinger. Vi ønsket
              et produkt som var vakkert, raskt og som ga folk trygghet når de booket. I dag hjelper vi millioner av
              reisende med personlige anbefalinger og konkurransedyktige priser.
            </p>
            <p className="text-foreground leading-relaxed">
              Vår tilnærming kombinerer menneskelig service med data og smarte søk — resultatet er bedre valg for deg
              og mindre tid brukt på planlegging.
            </p>
          </div>

          <div className="p-10">
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-muted p-6 rounded-lg text-center">
                <div className="text-2xl font-bold">300+</div>
                <div className="text-sm text-muted-foreground">Flyselskaper</div>
              </div>
              <div className="bg-muted p-6 rounded-lg text-center">
                <div className="text-2xl font-bold">2M+</div>
                <div className="text-sm text-muted-foreground">Reisende hjulpet</div>
              </div>
            </div>

            <div className="premium-card p-6">
              <h3 className="font-semibold mb-2">Vårt team</h3>
              <p className="text-sm text-muted-foreground">
                Et lite, dedikert team av produktfolk, designere og reiseeksperter som brenner for gode opplevelser.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Klar for neste reise?</h2>
          <Link href="/search" className="inline-block px-8 py-3 bg-accent text-white rounded-md font-semibold">
            Søk etter fly nå
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
