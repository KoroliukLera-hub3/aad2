import { destinations as destinationsData, type Destination } from "./destinations-data"

export type { Destination }
export { destinationsData as destinations }

export function getDestination(id: string): Destination | undefined {
  return destinationsData.find((dest) => dest.id === id)
}

export function getDestinationsByCountry(country: string): Destination[] {
  return destinationsData.filter((dest) => dest.country === country)
}

export function getTopDestinations(limit = 5): Destination[] {
  return destinationsData.slice(0, limit)
}
