import { useMemo, useState } from 'react'

import { EmptyState } from '@/shared/components/EmptyState'

import { useProducts } from '../hooks/useProducts'
import { ProductGrid } from './ProductGrid'
import { SearchBar } from './SearchBar'

export function ProductListPage() {
  const { data: products = [] } = useProducts()
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    if (!search.trim()) return products

    const term = search.toLowerCase()
    return products.filter(
      (p) =>
        p.brand.toLowerCase().includes(term) ||
        p.model.toLowerCase().includes(term),
    )
  }, [products, search])

  return (
    <div>
      <div className='mb-8 flex items-center justify-between gap-4'>
        <p className='text-xs tracking-wide text-zinc-400'>
          {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
        </p>
        <SearchBar value={search} onChange={setSearch} />
      </div>
      {filtered.length > 0 ? (
        <ProductGrid products={filtered} />
      ) : (
        <EmptyState message='No products found matching your search.' />
      )}
    </div>
  )
}
