import { Skeleton } from '@/shared/components/ui/skeleton'

export function ProductDetailSkeleton() {
  return (
    <div className='grid grid-cols-1 gap-8 md:grid-cols-2' aria-busy='true'>
      <Skeleton className='aspect-square w-full rounded-lg' />
      <div className='space-y-4'>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className='flex justify-between'>
            <Skeleton className='h-4 w-24' />
            <Skeleton className='h-4 w-32' />
          </div>
        ))}
        <Skeleton className='mt-6 h-10 w-full' />
      </div>
    </div>
  )
}
