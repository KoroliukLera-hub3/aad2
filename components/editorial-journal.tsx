import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { getAllBlogPosts } from "@/lib/blog-data"
import { IMAGES } from "@/lib/images"

export function EditorialJournal() {
  const posts = getAllBlogPosts().slice(0, 4)

  return (
    <section className="px-6 md:px-12 lg:px-24 py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <p className="text-muted-foreground text-sm uppercase tracking-[0.3em] mb-4">Journalen</p>
            <h2 className="text-foreground text-5xl md:text-6xl font-bold">
              Historier &<br />
              <span className="font-serif italic text-accent">Inspirasjon</span>
            </h2>
          </div>
          <Link
            href="/blog"
            className="flex items-center gap-2 text-foreground hover:text-accent transition-colors group"
          >
            <span className="text-sm uppercase tracking-wider">Les alle historier</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>

        {/* Articles grid - asymmetric layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Featured large article */}
          <Link href={`/blog/${posts[0]?.slug}`} className="md:col-span-7 group cursor-pointer block">
            <div className="image-zoom aspect-[4/3] mb-6 overflow-hidden rounded-sm relative">
              <img
                src={posts[0]?.image || IMAGES.blog.luxury}
                alt={posts[0]?.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
            </div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-accent text-xs font-bold uppercase tracking-wider mb-2">{posts[0]?.category}</p>
                <h3 className="text-2xl md:text-3xl font-bold text-foreground group-hover:text-accent transition-colors mb-3">
                  {posts[0]?.title}
                </h3>
                <p className="text-muted-foreground max-w-md leading-relaxed">{posts[0]?.excerpt}</p>
              </div>
              <ArrowUpRight className="w-6 h-6 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-accent mt-2" />
            </div>
          </Link>

          {/* Smaller articles stack */}
          <div className="md:col-span-5 space-y-10">
            {posts.slice(1, 4).map((post, i) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="flex gap-6 group cursor-pointer">
                <div className="image-zoom w-32 h-24 md:w-40 md:h-32 flex-shrink-0 overflow-hidden rounded-sm relative">
                  <img
                    src={post.image || IMAGES.blog.travel}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <p className="text-muted-foreground/60 text-xs uppercase tracking-wider mb-2">{post.category}</p>
                  <h4 className="text-foreground text-lg font-bold group-hover:text-accent transition-colors line-clamp-2 leading-tight mb-2">
                    {post.title}
                  </h4>
                  <p className="text-muted-foreground text-xs">{post.readTime}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}