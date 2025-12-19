import { IMAGES } from "@/lib/images"

export interface Testimonial {
  id: string
  name: string
  role: string
  content: string
  rating: number
  image: string
}

export const testimonials: Testimonial[] = [
  {
    id: "testimonial-1",
    name: "Ingrid Hansen",
    role: "Reiseblogger",
    content:
      "FrostrumVyrk gjorde min Europa-turné sømløs. Prissammenligningen og den transparente bestillingsprosessen sparte meg for tusenvis av kroner. Anbefales på det sterkeste!",
    rating: 5,
    image: IMAGES.avatars.female1,
  },
  {
    id: "testimonial-2",
    name: "Magnus Berg",
    role: "Forretningsreisende",
    content:
      "Jeg flyr minst to ganger i måneden i jobb. FrostrumVyrks intuitive grensesnitt og utmerkede kundestøtte har gjort livet mitt så mye enklere.",
    rating: 5,
    image: IMAGES.avatars.male2,
  },
  {
    id: "testimonial-3",
    name: "Sofia Nilsen",
    role: "Eventyrer",
    content:
      "Kundeserviceteamet gikk virkelig den ekstra milen da flyet mitt ble forsinket. Denne plattformen bryr seg virkelig om kundene sine.",
    rating: 5,
    image: IMAGES.avatars.female2,
  },
  {
    id: "testimonial-4",
    name: "Thomas Larsen",
    role: "Familiereiser",
    content: "Som pappa som reiser med barn, er FrostrumVyrks familievennlige funksjoner fantastiske. Enestående service!",
    rating: 5,
    image: IMAGES.avatars.male1,
  },
]