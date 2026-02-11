import { useMutation } from '@tanstack/react-query'

import { cartApi } from '../api/cart.api'
import { useCartStore } from '../store'
import type { AddToCartRequest } from '../types/cart.types'

export function useAddToCart() {
  const incrementCount = useCartStore((state) => state.incrementCount)

  return useMutation({
    mutationFn: (payload: AddToCartRequest) => cartApi.add(payload),
    onSuccess: (data) => {
      incrementCount(data.count)
    },
  })
}
