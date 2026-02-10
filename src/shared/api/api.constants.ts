export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string

export const ENDPOINTS = {
  products: {
    list: '/api/product',
    detail: (id: string) => `/api/product/${id}`,
  },
  cart: {
    add: '/api/cart',
  },
} as const

export const QUERY_CONFIG = {
  staleTime: {
    product: 1000 * 60 * 60,
  },
  gcTime: {
    product: 1000 * 60 * 60,
  },
  retry: {
    default: 2,
  },
} as const
