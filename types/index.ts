export interface Airport {
  id: string
  iata_code: string
  name: string
  city: string
  country: string
  timezone: string
}

export interface Airline {
  id: string
  code: string
  name: string
  logo_url?: string
}

export interface Flight {
  id: string
  airline_id: string
  departure_airport_id: string
  arrival_airport_id: string
  departure_time: string
  arrival_time: string
  flight_number: string
  aircraft_type: string
  total_seats: number
  available_seats: number
  base_price: number
  airline?: Airline
  departure_airport?: Airport
  arrival_airport?: Airport
}

export interface Profile {
  id: string
  first_name: string
  last_name: string
  passport_number?: string
  date_of_birth?: string
  phone_number?: string
}

export interface Booking {
  id: string
  user_id: string
  flight_id: string
  passenger_first_name: string
  passenger_last_name: string
  passenger_passport: string
  passenger_date_of_birth: string
  status: "pending" | "confirmed" | "cancelled"
  total_price: number
  booking_reference: string
  flight?: Flight
}

export interface SearchFilters {
  departure_airport_id?: string
  arrival_airport_id?: string
  departure_date?: string
  return_date?: string
  passengers?: number
  min_price?: number
  max_price?: number
  airlines?: string[]
  stops?: number
}
