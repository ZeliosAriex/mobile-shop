import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { SearchBar } from './SearchBar'

describe('SearchBar', () => {
  it('renders with placeholder text', () => {
    render(<SearchBar value='' onChange={vi.fn()} />)

    expect(
      screen.getByPlaceholderText('Search by brand or model...'),
    ).toBeInTheDocument()
  })

  it('displays the current value', () => {
    render(<SearchBar value='Samsung' onChange={vi.fn()} />)

    expect(screen.getByDisplayValue('Samsung')).toBeInTheDocument()
  })

  it('calls onChange when typing', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    render(<SearchBar value='' onChange={handleChange} />)

    const input = screen.getByRole('textbox')
    await user.type(input, 'A')

    expect(handleChange).toHaveBeenCalledWith('A')
  })

  it('has correct aria-label', () => {
    render(<SearchBar value='' onChange={vi.fn()} />)

    expect(
      screen.getByLabelText('Search products by brand or model'),
    ).toBeInTheDocument()
  })
})
