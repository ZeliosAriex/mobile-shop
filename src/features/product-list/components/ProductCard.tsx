import { useQueryClient } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'

import { productDetailQueries } from '@/features/product-detail'

import type { ProductListItem } from '../types/product-list.types'

type ProductCardProps = {
  product: ProductListItem
}

export function ProductCard({ product }: ProductCardProps) {
  const queryClient = useQueryClient()

  const handleMouseEnter = () => {
    queryClient.prefetchQuery(productDetailQueries.detail(product.id))
  }

  return (
    <Link
      to='/product/$productId'
      params={{ productId: product.id }}
      onMouseEnter={handleMouseEnter}
      className='group block'
    >
      <div className='border-border/40 overflow-hidden rounded-lg border transition-shadow group-hover:shadow-md'>
        <div className='bg-muted/30 aspect-square p-4'>
          <img
            src={product.imgUrl}
            alt={`${product.brand} ${product.model}`}
            className='size-full object-contain'
            loading='lazy'
          />
        </div>
        <div className='p-4'>
          <p className='text-muted-foreground text-sm'>{product.brand}</p>
          <p className='font-medium'>{product.model}</p>
          <p className='mt-1 text-lg font-semibold'>{product.price} €</p>
        </div>
      </div>
    </Link>
  )
}
