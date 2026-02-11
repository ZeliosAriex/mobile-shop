import type { ProductDetail } from '../types/product-detail.types'

type ProductSpecsProps = {
  product: ProductDetail
}

const specs = [
  { label: 'CPU', key: 'cpu' },
  { label: 'RAM', key: 'ram' },
  { label: 'OS', key: 'os' },
  { label: 'Display', key: 'displayResolution' },
  { label: 'Battery', key: 'battery' },
  { label: 'Primary camera', key: 'primaryCamera' },
  { label: 'Secondary camera', key: 'secondaryCmera' },
  { label: 'Dimensions', key: 'dimentions' },
  { label: 'Weight', key: 'weight' },
] as const

export function ProductSpecs({ product }: ProductSpecsProps) {
  return (
    <div>
      <h1 className='text-2xl tracking-wide uppercase'>
        {product.brand} {product.model}
      </h1>
      <p className='mt-2 text-lg text-zinc-500'>{product.price} €</p>

      <dl className='mt-6 space-y-2.5'>
        {specs.map(({ label, key }) => {
          const raw = product[key as keyof ProductDetail]
          if (!raw || (typeof raw === 'object' && !Array.isArray(raw)))
            return null
          const value = Array.isArray(raw) ? raw.join(', ') : raw

          return (
            <div key={key} className='flex justify-between'>
              <dt className='text-xs tracking-wide uppercase text-zinc-400'>
                {label}
              </dt>
              <dd className='text-sm text-zinc-900'>{value}</dd>
            </div>
          )
        })}
      </dl>
    </div>
  )
}
