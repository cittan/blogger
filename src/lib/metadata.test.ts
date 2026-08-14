import { describe, expect, it } from 'vitest'
import { createArticleJsonLd, createArticleMetadata } from './metadata'

const article = {
  title: 'Next.js SEO 实践',
  slug: 'next-seo',
  summary: '让博客内容更容易被搜索引擎发现。',
  cover: 'https://images.example.com/cover.jpg',
  publishedAt: '2026-08-01T00:00:00.000Z',
  updatedAt: '2026-08-02T00:00:00.000Z',
}

describe('article SEO metadata', () => {
  it('creates canonical and social metadata for a public article', () => {
    expect(createArticleMetadata(article, 'blog')).toMatchObject({
      title: article.title,
      description: article.summary,
      alternates: { canonical: 'https://www.cittan.top/blog/next-seo' },
      openGraph: {
        type: 'article',
        url: 'https://www.cittan.top/blog/next-seo',
        images: [{ url: article.cover, alt: article.title }],
      },
      twitter: {
        card: 'summary_large_image',
        title: article.title,
      },
    })
  })

  it('creates BlogPosting structured data with canonical dates', () => {
    expect(createArticleJsonLd(article, 'blog')).toMatchObject({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.title,
      url: 'https://www.cittan.top/blog/next-seo',
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      author: { '@type': 'Person', name: 'cittan' },
    })
  })
})
