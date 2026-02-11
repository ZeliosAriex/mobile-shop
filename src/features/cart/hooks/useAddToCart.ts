import { useMutation } from '@tanstack/react-query'

import { cartApi } from '../api/cart.api'
import { useCartStore } from '../store'
import type { AddToCartRequest } from '../types/cart.types'

export function useAddToCart() {
  const setCount = useCartStore((state) => state.setCount)

  return useMutation({
    mutationFn: (payload: AddToCartRequest) => cartApi.add(payload),
    onSuccess: (data) => {
      setCount(data.count)
    },
  })
}
