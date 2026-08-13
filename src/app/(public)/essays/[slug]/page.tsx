import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MarkdownRenderer } from '@/components/blog/MarkdownRenderer'
import { ProgressBar } from '@/components/blog/ProgressBar'
import { Divider } from '@/components/ui/Divider'
import { getCoverSrc } from '@/utils/image'
import { formatDateWithDot } from '@/utils/date'
import { getDB } from '@/server/db'
import { createArticleJsonLd, createArticleMetadata } from '@/lib/metadata'
import { EssaysRepository } from '@/server/repositories/essays'
import type { Essay } from '@/types'

export const runtime = 'edge'
export const dynamic = 'force-dynamic'

interface Props {
  params: Promise<{ slug: string }>
}

async function getEssay(slug: string): Promise<Essay | null> {
  const db = getDB()
  if (!db) return null

  try {
    return await new EssaysRepository(db).getBySlug(slug)
  } catch {
    return null
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const essay = await getEssay(slug)

  if (!essay) {
    return {
      title: '杂谈不存在',
      robots: { index: false, follow: false },
    }
  }

  return createArticleMetadata(
    {
      title: essay.title,
      slug: essay.slug,
      summary: essay.summary,
      cover: getCoverSrc(essay.cover),
      publishedAt: essay.publishedAt,
      updatedAt: essay.updatedAt,
    },
    'essays'
  )
}

export default async function EssayPage({ params }: Props) {
  const { slug } = await params
  const essay = await getEssay(slug)

  if (!essay) notFound()

  const coverSrc = getCoverSrc(essay.cover)
  const jsonLd = createArticleJsonLd(
    {
      title: essay.title,
      slug: essay.slug,
      summary: essay.summary,
      cover: coverSrc,
      publishedAt: essay.publishedAt,
      updatedAt: essay.updatedAt,
    },
    'essays'
  )

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <ProgressBar />
      <article className="max-w-content mx-auto px-6 py-12">
        <header className="mb-10">
          <h1 className="text-2xl font-bold text-text-primary mb-4">{essay.title}</h1>
          <div className="flex items-center gap-4 text-xs text-text-secondary">
            <span className="text-accent-red">●</span>
            {formatDateWithDot(essay.publishedAt)}
            <span>{essay.readingTime} min read</span>
          </div>
        </header>
        {coverSrc && (
          <img
            src={coverSrc}
            alt={essay.title}
            className="w-full rounded-journal mb-10 object-cover max-h-96"
          />
        )}
        <MarkdownRenderer content={essay.content} />
        <Divider />
      </article>
    </>
  )
}
