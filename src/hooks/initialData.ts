import type { InfiniteData } from '@tanstack/react-query'
import type { PaginatedResponse } from '@/types/api'
import type { PostListItem } from '@/types'

export function getInitialPostsQueryData(
  page: PaginatedResponse<PostListItem>
): InfiniteData<PaginatedResponse<PostListItem>, string | null> {
  return {
    pages: [page],
    pageParams: [null],
  }
}
