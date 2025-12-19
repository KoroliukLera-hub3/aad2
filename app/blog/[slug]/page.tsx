"use client"

import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { getBlogPost, getRelatedPosts } from "@/lib/blog-data"
import { Calendar, Clock, User, ArrowLeft, Share2 } from "lucide-react"
import { use } from "react" // Можно использовать use() или просто await в async компоненте

// В Next.js 15 params это Promise
export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  // Ждем разрешения параметров
  const { slug } = await params
  
  const post = getBlogPost(slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = getRelatedPosts(slug)

  return (
    <main>
      <article className="pt-32 pb-20">
        {/* Hero Image */}
        <div className="relative h-96 w-full overflow-hidden mb-12">
          <Image src={post.image || ""} alt={post.title} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <Link href="/blog">
              <Button variant="ghost" size="sm" className="gap-2 mb-6">
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </Button>
            </Link>

            <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full mb-4">
              {post.category.replace("-", " ")}
            </span>

            <h1 className="text-4xl font-bold mb-4">{post.title}</h1>

            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                By {post.author}
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </div>
            </div>

            <div className="flex gap-2 mb-8">
              {post.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none mb-12 text-foreground">
            {post.content.split("\n\n").map((paragraph, i) => {
              if (paragraph.startsWith("##")) {
                return (
                  <h2 key={i} className="text-2xl font-bold mt-6 mb-4">
                    {paragraph.replace(/^##\s/, "")}
                  </h2>
                )
              }
              return (
                <p key={i} className="text-base leading-relaxed mb-4">
                  {paragraph}
                </p>
              )
            })}
          </div>

          {/* Share */}
          <div className="border-t border-b py-6 mb-12 flex items-center justify-between">
            <p className="font-semibold">Share this article:</p>
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <Share2 className="w-4 h-4" />
              Share
            </Button>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Related Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map((relatedPost) => (
                  <Link key={relatedPost.id} href={`/blog/${relatedPost.slug}`}>
                    <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full cursor-pointer">
                      <div className="relative h-40 w-full overflow-hidden">
                        <Image
                          src={relatedPost.image || ""}
                          alt={relatedPost.title}
                          fill
                          className="object-cover hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="p-4">
                        <p className="line-clamp-2 font-semibold hover:text-accent transition-colors">
                          {relatedPost.title}
                        </p>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      <Footer />
    </main>
  )
}