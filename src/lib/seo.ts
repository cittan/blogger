import type { MetadataRoute } from 'next'

export const SITE_URL = 'https://www.cittan.top'

export function getRobotsConfig(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}

export function getStaticSitemapEntries(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/blog`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/essays`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_URL}/anime`, changeFrequency: 'weekly', priority: 0.5 },
    { url: `${SITE_URL}/friends`, changeFrequency: 'monthly', priority: 0.4 },
  ]
}
