import type { QueryClient } from '@tanstack/react-query'
import { Outlet, createRootRouteWithContext } from '@tanstack/react-router'

import { Header } from '@/shared/components/Header'

interface RouterContext {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
})

function RootLayout() {
  return (
    <div className='min-h-screen bg-white'>
      <Header />
      <main className='mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8'>
        <Outlet />
      </main>
    </div>
  )
}
