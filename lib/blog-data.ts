import { blogPosts as blogPostsData, type BlogPost } from "./blog-posts-data"

export type { BlogPost }
export { blogPostsData as blogPosts }

export function getAllBlogPosts(): BlogPost[] {
  return blogPostsData
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPostsData.find((post) => post.slug === slug)
}

export function getBlogPostsByCategory(category: string): BlogPost[] {
  return blogPostsData.filter((post) => post.category === category)
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const post = getBlogPost(slug)
  if (!post) return []

  return blogPostsData.filter((p) => p.slug !== slug && p.category === post.category).slice(0, limit)
}
