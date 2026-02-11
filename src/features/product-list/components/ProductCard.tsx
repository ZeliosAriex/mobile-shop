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
      <div className='overflow-hidden'>
        <div className='aspect-square bg-zinc-50 p-6'>
          <img
            src={product.imgUrl}
            alt={`${product.brand} ${product.model}`}
            className='size-full object-contain transition-opacity group-hover:opacity-80'
            loading='lazy'
          />
        </div>
        <div className='py-3'>
          <p className='text-xs tracking-wide uppercase text-zinc-400'>
            {product.brand}
          </p>
          <p className='mt-0.5 text-sm text-zinc-900'>{product.model}</p>
          <p className='mt-1 text-sm font-medium text-zinc-900'>
            {product.price} €
          </p>
        </div>
      </div>
    </Link>
  )
}
