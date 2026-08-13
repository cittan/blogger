import { PostCard } from '@/components/blog/PostCard'
import type { Essay } from '@/types'

export function EssayList({ essays }: { essays: Essay[] }) {
  if (essays.length === 0) {
    return <p className="text-sm text-text-secondary">还没有杂谈。</p>
  }

  return (
    <div className="space-y-4">
      {essays.map((essay) => (
        <PostCard
          key={essay.id}
          href={`/essays/${essay.slug}`}
          post={{
            id: essay.id,
            title: essay.title,
            slug: essay.slug,
            summary: essay.summary,
            cover: essay.cover,
            category: 'essay',
            tags: [],
            publishedAt: essay.publishedAt,
            readingTime: essay.readingTime,
            views: 0,
            isPinned: false,
          }}
        />
      ))}
    </div>
  )
}
