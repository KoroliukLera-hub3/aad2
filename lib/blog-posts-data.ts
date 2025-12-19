import { IMAGES } from "@/lib/images"

export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  author: string
  category: string
  tags: string[]
  image: string
  publishedAt: string
  readTime: string
}

export const blogPosts: BlogPost[] = [
  {
    id: "casino-hotels-guide-2025",
    title: "Den ultimate guiden til kasinohoteller: Las Vegas og videre",
    slug: "casino-hotels-guide-2025",
    excerpt: "Opplev spenningen ved spillet uten å forlate feriestedet. Vi anmelder verdens mest ikoniske kasinohoteller som kombinerer luksusopphold med høy innsats.",
    content:
      "For de som søker spenningen ved bordene kombinert med femstjerners luksus, tilbyr kasinohoteller den perfekte flukten. Her er toppdestinasjonene hvor høy innsats møter høy mote.\n\n## The Bellagio, Las Vegas\n\nEt ikon på The Strip. Bellagio tilbyr mer enn bare sine berømte fontener. Kasinogulvet er legendarisk og er vert for pokerspill med høy innsats kjent over hele verden. Rommene tilbyr elegant hvile med utsikt over det dansende vannet.\n\n## Marina Bay Sands, Singapore\n\nDette arkitektoniske vidunderet handler ikke bare om evighetsbassenget. Inne finner du et av verdens mest sofistikerte kasinoer. Med over 600 bord og 1500 spilleautomater er det et paradis for spillere i et moderne palass.\n\n## Hôtel de Paris Monte-Carlo, Monaco\n\nHvis James Bond var et hotell, ville dette vært det. Koblet til det legendariske Casino de Monte-Carlo, definerer dette hotellet gammeldags glamour. Kleskodene er strenge, innsatsen er høy, og opplevelsen er uforglemmelig.\n\n## Spilletips for reisende\n\n- **Sett et budsjett**: Behandle spillepenger som kostnaden for underholdning.\n- **Bli med i klubben**: Meld deg alltid inn i spillerklubben for gratis fordeler og romoppgraderinger.\n- **Kjenn reglene**: Ikke vær redd for å spørre dealere om hjelp på dagtid når bordene er roligere.",
    author: "Richard Vane",
    category: "luxury",
    tags: ["casino", "hoteller", "las-vegas", "underholdning"],
    image: IMAGES.destinations.newYork, // Атмосфера ночного города и огней
    publishedAt: "2025-01-18",
    readTime: "8 min lesning",
  },
  {
    id: "budget-travel-tips-2025",
    title: "5 tips for budsjettreiser for å spare penger i 2025",
    slug: "budget-travel-tips-2025",
    excerpt:
      "Oppdag ekspertstrategier for å redusere reiseutgiftene dine uten å gå på kompromiss med kvaliteten. Fra bookingtidspunkt til valg av destinasjon.",
    content:
      "Å reise trenger ikke å tømme bankkontoen. I denne omfattende guiden utforsker vi fem velprøvde strategier som kan hjelpe deg med å spare betydelige summer på din neste flyreise.\n\n## 1. Bestill på forhånd, men ikke for tidlig\nMens det er fristende å bestille måneder i forveien, er den beste tiden typisk 1–3 måneder før avreise.\n\n## 2. Vær fleksibel med datoene dine\nÅ fly på en tirsdag eller onsdag er ofte 15–20 % billigere enn helgeflyvninger.\n\n## 3. Sett opp prisvarsler\nVår plattforms prisvarslingsfunksjon hjelper deg med å spore prisendringer. Du blir varslet umiddelbart når prisene faller på din ønskede rute.",
    author: "Sarah Mitchell",
    category: "travel-tips",
    tags: ["budsjett", "sparing", "reise-hacks"],
    image: IMAGES.blog.budget,
    publishedAt: "2025-01-15",
    readTime: "5 min lesning",
  },
  {
    id: "luxury-destinations-2025",
    title: "Topp 10 luksusdestinasjoner å besøke i 2025",
    slug: "luxury-destinations-2025",
    excerpt:
      "Utforsk verdens mest eksklusive og luksuriøse destinasjoner. Fra private øyer til feriesteder i verdensklasse.",
    content:
      "Luksusreiser er en opplevelse som går utover overnatting. Det handler om å oppdage eksklusive destinasjoner, service i verdensklasse og uforglemmelige minner.\n\n## Maldivene - Paradis over vannet\nMaldivene fortsetter å være den ultimate luksusdestinasjonen med private øyresorter, uberørte strender og krystallklart vann.\n\n## Dubai - Moderne luksus\nDubai tilbyr en perfekt blanding av ultramoderne luksus, kulturelle opplevelser og shopping i verdensklasse.",
    author: "James Richardson",
    category: "destinations",
    tags: ["luksus", "destinasjoner", "reise"],
    image: IMAGES.destinations.maldives,
    publishedAt: "2025-01-10",
    readTime: "7 min lesning",
  },
  {
    id: "family-travel-guide",
    title: "Komplett familieguide: Å fly med barn",
    slug: "family-travel-guide",
    excerpt: "Gjør flyvning med barn stressfritt. Eksperttips om forberedelse, komfort og underholdning.",
    content:
      "Å fly med barn krever planlegging, men det trenger ikke å være stressende. Her er vår omfattende guide for å gjøre familiereiser hyggelige.\n\n## Før flyturen\nBestill familievennlige flyvninger, setevalg, og vurder tidlig ombordstigning.\n\n## Pakking smart\nTa med komfortartikler, underholdning, snacks og medisiner.",
    author: "Emma Davis",
    category: "family-travel",
    tags: ["familie", "barn", "reisetips"],
    image: IMAGES.blog.family,
    publishedAt: "2025-01-05",
    readTime: "6 min lesning",
  },
  {
    id: "business-travel-efficiency",
    title: "Forretningsreiser: Maksimer produktiviteten mens du flyr",
    slug: "business-travel-efficiency",
    excerpt: "Profesjonelle tips for å holde deg produktiv under forretningsreiser og maksimere reisetiden din.",
    content:
      "Forretningsreiser kan være en mulighet til å være produktiv. Lær hvordan du får mest mulig ut av flytiden din.\n\n## Teknologiske nødvendigheter\nTa med bærbar PC, støydempende hodetelefoner og bærbare ladere for å holde deg tilkoblet.\n\n## Oppsett av arbeidsplass\nFinn et godt sete, organiser arbeidsplassen din og eliminer distraksjoner.",
    author: "Michael Chen",
    category: "business-travel",
    tags: ["business", "produktivitet", "reise"],
    image: IMAGES.blog.business,
    publishedAt: "2024-12-28",
    readTime: "4 min lesning",
  },
  {
    id: "sustainability-travel",
    title: "Bærekraftig reise: Hvordan fly ansvarlig",
    slug: "sustainability-travel",
    excerpt: "Lær hvordan du minimerer miljøpåvirkningen mens du reiser og tar miljøbevisste flyvalg.",
    content:
      "Bærekraftig reise blir stadig viktigere. Her er hvordan du tar miljøansvarlige valg.\n\n## Karbonnøytrale alternativer\nVelg flyvninger som tilbyr karbonkompensasjonsprogrammer og støtter initiativer for fornybar energi.",
    author: "Lisa Green",
    category: "sustainability",
    tags: ["bærekraft", "miljøvennlig", "reise"],
    image: IMAGES.destinations.bali,
    publishedAt: "2024-12-20",
    readTime: "5 min lesning",
  },
]