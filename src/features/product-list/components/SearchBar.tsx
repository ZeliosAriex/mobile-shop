import { Search } from 'lucide-react'

import { Input } from '@/shared/components/ui/input'

type SearchBarProps = {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className='relative w-full max-w-sm'>
      <Search
        className='absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-400'
        strokeWidth={1.5}
      />
      <Input
        type='text'
        placeholder='Search by brand or model...'
        aria-label='Search products by brand or model'
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className='border-zinc-200 pl-10 text-sm placeholder:text-zinc-400 focus-visible:ring-zinc-300'
      />
    </div>
  )
}
