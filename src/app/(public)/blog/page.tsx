import { BlogList } from '@/components/blog/BlogList'
import { getDB } from '@/server/db'
import { PostsRepository } from '@/server/repositories/posts'
import type { PaginatedResponse } from '@/types/api'
import type { PostListItem } from '@/types'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '博客',
  description: 'cittan 关于前端开发、TypeScript、Next.js、Cloudflare、生活与动漫的文章。',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: '博客 — cittan',
    description: '前端开发、TypeScript、Next.js、Cloudflare、生活与动漫。',
    url: '/blog',
  },
}

export const runtime = 'edge'

async function getInitialPosts(): Promise<PaginatedResponse<PostListItem>> {
  const db = getDB()
  if (!db) return { items: [], nextCursor: null, hasMore: false }

  try {
    return await new PostsRepository(db).list({ limit: 20 })
  } catch {
    return { items: [], nextCursor: null, hasMore: false }
  }
}

export default async function BlogPage() {
  const initialPage = await getInitialPosts()

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-text-primary mb-2">博客</h1>
      <p className="text-sm text-text-secondary mb-8">技术 · 生活 · 动漫</p>

      <BlogList initialPage={initialPage} />
    </div>
  )
}
