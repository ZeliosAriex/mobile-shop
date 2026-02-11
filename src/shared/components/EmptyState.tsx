import { Search } from 'lucide-react'

type EmptyStateProps = {
  message: string
}

export function EmptyState({ message }: EmptyStateProps) {
  return (
    <div className='flex flex-col items-center justify-center py-20 text-center'>
      <Search className='mb-4 size-10 text-zinc-300' strokeWidth={1} />
      <p className='text-sm text-zinc-400'>{message}</p>
    </div>
  )
}
