import { ShoppingCart } from 'lucide-react'

import { Badge } from '@/shared/components/ui/badge'

import { useCartStore } from '../store'

export function CartIndicator() {
  const count = useCartStore((state) => state.count)

  return (
    <div className='relative' aria-label='Shopping cart'>
      <ShoppingCart className='size-5' />
      {count > 0 && (
        <Badge className='absolute -top-2 -right-2 size-4 justify-center p-0 text-[10px]'>
          {count}
        </Badge>
      )}
    </div>
  )
}
