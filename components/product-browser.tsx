'use client'

import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { ProductCard } from '@/components/product-card'
import { formatNumber } from '@/lib/format'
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

  const isFiltered = category !== ALL || query.trim() !== ''

  const resetFilters = () => {
    setCategory(ALL)
    setQuery('')
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                category === item
                  ? 'border-brand bg-brand text-brand-ink shadow-lg shadow-brand/25'
                  : 'border-line bg-surface/80 text-muted hover:border-brand/60 hover:text-foreground'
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
            className="w-full rounded-full border border-line bg-surface py-2.5 pe-10 ps-4 text-sm outline-none transition placeholder:text-muted focus:border-brand"
          />
        </label>
      </div>

      {isFiltered && (
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-muted" aria-live="polite">
            {visible.length > 0
              ? `${formatNumber(visible.length)} محصول پیدا شد`
              : 'محصولی پیدا نشد'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-muted transition hover:border-brand/60 hover:text-foreground"
          >
            <X size={14} aria-hidden />
            حذف فیلترها
          </button>
        </div>
      )}

      {visible.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-line px-5 py-12 text-center text-sm text-muted">
          محصولی با این مشخصات پیدا نشد. عبارت دیگری را امتحان کنید.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
