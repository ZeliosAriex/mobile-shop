import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type CartState = {
  count: number
  setCount: (count: number) => void
  incrementCount: (amount: number) => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      count: 0,
      setCount: (count) => set({ count }),
      incrementCount: (amount) =>
        set((state) => ({ count: state.count + amount })),
    }),
    { name: 'cart-storage' },
  ),
)
