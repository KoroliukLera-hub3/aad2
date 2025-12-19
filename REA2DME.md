# FrostrumVyrk - Premium Flybestilling MVP

En profesjonell, produksjonsklar flybestillingsplattform bygget med Next.js 16, Tailwind CSS, TypeScript og Supabase.

## Funksjoner

- **Hjemmeside**: Helsektion med søkwidget, funksjonsgitter, populære destinasjoner
- **Flysøk**: Avansert filtrering etter pris, flyselskaper, stopp og avgangstid
- **Flydetaljer**: Omfattende flyinformasjon med faner for anlegg, bagasje og faregler
- **Checkout-flyt**: 3-trinns bookingprosess (passasjerdetaljer, tillegg, betaling)
- **Bruker-dashboard**: Personlige bookinger, profilbehandling og reisehistorikk
- **Autentisering**: Pålogging/registrering med sikker sesjonbehandling
- **Responsivt design**: Mobil-først, fullt responsivt på alle enheter
- **Premium UI**: Glassmorfisme-effekter, gradientaksjenter, luksusestetikk

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4 med egendefinert tema
- **Database**: Supabase (PostgreSQL)
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React
- **State**: React Context + custom hooks
- **Language**: TypeScript

## Å komme i gang

### 1. Installer avhengigheter

```bash
npm install
# eller
yarn install
```

### 2. Angi miljøvariabler

Opprett en `.env.local` fil med:

```
NEXT_PUBLIC_SUPABASE_URL=din_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=din_supabase_anon_key
```

### 3. Konfigurer Supabase-database

1. Kjør SQL-skjemaet fra `scripts/01-schema.sql` i Supabase SQL-redigeringsprogrammet
2. Kjør seed-data fra `scripts/02-seed-data.sql` for å fylle med eksempelflyreiser

### 4. Kjør utviklingsserver

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Prosjektstruktur

```
app/
├── page.tsx                    # Homepage
├── search/                     # Flight search & results
├── flight/[id]/               # Flight details
├── checkout/[id]/             # Booking checkout
├── booking-success/           # Confirmation page
├── login/                      # Authentication
├── signup/
├── dashboard/                 # User dashboard
│   ├── page.tsx              # Dashboard overview
│   ├── bookings/             # Booking history
│   └── profile/              # Profile settings
├── about/                     # About page
├── contact/                   # Contact page
└── globals.css                # Theme & styles

components/
├── navbar.tsx                 # Navigation
├── footer.tsx                 # Footer
├── search-widget.tsx          # Flight search form
├── flight-card.tsx            # Flight result card
├── search-filters.tsx         # Search filters
├── checkout-summary.tsx       # Checkout sidebar
└── dashboard-sidebar.tsx      # Dashboard navigation

utils/
├── supabase/
│   ├── client.ts             # Client-side Supabase
│   └── server.ts             # Server-side Supabase
├── flights.ts                # Flight utilities
└── booking-store.ts          # State management

types/
└── index.ts                   # TypeScript interfaces

scripts/
├── 01-schema.sql             # Database schema
└── 02-seed-data.sql          # Sample data
```

## Nøkkelsider

- **Hjem** (`/`): Landingsside med søkwidget
- **Søk** (`/search`): Flygresultater med filtre
- **Flydetaljer** (`/flight/[id]`): Detaljert flyinformasjon
- **Betaling** (`/checkout/[id]`): 3-trinns bookingprosess
- **Dashboard** (`/dashboard`): Brukerkonto og bookinger
- **Om oss** (`/about`): Bedriftsinformasjon
- **Kontakt** (`/contact`): Supportkontaktskjema

## Database-skjema

Prosjektet inneholder 4 hovedtabeller:

- **profiles**: Brukerinformasjon (utvider auth.users)
- **airports**: Flyplassinformasjon (IATA-kode, by, land)
- **flights**: Flyinformasjon med prising og kapasitet
- **bookings**: Brukerbookinger med statussporing

Alle tabeller inkluderer Row Level Security (RLS) retningslinjer for datavern.

## Mock-data

Ansøknaden bruker for tiden mock-data for demonstrasjon. For å koble til ekte data:

1. Oppdater API-rute-håndterere i `app/api/`
2. Endre fetch-kall i komponenter for å bruke ekte endepunkter
3. Implementer feilhåndtering og lastingtilstander

## Tilpasning

### Temafarger

Rediger `app/globals.css` for å tilpasse farger. Temaet bruker disse primærfargene:

- **Primær**: Dypt blått (`oklch(0.25 0.15 247)`)
- **Aksent**: Varm oransje (`oklch(0.65 0.2 25)`)
- **Bakgrunn**: Hvitt/mørke varianter
- **Nøytraler**: Gråtoneskala

### Skrifttyper

Modifiser `app/layout.tsx` for å endre skrifttyper fra Geist.

## Ytelse

- Bygget med Next.js 16 for optimal ytelse
- CSS-in-JS eliminert, bruker Tailwind for raskere bygg
- Bildoptimalisering med Next.js Image-komponent
- Mobil-optimalisert responsiv design

## Sikkerhetsmerknad

Dette er en MVP med mock-autentisering. For produksjon:

1. Implementer ordentlig JWT-basert autentisering
2. Aktiver HTTPS overalt
3. Legg til CORS-retningslinjer
4. Implementer hastighetsbegrensning
5. Legg til validering og desinfeksjon av input
6. Aktiver Row Level Security for alle tabeller
7. Bruk miljøvariabler for sensitiv data

## Deployement

### Vercel (anbefales)

```bash
npm install -g vercel
vercel
```

### Docker

```bash
docker build -t frostrumvyrk .
docker run -p 3000:3000 frostrumvyrk
```

## Fremtidsforbedringer

- Betalingsbehandling (Stripe-integrering)
- E-postmeldinger
- SMS-bookingbekreftelser
- Loyalitetsprogramsystem
- Admin-dashboard
- Analytikk og rapportering
- Støtte for flere språk
- Mobilapp

## Support

For spørsmål eller problemer kontakter du: support@frostrumvyrk.com

## Lisens

MIT License - Åpen for kommersiell bruk

---

**FrostrumVyrk MVP v1.0** - Bygget med ❤️ for reisende verden over
