import { Skeleton } from '@/shared/components/ui/skeleton'

export function ProductGridSkeleton() {
  return (
    <div aria-busy='true'>
      <div className='mb-6 flex justify-end'>
        <Skeleton className='h-9 w-full max-w-xs' />
      </div>
      <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className='overflow-hidden'>
            <Skeleton className='aspect-[3/4] w-full' />
            <div className='space-y-1.5 py-3'>
              <Skeleton className='h-3 w-16' />
              <Skeleton className='h-4 w-28' />
              <Skeleton className='h-4 w-14' />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
