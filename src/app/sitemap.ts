import type { MetadataRoute } from 'next'
import { getDB } from '@/server/db'
import { EssaysRepository } from '@/server/repositories/essays'
import { PostsRepository } from '@/server/repositories/posts'
import { getStaticSitemapEntries, SITE_URL } from '@/lib/seo'

export const runtime = 'edge'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const db = getDB()
  if (!db) return getStaticSitemapEntries()

  const [posts, essays] = await Promise.all([
    new PostsRepository(db).list({ limit: 500 }),
    new EssaysRepository(db).list({ limit: 500 }),
  ])

  return [
    ...getStaticSitemapEntries(),
    ...posts.items.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: post.publishedAt ? new Date(post.publishedAt) : undefined,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...essays.items.map((essay) => ({
      url: `${SITE_URL}/essays/${essay.slug}`,
      lastModified: essay.updatedAt ? new Date(essay.updatedAt) : undefined,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
