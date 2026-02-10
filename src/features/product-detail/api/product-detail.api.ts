import { ENDPOINTS } from '@/shared/api/api.constants'
import { httpClient } from '@/shared/api/http-client'

import type { ProductDetail } from '../types/product-detail.types'

export const productDetailApi = {
  getById: (id: string, signal?: AbortSignal) =>
    httpClient.get<ProductDetail>(ENDPOINTS.products.detail(id), signal),
}
