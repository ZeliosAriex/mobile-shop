import { useQuery } from '@tanstack/react-query'

import { productListQueries } from '../api/product-list.queries'

export function useProducts() {
  return useQuery(productListQueries.list())
}
