import { describe, expect, it } from 'vitest'
import { getRobotsConfig, getStaticSitemapEntries } from './seo'

describe('SEO route configuration', () => {
  it('allows public crawling while excluding admin and API routes', () => {
    expect(getRobotsConfig()).toEqual({
      rules: {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/'],
      },
      sitemap: 'https://cittan.blog/sitemap.xml',
    })
  })

  it('includes canonical public entry points in the sitemap', () => {
    expect(getStaticSitemapEntries().map((entry) => entry.url)).toEqual([
      'https://cittan.blog',
      'https://cittan.blog/blog',
      'https://cittan.blog/essays',
      'https://cittan.blog/anime',
      'https://cittan.blog/friends',
    ])
  })
})
