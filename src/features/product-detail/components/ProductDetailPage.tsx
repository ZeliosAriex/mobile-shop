import { getRouteApi } from '@tanstack/react-router'

import { Separator } from '@/shared/components/ui/separator'

import { useProduct } from '../hooks/useProduct'
import { ProductActions } from './ProductActions'
import { ProductImage } from './ProductImage'
import { ProductSpecs } from './ProductSpecs'

const route = getRouteApi('/product/$productId')

export function ProductDetailPage() {
  const { productId } = route.useParams()
  const { data: product } = useProduct(productId)

  if (!product) return null

  return (
    <div className='grid grid-cols-1 gap-10 md:grid-cols-2'>
      <ProductImage
        src={product.imgUrl}
        alt={`${product.brand} ${product.model}`}
      />
      <div className='space-y-8'>
        <ProductSpecs product={product} />
        <Separator className='bg-zinc-200' />
        <ProductActions
          productId={product.id}
          colors={product.options.colors}
          storages={product.options.storages}
        />
      </div>
    </div>
  )
}
