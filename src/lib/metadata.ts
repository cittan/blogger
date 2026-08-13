import type { Metadata } from 'next'
import { SITE_URL } from './seo'

interface ArticleSeoInput {
  title: string
  slug: string
  summary: string
  cover?: string | null
  publishedAt: string | null
  updatedAt: string
}

type ArticleSection = 'blog' | 'essays'

function getArticleUrl(article: ArticleSeoInput, section: ArticleSection): string {
  return `${SITE_URL}/${section}/${article.slug}`
}

export function createArticleMetadata(
  article: ArticleSeoInput,
  section: ArticleSection
): Metadata {
  const url = getArticleUrl(article, section)
  const images = article.cover ? [{ url: article.cover, alt: article.title }] : undefined

  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: article.title,
      description: article.summary,
      publishedTime: article.publishedAt ?? undefined,
      modifiedTime: article.updatedAt,
      images,
    },
    twitter: {
      card: article.cover ? 'summary_large_image' : 'summary',
      title: article.title,
      description: article.summary,
      images: article.cover ? [article.cover] : undefined,
    },
  }
}

export function createArticleJsonLd(
  article: ArticleSeoInput,
  section: ArticleSection
) {
  const url = getArticleUrl(article, section)

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.summary,
    url,
    mainEntityOfPage: url,
    image: article.cover || undefined,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      '@type': 'Person',
      name: 'cittan',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Person',
      name: 'cittan',
      url: SITE_URL,
    },
  }
}
