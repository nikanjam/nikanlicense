'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { PackageSearch, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react'
import { ProductCard } from '@/components/product-card'
import { formatNumber } from '@/lib/format'
import type { StoreProduct } from '@/lib/queries'

const ALL = 'همه'

type SortKey = 'default' | 'cheap' | 'expensive'

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'default', label: 'پیشنهاد نیکان' },
  { value: 'cheap', label: 'ارزان‌ترین' },
  { value: 'expensive', label: 'گران‌ترین' },
]

type ProductBrowserProps = {
  products: StoreProduct[]
  initialCategory?: string
}

export function ProductBrowser({ products, initialCategory }: ProductBrowserProps) {
  const categories = useMemo(() => {
    const counts = new Map<string, number>()
    for (const product of products) {
      counts.set(product.category, (counts.get(product.category) ?? 0) + 1)
    }
    return [
      { name: ALL, count: products.length },
      ...Array.from(counts, ([name, count]) => ({ name, count })),
    ]
  }, [products])

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(() =>
    initialCategory && categories.some((item) => item.name === initialCategory)
      ? initialCategory
      : ALL,
  )
  const [sort, setSort] = useState<SortKey>('default')
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const isTyping =
        target !== null &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      if (event.key === '/' && !isTyping) {
        event.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const filtered = products.filter((product) => {
      const matchesCategory = category === ALL || product.category === category
      const haystack =
        `${product.name} ${product.brand} ${product.tagline} ${product.category}`.toLowerCase()
      return matchesCategory && (needle === '' || haystack.includes(needle))
    })
    if (sort === 'cheap') return [...filtered].sort((a, b) => a.minPrice - b.minPrice)
    if (sort === 'expensive') return [...filtered].sort((a, b) => b.minPrice - a.minPrice)
    return filtered
  }, [products, category, query, sort])

  const isFiltered = category !== ALL || query.trim() !== '' || sort !== 'default'

  const resetFilters = () => {
    setCategory(ALL)
    setQuery('')
    setSort('default')
  }

  return (
    <div className="flex flex-col gap-5">
      <div
        role="group"
        aria-label="فیلتر دسته‌بندی محصولات"
        className="flex flex-wrap gap-2"
      >
        {categories.map((item) => {
          const active = category === item.name
          return (
            <button
              key={item.name}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(item.name)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                active
                  ? 'border-brand bg-brand text-brand-ink shadow-lg shadow-brand/25'
                  : 'border-line bg-surface/80 text-muted hover:border-brand/60 hover:text-foreground'
              }`}
            >
              {item.name}
              <span
                className={`num rounded-full px-1.5 text-[11px] ${
                  active ? 'bg-brand-ink/20 text-brand-ink' : 'bg-surface-2 text-muted'
                }`}
              >
                {formatNumber(item.count)}
              </span>
            </button>
          )
        })}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <p className="text-sm text-muted" aria-live="polite">
            {visible.length > 0
              ? isFiltered
                ? `${formatNumber(visible.length)} محصول پیدا شد`
                : `${formatNumber(visible.length)} محصول در ${formatNumber(categories.length - 1)} دسته‌بندی`
              : 'محصولی پیدا نشد'}
          </p>
          {isFiltered && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-muted transition hover:border-brand/60 hover:text-foreground"
            >
              <RotateCcw size={13} aria-hidden />
              حذف فیلترها
            </button>
          )}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="relative block w-full sm:w-64">
            <span className="sr-only">جستجو بین محصولات</span>
            <Search
              size={17}
              aria-hidden
              className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') setQuery('')
              }}
              placeholder="جستجو بین محصولات..."
              className="h-11 w-full rounded-full border border-line bg-surface pe-10 ps-4 text-sm outline-none transition placeholder:text-muted focus:border-brand [&::-webkit-search-cancel-button]:appearance-none"
            />
            {query !== '' && (
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  searchRef.current?.focus()
                }}
                aria-label="پاک کردن جستجو"
                className="absolute start-3 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-full bg-surface-2 text-muted transition hover:text-foreground"
              >
                <X size={13} aria-hidden />
              </button>
            )}
          </label>

          <label className="relative block w-full sm:w-44">
            <span className="sr-only">مرتب‌سازی محصولات</span>
            <SlidersHorizontal
              size={15}
              aria-hidden
              className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted"
            />
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              className="h-11 w-full appearance-none rounded-full border border-line bg-surface ps-9 pe-4 text-sm font-semibold outline-none transition focus:border-brand"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-line px-5 py-14 text-center">
          <span className="grid size-14 place-items-center rounded-2xl bg-surface-2 text-muted">
            <PackageSearch size={26} aria-hidden />
          </span>
          <p className="text-sm font-bold">محصولی با این مشخصات پیدا نشد</p>
          <p className="max-w-sm text-xs leading-relaxed text-muted">
            عبارت دیگری را امتحان کن یا فیلترها را پاک کن تا همه‌ی محصولات را ببینی.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-bold text-brand-ink transition hover:bg-brand/90"
          >
            <RotateCcw size={13} aria-hidden />
            نمایش همه محصولات
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
          {visible.map((product, index) => (
            <ProductCard
              key={`${product.id}-${category}-${sort}`}
              product={product}
              index={index}
            />
          ))}
        </div>
      )}
    </div>
  )
}
