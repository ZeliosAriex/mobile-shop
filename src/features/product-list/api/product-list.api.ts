import { ENDPOINTS } from '@/shared/api/api.constants'
import { httpClient } from '@/shared/api/http-client'

import type { ProductListItem } from '../types/product-list.types'

export const productListApi = {
  getAll: (signal?: AbortSignal) =>
    httpClient.get<ProductListItem[]>(ENDPOINTS.products.list, signal),
}
