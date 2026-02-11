import type { ProductListItem } from '../types/product-list.types'
import { ProductCard } from './ProductCard'

type ProductGridProps = {
  products: ProductListItem[]
}

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className='grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
