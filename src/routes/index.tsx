import { createFileRoute } from '@tanstack/react-router'

import { productListQueries } from '@/features/product-list'
import { ProductGridSkeleton } from '@/features/product-list/components/ProductGridSkeleton'
import { ProductListPage } from '@/features/product-list/components/ProductListPage'

export const Route = createFileRoute('/')({
  loader: ({ context: { queryClient } }) =>
    queryClient.ensureQueryData(productListQueries.list()),
  pendingComponent: ProductGridSkeleton,
  component: ProductListPage,
})
