"use client"

import Link from "next/link"
import Image from "next/image"
import { blogPosts } from "@/lib/blog-data"
import { ChevronRight, Calendar, BookOpen, ArrowUpRight } from "lucide-react"

export function BlogPreview() {
  const featured = blogPosts.slice(0, 3)

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-accent/5 via-background to-primary/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between gap-8 mb-16">
          <div className="space-y-4 flex-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full">
              <BookOpen size={16} className="text-accent" />
              <span className="text-sm font-semibold text-accent">Latest Stories</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-balance">
              Travel{" "}
              <span
                style={{
                  background: "linear-gradient(to right, var(--accent), var(--primary), var(--accent))",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Inspiration
              </span>{" "}
              & Insights
            </h2>
            <p className="text-lg text-muted-foreground">
              Discover expert tips, destination guides, and traveler stories from around the world
            </p>
          </div>
          <Link
            href="/blog"
            className="hidden md:flex items-center gap-2 px-6 py-3 text-accent font-semibold hover:gap-3 transition-all"
          >
            View All
            <ArrowUpRight size={20} />
          </Link>
        </div>

        {/* Featured Grid - Asymmetric Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {featured.map((post, idx) => (
            <Link key={post.id} href={`/blog/${post.slug}`}>
              <div
                className={`group relative overflow-hidden rounded-2xl border border-border hover:border-accent transition-all duration-300 h-full flex flex-col ${
                  idx === 0 ? "md:col-span-2 md:row-span-2" : ""
                } cursor-pointer`}
              >
                {/* Image Container */}
                <div className={`relative overflow-hidden bg-secondary ${idx === 0 ? "h-80" : "h-48"}`}>
                  <Image
                    src={post.image || "?height=300&width=400"}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>

                {/* Content */}
                <div className="flex-1 p-6 flex flex-col justify-between bg-card">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-accent/20 text-accent uppercase tracking-widest">
                        {post.category}
                      </span>
                    </div>
                    <h3
                      className={`font-bold text-balance ${idx === 0 ? "text-2xl" : "text-lg"} leading-tight group-hover:text-accent transition`}
                    >
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-border mt-4">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        {new Date(post.publishedAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen size={14} />
                        {post.readTime}
                      </div>
                    </div>
                    <ChevronRight size={18} className="text-accent group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button - Mobile */}
        <Link
          href="/blog"
          className="md:hidden w-full flex items-center justify-center gap-2 px-6 py-4 border-2 border-primary text-primary font-semibold rounded-xl hover:bg-primary/5 transition-all"
        >
          View All Articles
          <ChevronRight size={20} />
        </Link>
      </div>
    </section>
  )
}
