"use client"

import { useEffect } from "react"
import { AlertCircle } from "lucide-react"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/50 dark:bg-slate-900/50">
      <div className="text-center max-w-md px-4">
        <AlertCircle size={64} className="mx-auto text-destructive mb-4" />
        <h1 className="text-4xl font-bold text-foreground mb-2">Something went wrong</h1>
        <p className="text-muted-foreground mb-8">{error.message || "An unexpected error occurred"}</p>
        <div className="flex gap-4">
          <button
            onClick={() => reset()}
            className="flex-1 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition premium-button"
          >
            Try Again
          </button>
          <a
            href="/"
            className="flex-1 py-3 border border-border rounded-lg font-semibold hover:bg-secondary transition"
          >
            Go Home
          </a>
        </div>
      </div>
    </div>
  )
}
