import { beforeEach, describe, expect, it } from 'vitest'

import { useCartStore } from './store'

describe('cartStore', () => {
  beforeEach(() => {
    useCartStore.setState({ count: 0 })
  })

  it('initializes with count 0', () => {
    expect(useCartStore.getState().count).toBe(0)
  })

  it('updates count via setCount', () => {
    useCartStore.getState().setCount(5)
    expect(useCartStore.getState().count).toBe(5)
  })

  it('overwrites count on subsequent setCount calls', () => {
    useCartStore.getState().setCount(3)
    useCartStore.getState().setCount(7)
    expect(useCartStore.getState().count).toBe(7)
  })

  it('increments count by the given amount', () => {
    useCartStore.getState().setCount(2)
    useCartStore.getState().incrementCount(3)
    expect(useCartStore.getState().count).toBe(5)
  })

  it('accumulates count across multiple increments', () => {
    useCartStore.getState().incrementCount(1)
    useCartStore.getState().incrementCount(1)
    useCartStore.getState().incrementCount(1)
    expect(useCartStore.getState().count).toBe(3)
  })
})
