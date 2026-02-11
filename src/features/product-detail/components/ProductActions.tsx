import { Loader2 } from 'lucide-react'
import { useState } from 'react'

import { useAddToCart } from '@/features/cart/hooks/useAddToCart'
import { Button } from '@/shared/components/ui/button'
import {
  ToggleGroup,
  ToggleGroupItem,
} from '@/shared/components/ui/toggle-group'

import type { ColorOption, StorageOption } from '../types/product-detail.types'

type ProductActionsProps = {
  productId: string
  colors: ColorOption[]
  storages: StorageOption[]
}

export function ProductActions({
  productId,
  colors,
  storages,
}: ProductActionsProps) {
  const [selectedColor, setSelectedColor] = useState<string>(
    colors.length === 1 ? String(colors[0].code) : '',
  )
  const [selectedStorage, setSelectedStorage] = useState<string>(
    storages.length === 1 ? String(storages[0].code) : '',
  )

  const { mutate, isPending, isError } = useAddToCart()

  const canAdd = selectedColor !== '' && selectedStorage !== ''

  const handleAddToCart = () => {
    if (!canAdd) return
    mutate({
      id: productId,
      colorCode: Number(selectedColor),
      storageCode: Number(selectedStorage),
    })
  }

  return (
    <div className='space-y-6'>
      <div className='space-y-2'>
        <p className='text-xs tracking-wide uppercase text-zinc-400'>Color</p>
        <ToggleGroup
          type='single'
          variant='outline'
          value={selectedColor}
          onValueChange={(v) => v && setSelectedColor(v)}
          className='justify-start'
        >
          {colors.map((color) => (
            <ToggleGroupItem
              key={color.code}
              value={String(color.code)}
              className='border-zinc-300 text-xs tracking-wide uppercase data-[state=on]:bg-zinc-900 data-[state=on]:text-white'
            >
              {color.name}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <div className='space-y-2'>
        <p className='text-xs tracking-wide uppercase text-zinc-400'>
          Storage
        </p>
        <ToggleGroup
          type='single'
          variant='outline'
          value={selectedStorage}
          onValueChange={(v) => v && setSelectedStorage(v)}
          className='justify-start'
        >
          {storages.map((storage) => (
            <ToggleGroupItem
              key={storage.code}
              value={String(storage.code)}
              className='border-zinc-300 text-xs tracking-wide uppercase data-[state=on]:bg-zinc-900 data-[state=on]:text-white'
            >
              {storage.name}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <Button
        variant='outline'
        size='lg'
        disabled={!canAdd || isPending}
        onClick={handleAddToCart}
        className='w-full border-zinc-900 text-xs tracking-widest uppercase hover:bg-zinc-900 hover:text-white disabled:border-zinc-200 disabled:text-zinc-300'
      >
        {isPending && <Loader2 className='animate-spin' />}
        Add to cart
      </Button>

      {isError && (
        <p className='text-center text-sm text-red-600'>
          Something went wrong. Please try again.
        </p>
      )}
    </div>
  )
}
