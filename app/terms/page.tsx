"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Separator } from "@/components/ui/separator"

export default function TermsPage() {
  return (
    <main className="bg-background min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-24 px-6 md:px-12 max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-accent mb-4">Juridisk informasjon</p>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Vilkår for bruk</h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
            Vennligst les disse vilkårene nøye før du bruker tjenestene til FrostrumVyrk. 
            Disse vilkårene regulerer ditt forhold til oss og definerer rammene for våre reisetjenester.
          </p>
          <p className="text-sm text-muted-foreground mt-4">
            Sist oppdatert: 20. januar 2025
          </p>
        </div>

        <Separator className="mb-12" />

        {/* Content */}
        <div className="space-y-12 text-foreground/90">
          
          {/* Section 1 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">1. Innledning og aksept av vilkår</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Velkommen til FrostrumVyrk («vi», «oss» eller «vår»). Disse brukervilkårene («Vilkårene») utgjør en juridisk bindende avtale mellom deg («Brukeren», «du») og FrostrumVyrk vedrørende din tilgang til og bruk av vårt nettsted, våre applikasjoner og våre concierge-tjenester (samlet omtalt som «Tjenestene»).
              </p>
              <p>
                Ved å få tilgang til, bla gjennom eller bruke Tjenestene, erkjenner du at du har lest, forstått og godtar å være bundet av disse Vilkårene, samt vår Personvernerklæring. Dersom du ikke godtar disse Vilkårene, har du ikke rett til å bruke Tjenestene og må umiddelbart avslutte bruken.
              </p>
              <p>
                Hvis du bruker Tjenestene på vegne av en organisasjon eller juridisk enhet, bekrefter og garanterer du at du har fullmakt til å binde nevnte enhet til disse Vilkårene.
              </p>
            </div>
          </section>

          {/* Section 2 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">2. Vår rolle som formidler</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                <strong>2.1. Agenturstatus:</strong> FrostrumVyrk opptrer utelukkende som en mellommann (agent) mellom deg og tredjepartsleverandører av reisetjenester, inkludert men ikke begrenset til flyselskaper, hoteller, forsikringsselskaper og transportører («Leverandørene»).
              </p>
              <p>
                <strong>2.2. Ingen transportøransvar:</strong> Vi tilbyr ikke egne transporttjenester og fungerer ikke som et flyselskap. Din kontrakt for flyreisen eller oppholdet inngås direkte mellom deg og den aktuelle Leverandøren. Leverandørens egne vilkår og betingelser (transportvilkår) vil gjelde i tillegg til disse Vilkårene.
              </p>
              <p>
                <strong>2.3. Informasjonsnøyaktighet:</strong> Informasjon om flytider, priser, seter og tilgjengelighet på vår plattform er basert på data levert av Leverandørene. Selv om vi tilstreber høyeste nøyaktighet, kan vi ikke garantere at all informasjon til enhver tid er fullstendig eller feilfri.
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">3. Bestilling og reservasjoner</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                <strong>3.1. Reservasjonsprosess:</strong> Vår plattform benytter en "reserver nå, bekreft senere"-modell. En reservasjon gjort på plattformen utgjør en forespørsel om booking og garanterer ikke umiddelbar utstedelse av billett før endelig bekreftelse og betaling er gjennomført via vår concierge-tjeneste.
              </p>
              <p>
                <strong>3.2. Prisendringer:</strong> Flypriser er dynamiske og styres av flyselskapene. Prisen indikert ved reservasjonstidspunktet er gyldig i en begrenset periode (vanligvis 24 timer). Vi forbeholder oss retten til å informere om eventuelle prisendringer før endelig billettutstedelse.
              </p>
              <p>
                <strong>3.3. Navn og detaljer:</strong> Det er ditt fulle ansvar å sikre at alle navn (som i passet), datoer og reisedetaljer er korrekte ved bestilling. FrostrumVyrk er ikke ansvarlig for kostnader som påløper grunnet feilstavinger eller feilaktig informasjon gitt av Brukeren.
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">4. Betaling og gebyrer</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                <strong>4.1. Betalingsforpliktelse:</strong> Ved å bekrefte en reservasjon via vår concierge, forplikter du deg til å betale den totale prisen, inkludert alle skatter, avgifter og våre servicegebyrer.
              </p>
              <p>
                <strong>4.2. Servicegebyrer:</strong> FrostrumVyrk kan belaste et servicegebyr for formidling og concierge-tjenester. Dette gebyret er ikke refunderbart, selv om flyreisen senere kanselleres eller endres av deg eller flyselskapet, med mindre annet følger av preseptorisk lovgivning.
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">5. Avbestilling, endringer og refusjon</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                <strong>5.1. Leverandørens regler:</strong> Muligheten til å endre eller kansellere en flybillett, samt vilkårene for refusjon, styres utelukkende av flyselskapets billettregler (Fare Rules). Mange billigbilletter og kampanjepriser er ikke refunderbare og kan ikke endres.
              </p>
              <p>
                <strong>5.2. Vår assistanse:</strong> Vi bistår gjerne med endringer eller refusjonskrav mot et administrasjonsgebyr. Vi kan imidlertid ikke overstyre flyselskapets regler.
              </p>
              <p>
                <strong>5.3. No-Show:</strong> Hvis du ikke møter opp til avgang (No-Show), kan flyselskapet kansellere hele reiseruten, inkludert returreisen, uten refusjon.
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">6. Pass, visum og helsekrav</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Det er ditt eget ansvar å undersøke og oppfylle alle krav til pass, visum, innreisetillatelser og helse (inkludert vaksinasjoner) for alle land du reiser til eller gjennom (transitt). FrostrumVyrk påtar seg intet ansvar hvis du blir nektet ombordstigning eller innreise fordi du mangler nødvendige dokumenter.
              </p>
            </div>
          </section>

          {/* Section 7 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">7. Ansvarsbegrensning</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p className="uppercase text-xs font-bold tracking-widest text-foreground/50">Viktig juridisk merknad</p>
              <p>
                I den grad det er tillatt i henhold til gjeldende lov, skal FrostrumVyrk, dets ledere, ansatte og partnere ikke holdes ansvarlig for:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Skader, tap, ulykker, forsinkelser eller uregelmessigheter som skyldes handlinger eller forsømmelser fra tredjepartsleverandører (f.eks. flykanselleringer, tapt bagasje).</li>
                <li>Indirekte tap, følgeskader eller tap av fortjeneste som oppstår ved bruk av våre Tjenester.</li>
                <li>Feil i informasjonen som vises på plattformen som skyldes tekniske feil hos dataleverandører.</li>
                <li>Force Majeure-hendelser, inkludert værforhold, streik, pandemier, politisk uro eller naturkatastrofer som påvirker reisen.</li>
              </ul>
            </div>
          </section>

          {/* Section 8 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">8. Immaterielle rettigheter</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Alt innhold på dette nettstedet, inkludert tekst, grafikk, logoer, ikoner, bilder og programvare, tilhører FrostrumVyrk eller våre innholdsleverandører og er beskyttet av norske og internasjonale opphavsrettslover. Uautorisert bruk, reproduksjon eller distribusjon av innholdet er strengt forbudt.
              </p>
            </div>
          </section>

          {/* Section 9 */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">9. Lovvalg og verneting</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Disse Vilkårene skal tolkes i samsvar med norsk lov. Enhver tvist som oppstår i forbindelse med disse Vilkårene eller bruk av Tjenestene, skal underlegges Oslo tingrett som eksklusivt verneting, med mindre annet følger av ufravikelig forbrukerlovgivning.
              </p>
            </div>
          </section>

          {/* Contact Box */}
          <div className="mt-16 p-8 bg-secondary/30 rounded-2xl border border-border">
            <h3 className="text-xl font-bold mb-4">Har du spørsmål om vilkårene?</h3>
            <p className="text-muted-foreground mb-6">
              Vårt juridiske team og kundeservice er tilgjengelig for å klargjøre eventuelle spørsmål du måtte ha angående disse vilkårene.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 text-sm font-medium">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent"></span>
                E-post: legal@frostrumvyrk.com
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent"></span>
                Adresse: Aviation Boulevard 123, Oslo, Norge
              </span>
            </div>
          </div>

          <p className="text-xs text-muted-foreground/60 mt-12 text-center max-w-2xl mx-auto">
            Ansvarsfraskrivelse: Denne teksten er en oversettelse og tilpasning for informasjonsformål. Selv om vi tilstreber juridisk nøyaktighet, anbefales det alltid å konsultere med juridisk rådgiver for spesifikke forretningsbehov.
          </p>

        </div>
      </div>
      
      <Footer />
    </main>
  )
}