import { Skeleton } from '@/shared/components/ui/skeleton'

export function ProductGridSkeleton() {
  return (
    <div aria-busy='true'>
      <div className='mb-6 flex justify-end'>
        <Skeleton className='h-9 w-full max-w-xs' />
      </div>
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className='border-border/40 overflow-hidden rounded-lg border'
          >
            <Skeleton className='aspect-square w-full' />
            <div className='space-y-2 p-4'>
              <Skeleton className='h-4 w-16' />
              <Skeleton className='h-4 w-24' />
              <Skeleton className='h-5 w-14' />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
