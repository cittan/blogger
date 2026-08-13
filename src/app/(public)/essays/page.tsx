import type { Metadata } from 'next'
import { EssayList } from '@/components/blog/EssayList'
import { getDB } from '@/server/db'
import { EssaysRepository } from '@/server/repositories/essays'
import type { Essay } from '@/types'

export const runtime = 'edge'

export const metadata: Metadata = {
  title: '杂谈',
  description: 'cittan 关于生活、兴趣和日常思考的随笔。',
  alternates: { canonical: '/essays' },
  openGraph: {
    title: '杂谈 — cittan',
    description: '关于生活、兴趣和日常思考的随笔。',
    url: '/essays',
  },
}

async function getEssays(): Promise<Essay[]> {
  const db = getDB()
  if (!db) return []

  try {
    const result = await new EssaysRepository(db).list({ limit: 100 })
    return result.items
  } catch {
    return []
  }
}

export default async function EssaysPage() {
  const essays = await getEssays()

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-text-primary mb-2">杂谈</h1>
          <p className="text-sm text-text-secondary">随便写写</p>
        </div>
      </div>
      <EssayList essays={essays} />
    </div>
  )
}
