"use client"

import Image from "next/image"
import Link from "next/link"

export function EditorialShowcase() {
  return (
    <div className="py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-1.5 w-16 bg-accent rounded-full"></div>
            <span className="text-sm font-semibold text-accent uppercase tracking-widest">Featured Stories</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold">
            Discover Travel{" "}
            <span className="bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent">
              Inspiration
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <Link href="/blog/hidden-gems-asia" className="md:col-span-2 md:row-span-2 group cursor-pointer">
            <div className="relative h-96 md:h-full rounded-2xl overflow-hidden bg-muted">
              <Image
                src="?height=800&width=600"
                alt="Hidden gems of Asia"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-6 md:p-10">
                <span className="text-xs font-semibold text-accent mb-3 uppercase">Destination Guide</span>
                <h3 className="text-3xl md:text-4xl font-bold text-white">Скрытые жемчужины Юго-Восточной Азии</h3>
                <p className="text-white/80 mt-2">Utforsk uberørte strender, gamle templer og lokale opplevelser</p>
              </div>
            </div>
          </Link>

          <Link href="/blog/luxury-travel" className="md:col-span-1 group">
            <div className="relative h-64 rounded-xl overflow-hidden bg-muted">
              <Image
                src="?height=400&width=300"
                alt="Luxury travel tips"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-6 md:p-10">
                <span className="text-xs font-semibold text-accent mb-2 uppercase">Travel Hacks</span>
                <h4 className="text-lg font-bold text-white">Flying First Class on Budget</h4>
              </div>
            </div>
          </Link>

          <Link href="/blog/family-travel" className="md:col-span-1 group">
            <div className="relative h-64 rounded-xl overflow-hidden bg-muted">
              <Image
                src="?height=400&width=300"
                alt="Family travel guide"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-6 md:p-10">
                <span className="text-xs font-semibold text-accent mb-2 uppercase">Family Guide</span>
                <h4 className="text-lg font-bold text-white">Traveling with Kids: Expert Tips</h4>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
