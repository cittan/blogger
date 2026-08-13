import { describe, expect, it } from 'vitest'
import type { PaginatedResponse } from '@/types/api'
import type { PostListItem } from '@/types'
import { getInitialPostsQueryData } from './initialData'

const page: PaginatedResponse<PostListItem> = {
  items: [
    {
      id: 1,
      title: '服务端文章',
      slug: 'server-rendered-post',
      summary: '搜索引擎可以在首屏发现这篇文章。',
      cover: '',
      category: 'tech',
      tags: ['Next.js'],
      publishedAt: '2026-08-13T00:00:00.000Z',
      readingTime: 3,
      views: 10,
      isPinned: false,
    },
  ],
  nextCursor: null,
  hasMore: false,
}

describe('initial posts query data', () => {
  it('hydrates the first infinite-query page with server-loaded posts', () => {
    expect(getInitialPostsQueryData(page)).toEqual({
      pages: [page],
      pageParams: [null],
    })
  })
})
