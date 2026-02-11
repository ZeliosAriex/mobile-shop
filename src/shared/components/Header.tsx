import { Link, useMatches } from '@tanstack/react-router'

import { CartIndicator } from '@/features/cart/components/CartIndicator'

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from './ui/breadcrumb'

export function Header() {
  const matches = useMatches()
  const isProductDetail = matches.some((m) => m.routeId.includes('product'))

  return (
    <header className='border-b border-zinc-200'>
      <div className='mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8'>
        <Link
          to='/'
          className='text-sm font-medium tracking-widest uppercase'
        >
          Mobile Shop
        </Link>

        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              {isProductDetail ? (
                <BreadcrumbLink asChild>
                  <Link
                    to='/'
                    className='text-xs tracking-wider uppercase text-zinc-500 hover:text-zinc-900'
                  >
                    Home
                  </Link>
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage className='text-xs tracking-wider uppercase'>
                  Home
                </BreadcrumbPage>
              )}
            </BreadcrumbItem>
            {isProductDetail && (
              <>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage className='text-xs tracking-wider uppercase'>
                    Product Detail
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </>
            )}
          </BreadcrumbList>
        </Breadcrumb>

        <CartIndicator />
      </div>
    </header>
  )
}
