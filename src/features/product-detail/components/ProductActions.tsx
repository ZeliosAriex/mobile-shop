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
        <p className='text-muted-foreground text-sm'>Color</p>
        <ToggleGroup
          type='single'
          variant='outline'
          value={selectedColor}
          onValueChange={(v) => v && setSelectedColor(v)}
        >
          {colors.map((color) => (
            <ToggleGroupItem key={color.code} value={String(color.code)}>
              {color.name}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <div className='space-y-2'>
        <p className='text-muted-foreground text-sm'>Storage</p>
        <ToggleGroup
          type='single'
          variant='outline'
          value={selectedStorage}
          onValueChange={(v) => v && setSelectedStorage(v)}
        >
          {storages.map((storage) => (
            <ToggleGroupItem key={storage.code} value={String(storage.code)}>
              {storage.name}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <Button
        className='w-full'
        size='lg'
        disabled={!canAdd || isPending}
        onClick={handleAddToCart}
      >
        {isPending && <Loader2 className='animate-spin' />}
        Add to cart
      </Button>

      {isError && (
        <p className='text-destructive text-center text-sm'>
          Something went wrong. Please try again.
        </p>
      )}
    </div>
  )
}
