import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import type { ProductListItem } from '../types/product-list.types'
import { ProductCard } from './ProductCard'

const mockProduct: ProductListItem = {
  id: 'abc123',
  brand: 'TestBrand',
  model: 'TestModel',
  price: '199',
  imgUrl: 'https://example.com/phone.jpg',
}

function renderWithProviders(product: ProductListItem) {
  const queryClient = new QueryClient()

  const rootRoute = createRootRoute()
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: () => <ProductCard product={product} />,
  })
  const detailRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/product/$productId',
    component: () => <div>Detail</div>,
  })

  const router = createRouter({
    routeTree: rootRoute.addChildren([indexRoute, detailRoute]),
    history: createMemoryHistory({ initialEntries: ['/'] }),
    context: {},
  })

  return render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  )
}

describe('ProductCard', () => {
  it('renders brand, model and price', async () => {
    renderWithProviders(mockProduct)

    expect(await screen.findByText('TestBrand')).toBeInTheDocument()
    expect(screen.getByText('TestModel')).toBeInTheDocument()
    expect(screen.getByText('199 €')).toBeInTheDocument()
  })

  it('renders product image with correct alt text', async () => {
    renderWithProviders(mockProduct)

    const img = await screen.findByRole('img')
    expect(img).toHaveAttribute('alt', 'TestBrand TestModel')
    expect(img).toHaveAttribute('src', 'https://example.com/phone.jpg')
  })

  it('links to the product detail page', async () => {
    renderWithProviders(mockProduct)

    const link = await screen.findByRole('link')
    expect(link).toHaveAttribute('href', '/product/abc123')
  })
})
