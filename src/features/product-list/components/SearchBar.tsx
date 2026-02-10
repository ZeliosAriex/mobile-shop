import { Search } from 'lucide-react'

import { Input } from '@/shared/components/ui/input'

type SearchBarProps = {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className='relative w-full max-w-xs'>
      <Search className='text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2' />
      <Input
        type='text'
        placeholder='Search by brand or model...'
        aria-label='Search products by brand or model'
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className='pl-9'
      />
    </div>
  )
}
