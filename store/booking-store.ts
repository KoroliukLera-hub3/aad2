// Simple state management for booking flow
interface BookingState {
  selectedFlight: any | null
  passengers: any[]
  extras: any
  setSelectedFlight: (flight: any) => void
  addPassenger: (passenger: any) => void
  setExtras: (extras: any) => void
  reset: () => void
}

let bookingState: Omit<BookingState, "setSelectedFlight" | "addPassenger" | "setExtras" | "reset"> = {
  selectedFlight: null,
  passengers: [],
  extras: {},
}

export const getBookingState = () => bookingState
export const setSelectedFlight = (flight: any) => {
  bookingState.selectedFlight = flight
}
export const addPassenger = (passenger: any) => {
  bookingState.passengers = [...bookingState.passengers, passenger]
}
export const setExtras = (extras: any) => {
  bookingState.extras = extras
}
export const resetBooking = () => {
  bookingState = { selectedFlight: null, passengers: [], extras: {} }
}
