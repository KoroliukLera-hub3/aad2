"use client"

import Link from "next/link"

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-secondary/50 dark:bg-slate-900/50">
      <div className="text-center max-w-md px-4">
        <div className="text-7xl font-bold text-accent mb-4">404</div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Side ikke funnet</h1>
        <p className="text-muted-foreground mb-8">
          Sorry, we couldn't find the page you're looking for. It might have been moved or deleted.
        </p>
        <Link
          href="/"
          className="inline-block px-8 py-3 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg hover:opacity-90 transition premium-button"
        >
          Tilbake til start
        </Link>
      </div>
    </main>
  )
}
