import type { ProductDetail } from '../types/product-detail.types'

type ProductSpecsProps = {
  product: ProductDetail
}

const specs = [
  { label: 'Brand', key: 'brand' },
  { label: 'Model', key: 'model' },
  { label: 'Price', key: 'price', suffix: ' €' },
  { label: 'CPU', key: 'cpu' },
  { label: 'RAM', key: 'ram' },
  { label: 'OS', key: 'os' },
  { label: 'Display', key: 'displayResolution' },
  { label: 'Battery', key: 'battery' },
  { label: 'Primary camera', key: 'primaryCamera' },
  { label: 'Secondary camera', key: 'secondaryCamera' },
  { label: 'Resolution', key: 'dpiResolution' },
  { label: 'Weight', key: 'weight' },
] as const

export function ProductSpecs({ product }: ProductSpecsProps) {
  return (
    <dl className='grid grid-cols-[auto_1fr] gap-x-6 gap-y-2'>
      {specs.map((spec) => {
        const { label, key } = spec
        const suffix = 'suffix' in spec ? spec.suffix : undefined
        const value = product[key as keyof ProductDetail]
        if (!value || typeof value === 'object') return null

        return (
          <div key={key} className='col-span-2 flex justify-between'>
            <dt className='text-muted-foreground text-sm'>{label}</dt>
            <dd className='text-sm font-medium'>
              {value}
              {suffix}
            </dd>
          </div>
        )
      })}
    </dl>
  )
}
