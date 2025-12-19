export default function PolicyPage() {
  return (
    <div className="p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-foreground mb-4">Personvernregler</h1>

        <p className="text-muted-foreground mb-6">Vi respekterer ditt personvern og forplikter oss til å beskytte og behandle dine personopplysninger på en trygg, rettferdig og lovlig måte. Denne personvernreglene beskriver hvilke opplysninger vi samler inn, hvordan vi bruker dem, hvilke rettigheter du har, og hvordan du kan kontakte oss angående behandling av dine data.</p>

        <section className="premium-card p-6">
          <h2 className="text-xl font-semibold mb-3">1. Hvem er behandlingsansvarlig</h2>
          <p className="text-sm text-muted-foreground">Behandlingsansvarlig for personopplysninger som samles inn via denne tjenesten er [Firmanavn] (org.nr. [nummer]). Kontaktinformasjon: [adresse], e-post: [kontakt@eksempel.no], telefon: [telefonnummer].</p>
        </section>

        <section className="premium-card p-6 mt-6">
          <h2 className="text-xl font-semibold mb-3">2. Hvilke data vi samler</h2>
          <div className="text-sm text-muted-foreground">Vi kan samle inn følgende typer opplysninger:
            <ul className="list-disc ml-6 mt-2">
              <li>Kontaktinformasjon: navn, e-postadresse, telefonnummer og postadresse.</li>
              <li>Brukerkontoopplysninger: brukernavn, passord (lagret sikkert) og preferanser.</li>
              <li>Transaksjonsdata: bestillinger, betalingsinformasjon (som behandles av en tredjepart), reiseinformasjon knyttet til bestillinger.</li>
              <li>Bruksdata: IP-adresse, enhetstype, nettleser, henvisningsside, tidspunkt og sider besøkt.</li>
              <li>Kommunikasjonsdata: henvendelser til kundeservice, anmeldelser og tilbakemeldinger.</li>
            </ul>
          </div>
        </section>

        <section className="premium-card p-6 mt-6">
          <h2 className="text-xl font-semibold mb-3">3. Formål og rettslig grunnlag</h2>
          <div className="text-sm text-muted-foreground">Vi behandler dine data for følgende formål og med disse rettsgrunnlagene:
            <ul className="list-disc ml-6 mt-2">
              <li>Levere og administrere Tjenestene (kontraktsgrunnlag).</li>
              <li>Behandle betalinger og bestillinger (kontraktsgrunnlag).</li>
              <li>Kommunisere med deg om bestillinger, endringer og kundeservice (kontraktsgrunnlag eller legitim interesse).</li>
              <li>Forbedre og analysere Tjenestene, inkludert feilretting, testing og optimalisering (legitim interesse).</li>
              <li>Samsvar med juridiske forpliktelser, for eksempel regnskaps- og bokføringskrav (rettslig forpliktelse).</li>
              <li>Markedsføring og profilering, dersom du har gitt samtykke (samtykke).</li>
            </ul>
          </div>
        </section>

        <section className="premium-card p-6 mt-6">
          <h2 className="text-xl font-semibold mb-3">4. Cookies og lignende teknologier</h2>
          <p className="text-sm text-muted-foreground">Vi bruker informasjonskapsler (cookies) og lignende teknologier for å gi funksjonalitet, analysere bruk og skreddersy innhold. Noen cookies er nødvendige for tjenestens tekniske funksjon, mens andre brukes til analyser og markedsføring. Du kan styre cookie-innstillinger via nettleseren eller vårt cookie-samtykkesystem.</p>
        </section>

        <section className="premium-card p-6 mt-6">
          <h2 className="text-xl font-semibold mb-3">5. Deling av data og behandlere</h2>
          <div className="text-sm text-muted-foreground">Vi kan dele personopplysninger med følgende kategorier av mottakere:
            <ul className="list-disc ml-6 mt-2">
              <li>Tjenesteleverandører som behandler data på våre vegne (f.eks. betalingsleverandører, hosting, CRM, kundeserviceverktøy).</li>
              <li>Tredjepartsleverandører knyttet til bestillinger (f.eks. flyselskaper, hoteller og transportører) hvor deling er nødvendig for å oppfylle avtalen.</li>
              <li>Offentlige myndigheter når det kreves ved lov eller rettsordre.</li>
            </ul>
            Vi krever at alle databehandlere implementerer tilstrekkelige tekniske og organisatoriske tiltak for å beskytte personopplysningene og følger våre instruksjoner.
          </div>
        </section>

        <section className="premium-card p-6 mt-6">
          <h2 className="text-xl font-semibold mb-3">6. Overføring utenfor EU/EØS</h2>
          <p className="text-sm text-muted-foreground">Dersom vi overfører personopplysninger til land utenfor EU/EØS, sikrer vi et tilstrekkelig beskyttelsesnivå ved bruk av standard kontraktsklausuler, adekvansbeslutninger eller andre egnede garantier i samsvar med gjeldende personvernlovgivning.</p>
        </section>

        <section className="premium-card p-6 mt-6">
          <h2 className="text-xl font-semibold mb-3">7. Lagringstid</h2>
          <p className="text-sm text-muted-foreground">Vi lagrer personopplysninger så lenge det er nødvendig for formålene de ble samlet inn for, med mindre lengre lagring er nødvendig for å oppfylle lovpålagte krav eller for forsvar av rettskrav. Kriteriene for fastsettelse av lagringstid inkluderer formål, lovpålagte krav og berettigede interesser.</p>
        </section>

        <section className="premium-card p-6 mt-6">
          <h2 className="text-xl font-semibold mb-3">8. Dine rettigheter</h2>
          <div className="text-sm text-muted-foreground">Avhengig av gjeldende lovgivning kan du ha følgende rettigheter:
            <ul className="list-disc ml-6 mt-2">
              <li>Innsyn i hvilke personopplysninger vi behandler om deg.</li>
              <li>Krav om retting av uriktige opplysninger.</li>
              <li>Krav om sletting (retten til å bli glemt) i visse tilfeller.</li>
              <li>Krav om begrensning av behandling.</li>
              <li>Rett til å protestere mot behandling basert på legitim interesse eller direkte markedsføring.</li>
              <li>Rett til dataportabilitet i de tilfeller det er aktuelt.</li>
              <li>Rett til å trekke tilbake samtykke når behandlingen er basert på samtykke.</li>
            </ul>
            For å utøve dine rettigheter, kontakt oss på e-postadressen oppgitt ovenfor. Vi kan kreve rimelige sikkerhetstiltak for å verifisere din identitet før vi etterkommer forespørsler.
          </div>
        </section>

        <section className="premium-card p-6 mt-6">
          <h2 className="text-xl font-semibold mb-3">9. Sikkerhet</h2>
          <p className="text-sm text-muted-foreground">Vi implementerer tekniske og organisatoriske sikkerhetstiltak for å beskytte personopplysninger mot tap, misbruk eller uautorisert tilgang. Selv om vi benytter rimelige tiltak, kan ingen løsning garantere full sikkerhet.</p>
        </section>

        <section className="premium-card p-6 mt-6">
          <h2 className="text-xl font-semibold mb-3">10. Barn og mindreårige</h2>
          <p className="text-sm text-muted-foreground">Tjenestene er ikke rettet mot barn under den lovpålagte alderen uten samtykke fra foresatte. Vi ber om at foresatte kontakter oss dersom de mener at vi utilsiktet har samlet inn personopplysninger om et barn, slik at vi kan slette informasjonen.</p>
        </section>

        <section className="premium-card p-6 mt-6">
          <h2 className="text-xl font-semibold mb-3">11. Endringer i personvernreglene</h2>
          <p className="text-sm text-muted-foreground">Vi kan oppdatere denne personvernreglene. Ved vesentlige endringer vil vi varsle deg i forkant eller når dette er praktisk. Din fortsatte bruk av Tjenestene etter endringer innebærer aksept av den oppdaterte personvernreglene.</p>
        </section>

        <p className="text-xs text-muted-foreground mt-6">For spørsmål om personvern eller for å utøve dine rettigheter, kontakt oss på [kontakt@eksempel.no]. Denne teksten er ment som en omfattende mal; vurder juridisk gjennomgang for tilpasning til din virksomhet og gjeldende lovgivning.</p>
      </div>
    </div>
  )
}

