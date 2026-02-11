# Mobile Shop

[![Netlify Status](https://api.netlify.com/api/v1/badges/91283d38-6526-4185-a96d-d1851b4826f1/deploy-status)](https://app.netlify.com/projects/itx-mobile-shop/deploys)

Mini e-commerce SPA for browsing and purchasing mobile devices. Built as a frontend technical assessment.

**Live demo:** https://itx-mobile-shop.netlify.app

## Getting started

```bash
npm install
npm run dev       # dev server
npm run build     # production build
npm run test      # run tests
npm run lint      # eslint
```

## Stack

| What              | Why                                                                          |
| ----------------- | ---------------------------------------------------------------------------- |
| React 19 + TS     | UI library. TypeScript because this is a Tech Lead role (more on this below) |
| Vite              | Fast DX, native ESM                                                          |
| TanStack Router   | File-based routing with type-safe params and loader prefetch                 |
| TanStack Query v5 | Server state + 1h cache as required by the spec                              |
| Zustand           | Cart count — small, simple, persisted to localStorage                        |
| Tailwind v4       | Utility CSS                                                                  |
| shadcn/ui         | Radix-based primitives so I don't hand-roll buttons and cards                |
| Vitest + RTL      | Tests                                                                        |

## Architecture

Feature-based structure. Each feature (`product-list`, `product-detail`, `cart`) owns its own API layer, queries, hooks, components, and types. Cross-feature imports go through barrel exports only.

Data flows through: **Route loader → Query factory → API function → HttpClient**. Components read from cache via thin hooks. Query keys and endpoints are centralized — no magic strings floating around.

The cart count comes from the POST `/api/cart` response and lives in a Zustand store (persisted). Product data lives entirely in TanStack Query cache.

## Highlights

Things worth looking at beyond the basic requirements:

- **Hover prefetch** — When the user hovers a product card, `prefetchQuery` fires the detail request in the background. By the time they click, the data is already cached and the PDP renders instantly with zero loading state.

- **Route-level data loading** — Each route uses `ensureQueryData` in its loader. This means the data fetch starts _before_ the component mounts (not after), which avoids the request waterfall you get with `useEffect`-based fetching.

- **Intent-based preloading** — TanStack Router is configured with `defaultPreload: 'intent'`, so route code-splitting chunks are preloaded on hover too. Combined with query prefetch, both JS and data are ready before navigation.

- **1h query cache** — All product data is cached for 1 hour (`staleTime`) with a 65-minute garbage collection window (`gcTime > staleTime` to prevent edge-case race conditions). Navigating back to a previously visited product costs zero network requests.

- **Persisted cart** — The cart count lives in Zustand with `persist` middleware (localStorage). Refreshing the page or closing the tab keeps the count intact. The store accumulates counts client-side since the API always returns `{ count: 1 }`.

- **Skeleton screens** — Both PLP and PDP have dedicated skeleton components (`pendingComponent`) that render during route transitions, so the user always sees a meaningful layout instead of a blank page.

- **Query factories** — Queries are defined as factory objects (`productListQueries.list()`, `productDetailQueries.detail(id)`) using `queryOptions`. This centralizes cache keys and fetch functions, making them reusable across loaders, prefetches, and hooks without duplication.

## Why TypeScript

The spec says "preferably without TypeScript." I went with it anyway — for a Tech Lead position, I think it makes more sense to show how I'd actually structure a production app. TS gives us typed API contracts, end-to-end type safety with TanStack Router params/loaders, and lets the query layer propagate types without manual annotations. It's the kind of thing that pays off as soon as a second person touches the codebase.

## API

Base URL: `https://itx-frontend-test.onrender.com`

- `GET /api/product` — all products
- `GET /api/product/:id` — product detail (specs, color/storage options)
- `POST /api/cart` — add to cart (`{ id, colorCode, storageCode }` → `{ count }`)
