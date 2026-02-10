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
    <header className='border-border/40 border-b'>
      <div className='mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8'>
        <Link to='/' className='text-lg font-semibold tracking-tight'>
          Mobile Shop
        </Link>

        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              {isProductDetail ? (
                <BreadcrumbLink asChild>
                  <Link to='/'>Home</Link>
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage>Home</BreadcrumbPage>
              )}
            </BreadcrumbItem>
            {isProductDetail && (
              <>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Product Detail</BreadcrumbPage>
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
