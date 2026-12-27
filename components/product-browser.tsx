'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { ProductCard } from '@/components/product-card'
import type { StoreProduct } from '@/lib/queries'

const ALL = 'همه'

export function ProductBrowser({ products }: { products: StoreProduct[] }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(ALL)

  const categories = useMemo(
    () => [ALL, ...Array.from(new Set(products.map((product) => product.category)))],
    [products],
  )

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory = category === ALL || product.category === category
      const haystack = `${product.name} ${product.brand} ${product.tagline}`.toLowerCase()
      return matchesCategory && (needle === '' || haystack.includes(needle))
    })
  }, [products, category, query])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                category === item
                  ? 'border-brand bg-brand text-brand-ink'
                  : 'border-line bg-surface text-muted hover:border-gold hover:text-foreground'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <label className="relative block w-full lg:w-72">
          <span className="sr-only">جستجو بین محصولات</span>
          <Search
            size={18}
            aria-hidden
            className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="جستجو بین محصولات..."
            className="w-full rounded-full border border-line bg-surface py-2.5 pe-10 ps-4 text-sm outline-none transition placeholder:text-muted focus:border-gold"
          />
        </label>
      </div>

      {visible.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-line px-5 py-12 text-center text-sm text-muted">
          محصولی با این مشخصات پیدا نشد. عبارت دیگری را امتحان کنید.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
