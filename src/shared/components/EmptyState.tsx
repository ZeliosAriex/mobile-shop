import { Search } from 'lucide-react'

type EmptyStateProps = {
  message: string
}

export function EmptyState({ message }: EmptyStateProps) {
  return (
    <div className='flex flex-col items-center justify-center py-16 text-center'>
      <Search className='text-muted-foreground/50 mb-4 size-12' />
      <p className='text-muted-foreground text-sm'>{message}</p>
    </div>
  )
}
