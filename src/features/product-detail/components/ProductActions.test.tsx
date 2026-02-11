import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import type { ColorOption, StorageOption } from '../types/product-detail.types'
import { ProductActions } from './ProductActions'

vi.mock('@/features/cart/hooks/useAddToCart', () => ({
  useAddToCart: () => ({
    mutate: mockMutate,
    isPending: false,
    isError: false,
  }),
}))

const mockMutate = vi.fn()

const colors: ColorOption[] = [
  { code: 1, name: 'Black' },
  { code: 2, name: 'White' },
]

const storages: StorageOption[] = [
  { code: 10, name: '16 GB' },
  { code: 20, name: '32 GB' },
]

function renderActions(
  overrides?: Partial<{ colors: ColorOption[]; storages: StorageOption[] }>,
) {
  const queryClient = new QueryClient()
  return render(
    <QueryClientProvider client={queryClient}>
      <ProductActions
        productId='test-id'
        colors={overrides?.colors ?? colors}
        storages={overrides?.storages ?? storages}
      />
    </QueryClientProvider>,
  )
}

describe('ProductActions', () => {
  it('renders color and storage options', () => {
    renderActions()

    expect(screen.getByText('Black')).toBeInTheDocument()
    expect(screen.getByText('White')).toBeInTheDocument()
    expect(screen.getByText('16 GB')).toBeInTheDocument()
    expect(screen.getByText('32 GB')).toBeInTheDocument()
  })

  it('disables add to cart button until both options selected', () => {
    renderActions()

    const button = screen.getByRole('button', { name: /add to cart/i })
    expect(button).toBeDisabled()
  })

  it('auto-selects when only one option exists', () => {
    renderActions({
      colors: [{ code: 1, name: 'Black' }],
      storages: [{ code: 10, name: '16 GB' }],
    })

    const button = screen.getByRole('button', { name: /add to cart/i })
    expect(button).toBeEnabled()
  })

  it('calls mutate with correct payload on click', async () => {
    const user = userEvent.setup()
    mockMutate.mockClear()

    renderActions({
      colors: [{ code: 1, name: 'Black' }],
      storages: [{ code: 10, name: '16 GB' }],
    })

    const button = screen.getByRole('button', { name: /add to cart/i })
    await user.click(button)

    expect(mockMutate).toHaveBeenCalledWith({
      id: 'test-id',
      colorCode: 1,
      storageCode: 10,
    })
  })
})
