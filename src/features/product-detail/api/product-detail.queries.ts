import { queryOptions } from '@tanstack/react-query'

import { productDetailApi } from './product-detail.api'

export const productDetailKeys = {
  all: ['product-detail'] as const,
  details: () => [...productDetailKeys.all, 'detail'] as const,
  detail: (id: string) => [...productDetailKeys.details(), id] as const,
}

export const productDetailQueries = {
  detail: (id: string) =>
    queryOptions({
      queryKey: productDetailKeys.detail(id),
      queryFn: ({ signal }) => productDetailApi.getById(id, signal),
      enabled: !!id,
    }),
}
