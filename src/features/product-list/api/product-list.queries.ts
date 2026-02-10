import { queryOptions } from '@tanstack/react-query'

import { productListApi } from './product-list.api'

export const productListKeys = {
  all: ['products'] as const,
  list: () => [...productListKeys.all, 'list'] as const,
}

export const productListQueries = {
  list: () =>
    queryOptions({
      queryKey: productListKeys.list(),
      queryFn: ({ signal }) => productListApi.getAll(signal),
    }),
}
