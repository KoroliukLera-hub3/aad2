import { IMAGES } from "@/lib/images"

export interface Destination {
  id: string
  name: string
  country: string
  description: string
  highlights: string[]
  bestTime: string
  temperature: string
  flights: number
  image: string
}

export const destinations: Destination[] = [
  {
    id: "new-york",
    name: "New York City",
    country: "USA",
    description:
      "Byen som aldri sover tilbyr ikoniske landemerker, verdensuklasse museer, Broadway-show og utrolig mat.",
    highlights: ["Times Square", "Statue of Liberty", "Central Park", "Empire State Building", "Broadway"],
    bestTime: "September til november",
    temperature: "15-25°C",
    flights: 1250,
    // Используем генерацию для Нью-Йорка
    image: IMAGES.destinations.newYork,
  },
  {
    id: "tokyo",
    name: "Tokyo",
    country: "Japan",
    description:
      "En fascinerende blanding av gamle tradisjoner og banebrytende teknologi. Tokyo er en by med uendelige muligheter.",
    highlights: ["Shibuya Crossing", "Senso-ji Temple", "Tokyo Tower", "Akihabara", "Mount Fuji"],
    bestTime: "Mars til mai",
    temperature: "10-20°C",
    flights: 2400,
    // Используем генерацию для Токио
    image: IMAGES.destinations.tokyo,
  },
  {
    id: "paris",
    name: "Paris",
    country: "France",
    description: "Romantikkens hovedstad venter med ikoniske monumenter, utsokt mat og sjarmerende gater.",
    highlights: ["Eiffel Tower", "Louvre Museum", "Notre-Dame", "Champs-Élysées", "Versailles"],
    bestTime: "April til juni",
    temperature: "12-22°C",
    flights: 950,
    // Используем генерацию для Парижа
    image: IMAGES.destinations.paris,
  },
  {
    id: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    description: "Luksus, innovasjon og orkencharme kombineres til a skape en uforglemmelig destinasjon.",
    highlights: ["Burj Khalifa", "Palm Jumeirah", "Dubai Mall", "Gold Souk", "Desert Safari"],
    bestTime: "November til mars",
    temperature: "20-30°C",
    flights: 1100,
    // Используем генерацию для Дубая
    image: IMAGES.destinations.dubai,
  },
  {
    id: "bangkok",
    name: "Bangkok",
    country: "Thailand",
    description: "Opplev levende gatteliv, gamle templer, tropiske smaker og varm gjestfrihet.",
    highlights: ["Grand Palace", "Wat Pho", "Floating Markets", "Street Food", "Lumphini Park"],
    bestTime: "November til februar",
    temperature: "22-32°C",
    flights: 850,
    // Для Бангкока идеально подойдет картинка "budget" (азиатский ночной рынок) из нашей библиотеки
    image: IMAGES.blog.budget,
  },
]