import { useState } from 'react'

type ProductImageProps = {
  src: string
  alt: string
}

export function ProductImage({ src, alt }: ProductImageProps) {
  const [error, setError] = useState(false)

  return (
    <div className='bg-muted/30 flex items-center justify-center rounded-lg p-8'>
      {error ? (
        <div className='text-muted-foreground flex size-64 items-center justify-center'>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='1'
            className='size-24 opacity-30'
          >
            <rect width='18' height='18' x='3' y='3' rx='2' />
            <circle cx='9' cy='9' r='2' />
            <path d='m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21' />
          </svg>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          className='max-h-96 w-full object-contain'
          onError={() => setError(true)}
        />
      )}
    </div>
  )
}
