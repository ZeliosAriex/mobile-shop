import { Skeleton } from '@/shared/components/ui/skeleton'

export function ProductDetailSkeleton() {
  return (
    <div className='grid grid-cols-1 gap-10 md:grid-cols-2' aria-busy='true'>
      <Skeleton className='aspect-square w-full' />
      <div className='space-y-8'>
        <div className='space-y-2'>
          <Skeleton className='h-5 w-48' />
          <Skeleton className='h-4 w-20' />
        </div>
        <div className='space-y-2.5'>
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className='flex justify-between'>
              <Skeleton className='h-3 w-20' />
              <Skeleton className='h-4 w-32' />
            </div>
          ))}
        </div>
        <Skeleton className='h-px w-full' />
        <div className='space-y-4'>
          <Skeleton className='h-3 w-12' />
          <div className='flex gap-2'>
            <Skeleton className='h-9 w-20' />
            <Skeleton className='h-9 w-20' />
          </div>
          <Skeleton className='h-11 w-full' />
        </div>
      </div>
    </div>
  )
}
