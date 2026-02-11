import { createFileRoute } from '@tanstack/react-router'

import { productDetailQueries } from '@/features/product-detail'
import { ProductDetailPage } from '@/features/product-detail/components/ProductDetailPage'
import { ProductDetailSkeleton } from '@/features/product-detail/components/ProductDetailSkeleton'
import { ErrorMessage } from '@/shared/components/ErrorMessage'

export const Route = createFileRoute('/product/$productId')({
  loader: ({ context: { queryClient }, params: { productId } }) =>
    queryClient.ensureQueryData(productDetailQueries.detail(productId)),
  pendingComponent: ProductDetailSkeleton,
  errorComponent: ({ error }) => (
    <ErrorMessage
      message={error.message}
      onRetry={() => window.location.reload()}
    />
  ),
  component: ProductDetailPage,
})
