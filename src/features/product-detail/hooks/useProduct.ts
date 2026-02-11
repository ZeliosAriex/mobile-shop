import { useQuery } from '@tanstack/react-query'

import { productDetailQueries } from '../api/product-detail.queries'

export function useProduct(id: string) {
  return useQuery(productDetailQueries.detail(id))
}
