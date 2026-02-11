import { ShoppingCart } from 'lucide-react'

import { useCartStore } from '../store'

export function CartIndicator() {
  const count = useCartStore((state) => state.count)

  return (
    <div className='flex items-center gap-2' aria-label='Shopping cart'>
      <ShoppingCart className='size-4' strokeWidth={1.5} />
      <span className='text-xs tracking-wider uppercase'>
        Cart [{count}]
      </span>
    </div>
  )
}
