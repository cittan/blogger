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
      sitemap: 'https://www.cittan.top/sitemap.xml',
    })
  })

  it('includes canonical public entry points in the sitemap', () => {
    expect(getStaticSitemapEntries().map((entry) => entry.url)).toEqual([
      'https://www.cittan.top',
      'https://www.cittan.top/blog',
      'https://www.cittan.top/essays',
      'https://www.cittan.top/anime',
      'https://www.cittan.top/friends',
    ])
  })
})
