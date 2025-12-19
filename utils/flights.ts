export function calculateDuration(departure: string, arrival: string): string {
  const dep = new Date(departure)
  const arr = new Date(arrival)
  const diff = arr.getTime() - dep.getTime()
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  return `${hours}h ${minutes}m`
}

export function formatTime(dateString: string): string {
  return new Date(dateString).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  })
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export function generateBookingReference(): string {
  return "FV" + Math.random().toString(36).substring(2, 8).toUpperCase()
}
