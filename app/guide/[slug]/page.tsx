"use client"

import { travelGuides } from "@/lib/travel-guides-data"
import Link from "next/link"
import { use } from "react"

export default function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const guide = travelGuides.find((g) => g.slug === slug)

  if (!guide) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-white">Guide Not Found</h1>
          <Link href="/travel-guides" className="text-blue-400 hover:text-blue-300">
            ← Back to Guides
          </Link>
        </div>
      </div>
    )
  }

  const relatedGuides = travelGuides.filter((g) => g.category === guide.category && g.id !== guide.id).slice(0, 3)

  return (
    <>
      {/* Hero with Image */}
      <section className="relative h-96 bg-slate-900 overflow-hidden">
        <img src={guide.image || ""} alt={guide.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
      </section>

      {/* Article Content */}
      <article className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-900">
        <div className="max-w-3xl mx-auto">
          {/* Meta */}
          <div className="mb-8 space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="px-3 py-1 bg-blue-500/20 text-blue-300 text-sm font-semibold rounded-full">
                {guide.category}
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-400">{guide.readTime} min read</span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-400">
                {new Date(guide.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
              </span>
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold text-white leading-tight">{guide.title}</h1>
            <p className="text-lg text-slate-300">By {guide.author}</p>
          </div>

          {/* Content */}
          <div className="prose prose-invert max-w-none mb-12">
            <div
              className="text-slate-300 leading-relaxed space-y-6"
              dangerouslySetInnerHTML={{
                __html: guide.content
                  .split("\n")
                  .map((line) => `<p>${line}</p>`)
                  .join(""),
              }}
            />
          </div>

          {/* Tags */}
          <div className="py-8 border-t border-slate-700 space-y-4">
            <h3 className="text-sm font-semibold text-slate-400 uppercase">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {guide.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-slate-800 text-slate-300 px-3 py-1 rounded text-sm hover:bg-slate-700 transition-colors"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="py-8 border-t border-slate-700 flex items-center justify-between">
            <Link href="/travel-guides" className="text-blue-400 hover:text-blue-300 font-semibold">
              ← Back to Guides
            </Link>
            <Link href="/travel-guides" className="text-blue-400 hover:text-blue-300 font-semibold">
              More Guides →
            </Link>
          </div>
        </div>
      </article>

      {/* Related Guides */}
      {relatedGuides.length > 0 && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-12">Related Guides in {guide.category}</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {relatedGuides.map((relatedGuide) => (
                <Link key={relatedGuide.id} href={`/guide/${relatedGuide.slug}`} className="group">
                  <div className="bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg overflow-hidden transition-all duration-300">
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={relatedGuide.image || ""}
                        alt={relatedGuide.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-2">
                        {relatedGuide.title}
                      </h3>
                      <p className="text-sm text-slate-300 line-clamp-2">{relatedGuide.excerpt}</p>
                      <p className="text-xs text-slate-400 pt-2 border-t border-slate-700">
                        {relatedGuide.readTime} min read
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
