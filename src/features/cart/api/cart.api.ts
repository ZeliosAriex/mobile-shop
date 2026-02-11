import { ENDPOINTS } from '@/shared/api/api.constants'
import { httpClient } from '@/shared/api/http-client'

import type { AddToCartRequest, AddToCartResponse } from '../types/cart.types'

export const cartApi = {
  add: (payload: AddToCartRequest) =>
    httpClient.post<AddToCartResponse>(ENDPOINTS.cart.add, payload),
}
