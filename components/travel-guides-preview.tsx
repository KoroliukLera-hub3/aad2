"use client"

import Link from "next/link"
import { travelGuides } from "@/lib/travel-guides-data"

export function TravelGuidesPreview() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            <span className="text-balance">Путеводители и Истории</span>
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl">
            Инсайты от опытных путешественников, специалистов по направлениям и искателей приключений. Откройте для себя советы, хаки и
            истории, которые изменят ваш подход к путешествиям.
          </p>
        </div>

        {/* Featured Guide (Large) */}
        <div className="mb-12 grid lg:grid-cols-2 gap-8 items-center">
          <div className="relative aspect-video rounded-lg overflow-hidden group">
            <img
              src={travelGuides[0].image || ""}
              alt={travelGuides[0].title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60"></div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-orange-500/20 text-orange-300 text-sm font-semibold rounded-full">
                Featured
              </span>
              <span className="text-sm text-slate-400">{travelGuides[0].readTime} min read</span>
            </div>
            <h3 className="text-3xl font-bold text-white">
              <Link href={`/guide/${travelGuides[0].slug}`} className="hover:text-blue-400 transition-colors">
                {travelGuides[0].title}
              </Link>
            </h3>
            <p className="text-slate-300">{travelGuides[0].excerpt}</p>
            <div className="flex flex-wrap gap-2 pt-2">
              {travelGuides[0].tags.map((tag) => (
                <span key={tag} className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded">
                  #{tag}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-slate-700">
              <span className="text-sm text-slate-400">{travelGuides[0].author}</span>
              <Link
                href={`/guide/${travelGuides[0].slug}`}
                className="text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-2"
              >
                Read More <span>→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Guide Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {travelGuides.slice(1, 5).map((guide) => (
            <Link key={guide.id} href={`/guide/${guide.slug}`} className="group">
              <div className="bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-blue-500/50 rounded-lg overflow-hidden transition-all duration-300">
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={guide.image || ""}
                    alt={guide.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-blue-400 uppercase">{guide.category}</span>
                    <span className="text-xs text-slate-400">{guide.readTime}m</span>
                  </div>
                  <h4 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-2">
                    {guide.title}
                  </h4>
                  <p className="text-sm text-slate-300 line-clamp-2">{guide.excerpt}</p>
                  <div className="pt-2 border-t border-slate-700/50 text-xs text-slate-400">
                    {new Date(guide.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-12">
          <Link
            href="/travel-guides"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 text-lg font-semibold"
          >
            View All Guides <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
